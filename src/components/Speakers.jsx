import React from 'react';

// Import speaker photos from assets
import abhiramImg from '../assets/speakers/Abhiram NJ ,software engineer@t4gc.png';
import ashishImg from '../assets/speakers/Ashish  Joy,Technology fellow ,fablab kerala.png';
import nikhilImg from '../assets/speakers/Nikhil nair ,technology fellow,fablab kerala.png';
import rishiImg from '../assets/speakers/Rishi Krishna S,maker.png';
import shanImg from '../assets/speakers/mohammed shan,maker.png';
import sanalImg from '../assets/speakers/sanal sivakumar ,maker.png';
import vaishnavImg from '../assets/speakers/vaishnav Prabhandh ,maker.png';

const SPEAKERS_DATA = [
  {
    image: abhiramImg,
    name: 'Abhiram NJ',
    role: 'Software Engineer @ T4GC',
    talk: 'How and Why I Built a Custom Macro Pad',
    linkedin: 'https://www.linkedin.com/in/abhiram-n-j/'
  },
  {
    image: ashishImg,
    name: 'Ashish Joy',
    role: 'Technology Fellow @ Fablab Kerala',
    talk: 'IoT Made Easy: MQTT & Node-RED on Raspberry Pi',
    linkedin: 'https://www.linkedin.com/in/ashishjoy-mr/'
  },
  {
    image: nikhilImg,
    name: 'Nikhil Nair',
    role: 'Technology Fellow @ Fablab Kerala',
    talk: 'IoT Made Easy: MQTT & Node-RED on Raspberry Pi',
    linkedin: 'https://www.linkedin.com/in/nikhilnair29/'
  },
  {
    image: rishiImg,
    name: 'Rishi Krishna S',
    role: 'Maker',
    talk: 'How to Setup Your Own Local Cloud',
    linkedin: 'https://www.linkedin.com/in/rishikrishnas/'
  },
  {
    image: shanImg,
    name: 'Mohammed Shan',
    role: 'Maker',
    talk: 'Running Gemma on Raspberry Pi',
    linkedin: 'https://www.linkedin.com/in/m-shan/'
  },
  {
    image: sanalImg,
    name: 'Sanal Sivakumar',
    role: 'Maker',
    talk: 'Getting Started with Raspberry Pi',
    linkedin: 'https://www.linkedin.com/in/sanal-sivakumar-3545a6280/'
  },
  {
    image: vaishnavImg,
    name: 'Vaishnav Prabhandh',
    role: 'Maker',
    talk: 'How I Built an Autonomous Drone Using Raspberry Pi',
    linkedin: 'https://www.linkedin.com/in/vaishnav-d-prabhath?utm_source=share_via&utm_content=profile&utm_medium=member_android'
  }
];

export default function Speakers() {
  return (
    <section id="speakers" className="py-20 px-6 md:px-12 silicon-grid border-t-[3.5px] border-teak relative">
      {/* Clean graph paper decoration */}
      <div className="absolute inset-0 charupadi-overlay pointer-events-none opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-brass font-black block mb-2">
            Instruction Cache // Keynote Presenters
          </span>
          <h2 className="font-sans font-black text-3xl md:text-4xl text-teak tracking-tight">
            Meet the Speakers
          </h2>
          <p className="font-serif text-sm text-teak mt-2 max-w-xl mx-auto font-bold">
            Leading engineering thinkers, kernel hackers, and IoT builders set to share their telemetry and system nodes.
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
          {SPEAKERS_DATA.map((speaker, index) => (
            <div
              key={index}
              className="neo-card p-6 bg-kasavu-dark border-2 border-teak flex flex-col justify-between hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_var(--color-teak)] transition-all w-full sm:w-[280px] md:w-[320px] lg:w-[280px] xl:w-[260px] min-h-[340px]"
            >
              <div>
                {/* Chip-style Avatar with Speaker Image */}
                <div className="relative w-20 h-20 bg-kasavu border-2 border-teak rounded-lg overflow-hidden flex items-center justify-center shadow-[3px_3px_0px_0px_var(--color-teak)] mb-4">
                  <img src={speaker.image} alt={speaker.name} className="w-full h-full object-cover" />

                  {/* Microchip pins visual simulation */}
                  <div className="absolute top-1/2 -left-1 w-1 h-3 bg-teak -translate-y-1/2 rounded-r z-10" />
                  <div className="absolute top-1/2 -right-1 w-1 h-3 bg-teak -translate-y-1/2 rounded-l z-10" />
                  <div className="absolute left-1/2 -top-1 w-3 h-1 bg-teak -translate-x-1/2 rounded-b z-10" />
                  <div className="absolute left-1/2 -bottom-1 w-3 h-1 bg-teak -translate-x-1/2 rounded-t z-10" />
                </div>

                {/* Speaker Identity */}
                <h3 className="font-sans font-black text-base text-teak tracking-wide mb-0.5">
                  {speaker.name}
                </h3>
                <span className="font-mono text-[9px] text-brass uppercase font-black tracking-wider block mb-3">
                  {speaker.role}
                </span>

                {/* Talk Info */}
                <div className="bg-kasavu p-3 border border-teak/20 rounded-md">
                  <span className="font-mono text-[8px] text-terracotta uppercase font-black tracking-widest block mb-1">
                    TALK // TOPIC
                  </span>
                  <p className="font-sans font-bold text-xs text-teak leading-snug">
                    "{speaker.talk}"
                  </p>
                </div>
              </div>

              {/* Connect on LinkedIn Button */}
              <a
                href={speaker.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn w-full mt-4 py-2 bg-brass text-white hover:bg-brass-dark text-[10px] tracking-wider font-black font-sans uppercase flex items-center justify-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                Connect on LinkedIn
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
