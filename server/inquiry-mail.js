import nodemailer from 'nodemailer'
import { COMPANY_INFO } from '../src/data/siteData.js'

const limits = { name: 100, email: 254, phone: 40, subject: 150, message: 4000 }
const maxBodyBytes = 24 * 1024
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/

function respond(response, status, error) {
  response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  response.end(JSON.stringify(error ? { error } : { ok: true }))
}

function validate(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null
  const topic = data.topic ?? 'support'
  if (topic !== 'general' && topic !== 'support') return null
  const fields = { topic }
  for (const [name, limit] of Object.entries(limits)) {
    if (typeof data[name] !== 'string') return null
    const value = data[name].trim()
    if (value.length > limit || (name !== 'phone' && !value)) return null
    if (name !== 'message' && /[\r\n\u0000]/.test(value)) return null
    fields[name] = value
  }
  return emailPattern.test(fields.email) ? fields : null
}

export function createInquiryHandler(env, createTransport = nodemailer.createTransport) {
  const user = env.CONTACT_SMTP_USER
  const password = env.CONTACT_SMTP_PASSWORD
  const host = env.CONTACT_SMTP_HOST
  const transport = user && password && host && createTransport({
    host,
    port: 465,
    secure: true,
    auth: { user, pass: password },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  })
  let sending = false

  return async (request, response) => {
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST')
      return respond(response, 405, 'Use POST to send an inquiry.')
    }

    const origin = request.headers.origin
    if (origin !== `http://${request.headers.host}` && origin !== `https://${request.headers.host}`) {
      return respond(response, 403, 'Please submit from the website.')
    }

    if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
      return respond(response, 415, 'Expected a JSON inquiry.')
    }

    let fields
    try {
      const chunks = []
      let size = 0
      for await (const chunk of request.iterator({ destroyOnReturn: false })) {
        size += chunk.length
        if (size > maxBodyBytes) {
          request.resume()
          return respond(response, 413, 'The inquiry is too large.')
        }
        chunks.push(chunk)
      }
      fields = validate(JSON.parse(Buffer.concat(chunks).toString('utf8')))
    } catch {
      return respond(response, 400, 'The inquiry could not be read.')
    }

    if (!fields) return respond(response, 400, 'Check the required fields and email address.')
    const recipient = fields.topic === 'general' ? COMPANY_INFO.inquiryEmail : COMPANY_INFO.supportEmail
    if (!transport) return respond(response, 503, `Online mail is unavailable. Please email ${recipient}.`)
    if (sending) return respond(response, 429, 'Another inquiry is being sent. Please try again shortly.')

    sending = true
    try {
      const result = await transport.sendMail({
        from: { name: 'DN TECH SOLUTION Website', address: user },
        to: recipient,
        replyTo: fields.email,
        subject: `[Website inquiry] ${fields.subject}`,
        text: [
          `Name: ${fields.name}`,
          `Email: ${fields.email}`,
          `Phone: ${fields.phone || 'Not provided'}`,
          '',
          fields.message,
        ].join('\n'),
      })
      if (!result.accepted.includes(recipient)) throw new Error('Recipient not accepted')
      return respond(response, 200)
    } catch {
      return respond(response, 502, `Mail could not be sent. Please try again or email ${recipient}.`)
    } finally {
      sending = false
    }
  }
}

export function inquiryMailPlugin(env) {
  const handler = createInquiryHandler(env)
  const attach = (server) => {
    server.middlewares.use('/api/contact', handler)
  }
  return { name: 'inquiry-mail', configureServer: attach, configurePreviewServer: attach }
}
