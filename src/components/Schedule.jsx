import React from 'react';
import { Clock, Terminal } from 'lucide-react';

const SCHEDULE_DATA = [
  {
    time: '10:00 AM - 10:15 AM',
    tLabel: '10:00 AM',
    title: 'Introduction to TinkerHub',
    desc: 'Welcome note and overview of the TinkerHub community, maker culture, and the Pi Jam event outline.',
    speaker: 'None',
    type: 'system'
  },
  {
    time: '10:15 AM - 10:45 AM',
    tLabel: '10:15 AM',
    title: 'Getting Started with Raspberry Pi',
    desc: 'An introductory guide for beginners on hardware setup, OS installation, and basic GPIO operations.',
    speaker: 'Sanal Sivakumar',
    type: 'talk'
  },
  {
    time: '10:50 AM - 11:20 AM',
    tLabel: '10:50 AM',
    title: 'IoT Made Easy: MQTT & Node-RED on Raspberry Pi',
    desc: 'Connecting sensors, sending messages via MQTT, and creating visual automation flows using Node-RED.',
    speaker: 'Ashish Joy & Nikhil Nair',
    type: 'talk'
  },
  {
    time: '11:20 AM - 11:40 AM',
    tLabel: '11:20 AM',
    title: 'How and Why I Built a Custom Macro Pad',
    desc: 'Step-by-step design walk of building a custom USB macro pad using Raspberry Pi Silicon.',
    speaker: 'Abhiram NJ',
    type: 'talk'
  },
  {
    time: '11:40 AM - 12:00 PM',
    tLabel: '11:40 AM',
    title: 'Break & Networking',
    desc: 'System rest. Connect with makers at their showcase desks and swap project telemetry.',
    speaker: 'None',
    type: 'system'
  },
  {
    time: '12:00 PM - 12:40 PM',
    tLabel: '12:00 PM',
    title: 'Running Gemma on Raspberry Pi',
    desc: 'Deploying Google\'s lightweight Gemma open LLM model directly on local Raspberry Pi hardware.',
    speaker: 'Mohammed Shan',
    type: 'talk'
  },
  {
    time: '12:40 PM - 01:40 PM',
    tLabel: '12:40 PM',
    title: 'Lunch Break',
    desc: 'Informal food, maker discussions, and cooling cycles.',
    speaker: 'None',
    type: 'system'
  },
  {
    time: '01:40 PM - 02:00 PM',
    tLabel: '01:40 PM',
    title: 'How to Setup Your Own Local Cloud',
    desc: 'Setting up private local cloud storage, server containers, and access pipelines on a single Pi board.',
    speaker: 'Rishi Krishna S',
    type: 'talk'
  },
  {
    time: '02:00 PM - 02:20 PM',
    tLabel: '02:00 PM',
    title: 'How I Built an Autonomous Drone Using Raspberry Pi',
    desc: 'Telemetry logging, sensor interfacing, and building the flight control loop using Pi processors.',
    speaker: 'Vaishnav Prabhandh',
    type: 'talk'
  },
  {
    time: '02:20 PM - 03:00 PM',
    tLabel: '02:20 PM',
    title: 'Project Presentations',
    desc: 'Showcasing innovative projects built by the community makers. Live demos and Q&A sessions.',
    speaker: 'None',
    type: 'system'
  },
  {
    time: '03:00 PM - 04:00 PM',
    tLabel: '03:00 PM',
    title: 'Most Efficient LED Blink Competition',
    desc: 'A fun hacking challenge to write the most efficient code to blink an LED on Raspberry Pi.',
    speaker: 'None',
    type: 'system'
  }
];

export default function Schedule() {
  return (
    <section id="schedule" className="py-20 px-6 md:px-12 bg-kasavu border-t-[3.5px] border-teak relative">
      {/* Clean graph paper decoration */}
      <div className="absolute inset-0 charupadi-overlay pointer-events-none opacity-30" />

      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b-2 border-teak">
          <div className="text-left mb-6 md:mb-0">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-brass font-black block mb-2">
              Timining
            </span>
            <h2 className="font-sans font-black text-3xl md:text-4xl text-teak tracking-tight">
              Event  Schedule
            </h2>

          </div>

          <div className="font-mono text-xs p-2 bg-kasavu-dark border-2 border-teak rounded-lg shadow-[3px_3px_0px_0px_var(--color-teak)] font-black text-brass uppercase tracking-wider">
            July 11, 2026 // Saturday
          </div>
        </div>

        {/* Bus Timeline */}
        <div className="relative border-l-2 border-teak pl-8 ml-4 md:ml-12 space-y-12">

          {/* Signal clock track line overlay (vertical) */}
          <div className="absolute top-0 bottom-0 left-[-2.5px] w-[3.5px] bg-teak pointer-events-none" />

          {SCHEDULE_DATA.map((item, idx) => (
            <div key={idx} className="relative group text-left">

              {/* Bus trace connector joint (circle node) */}
              <div className="absolute left-[-42.5px] top-1.5 w-6.5 h-6.5 flex items-center justify-center bg-kasavu border-2.5 border-teak rounded-full group-hover:scale-110 transition-all duration-200 shadow-[1.5px_1.5px_0px_0px_var(--color-teak)]">
                <div className={`w-2.5 h-2.5 rounded-full border border-teak ${item.type === 'system' ? 'bg-brass' : 'bg-leaf-green'}`} />
              </div>

              {/* Day Time Register block */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">

                {/* Time & Logic Clock Indicator */}
                <div className="md:col-span-1 flex md:flex-col items-baseline md:items-start justify-between md:justify-start">
                  <div className="flex items-center text-teak font-sans font-black text-sm tracking-wider">
                    <Clock className="w-4 h-4 mr-1.5 text-brass" /> {item.time}
                  </div>
                  <span className="font-mono text-[10px] text-brass font-black uppercase tracking-widest mt-1">
                    {item.tLabel}
                  </span>
                </div>

                {/* Event Description Card (Neo-brutalism) */}
                <div className="md:col-span-3 border-2.5 border-teak bg-kasavu-dark p-5 md:p-6 rounded-xl hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[5px_5px_0px_0px_var(--color-teak)] transition-all duration-200 shadow-[3px_3px_0px_0px_var(--color-teak)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 border-b-2 border-teak/10 pb-2">
                    <h3 className="font-sans font-black text-base text-teak tracking-wide">
                      {item.title}
                    </h3>
                    {item.speaker !== 'None' && (
                      <span className="font-mono text-[9px] uppercase tracking-wider text-teak font-black border-2 border-teak px-2 py-0.5 rounded bg-brass-light/80 shadow-[1px_1px_0px_0px_var(--color-teak)]">
                        {item.speaker}
                      </span>
                    )}
                  </div>
                  <p className="font-serif text-xs md:text-sm text-teak-light leading-relaxed font-bold">
                    {item.desc}
                  </p>

                  {/* Digital high/low wave visualizer mimicking a signal */}
                  <div className="mt-4 pt-3 border-t-2 border-teak/10 flex justify-between font-mono text-[8px] text-teak font-black">
                    <span className="flex items-center"><Terminal className="w-3.5 h-3.5 mr-1 text-brass" /> BUS_CMD // {item.type.toUpperCase()}</span>
                    <span>CLK_SIG // HIGH</span>
                  </div>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
