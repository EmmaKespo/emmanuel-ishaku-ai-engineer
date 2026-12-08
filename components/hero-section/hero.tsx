import React from "react";

/**
 * CONFIGURATION
 * Update these placeholders with your actual contact details and booking link.
 */
const WHATSAPP_NUMBER = "2348066594153";
const WHATSAPP_MESSAGE =
  "Hello Emma, I'm interested in your AI automation services.";
const BOOKING_URL = "https://app.google";

export function Hero() {
  const waHost = ["wa", "me"].join(".");
  const url = new URL(`https://${waHost}/${WHATSAPP_NUMBER}`);
  url.searchParams.set("text", WHATSAPP_MESSAGE);
  const whatsappUrl = url.toString();



  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[85vh] w-full items-center justify-center overflow-x-hidden bg-[#167C80] px-4 py-20 text-white sm:px-6 lg:px-8"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      {/* Subtle tonal background accent using Tertiary Balanced Teal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_#2A7F82_0%,_#167C80_75%)] opacity-80"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* 1. Main Heading */}
        <h1
          id="hero-heading"
          className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          style={{ fontFamily: '"Trebuchet MS", Arial, sans-serif' }}
        >
          Hi, I&apos;m Emma
        </h1>

        {/* 2. Professional Title */}
        <p
          className="mt-4 text-xl font-semibold tracking-wide text-teal-50 sm:text-2xl md:mt-5"
          style={{ fontFamily: '"Trebuchet MS", Arial, sans-serif' }}
        >
          AI Automation &amp; Integration Engineer
        </p>

        {/* 3. Supporting Description */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-teal-50/95 sm:text-lg md:text-xl">
          I build intelligent systems that automate business workflows, improve
          operations, and help businesses scale through AI and technology.
        </p>

        {/* 4. Call-to-Action Buttons */}
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-5">
          {/* Primary CTA: Book a Free AI Business Consultation */}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-lg border-2 border-white bg-white px-7 py-3.5 text-base font-bold text-[#167C80] shadow-md transition-all duration-200 hover:border-teal-50 hover:bg-teal-50 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-white/50 sm:w-auto"
          >
            Book a Free AI Business Consultation
          </a>

          {/* Secondary CTA: Chat with Emma on WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-lg border-2 border-white/85 bg-[#177E89] px-7 py-3.5 text-base font-bold text-white shadow-sm transition-all duration-200 hover:border-white hover:bg-[#2A7F82] hover:shadow-md focus:outline-none focus:ring-4 focus:ring-white/50 sm:w-auto"
          >
            Chat with Emma on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
