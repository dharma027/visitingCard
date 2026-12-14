import { MoonStar, Sun } from 'lucide-react';
import dayRobot from '../day-robot-reference.png';
import referenceArtwork from '../day-night-reference.png';

export default function DayNightStory() {
  return (
    <section className="day-night-story enterprise-shell" aria-labelledby="day-night-heading">
      <header>
        <p className="brand-eyebrow">DN TECH SOLUTION</p>
        <h2 id="day-night-heading">Day &amp; Night Tech Solution</h2>
        <p>From everyday problems to practical digital solutions.</p>
      </header>
      <div className="day-night-reveal">
        <video
          className="day-night-reveal-player"
          aria-label="DN Tech Solution logo reveal"
          controls
          playsInline
          preload="none"
          poster="/dn-logo-reveal.webp"
          width="960"
          height="540"
        >
          <source src="/dn-logo-reveal.mp4" type="video/mp4" />
        </video>
        <div className="day-night-reveal-copy">
          <p className="brand-eyebrow">THE DN LOGO</p>
          <h3>Day &amp; Night in motion</h3>
          <p>The sun lights up D for Day. The crescent and star mark N for Night.</p>
        </div>
      </div>
      <div className="day-night-grid">
        <article>
          <div className="day-night-art day-night-day">
            <img src={dayRobot} alt="Friendly cat-shaped robot with a glowing visor" loading="lazy" decoding="async" />
          </div>
          <div className="day-night-copy">
            <h3><Sun size={20} aria-hidden="true" /> Day <span>The technology side</span></h3>
            <p>Day is the friendly robot that turns an everyday problem into a practical digital tool.</p>
          </div>
        </article>
        <article>
          <div className="day-night-art day-night-night">
            <img src={referenceArtwork} alt="Young inventor in a futuristic city" loading="lazy" decoding="async" />
          </div>
          <div className="day-night-copy">
            <h3><MoonStar size={20} aria-hidden="true" /> Night <span>The human side</span></h3>
            <p>Night is the curious inventor who spots what could be simpler and brings the problem to Day.</p>
          </div>
        </article>
      </div>
    </section>
  );
}
