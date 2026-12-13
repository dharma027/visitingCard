import { createServer } from 'node:http'
import { createInquiryHandler } from './inquiry-mail.js'

const handleInquiry = createInquiryHandler(process.env)
const server = createServer((request, response) => {
  if (request.url?.split('?')[0] === '/api/contact') {
    return handleInquiry(request, response)
  }
  response.writeHead(404)
  response.end()
})

server.listen(4174, '127.0.0.1')
