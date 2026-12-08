import React from "react";

// Replace with your actual scheduling link (e.g., Calendly or Cal.com)
const BOOKING_URL = "#replace-with-booking-url";

interface ContactIntroProps {
  bookingUrl?: string;
}

export function ContactIntro({ bookingUrl = BOOKING_URL }: ContactIntroProps) {
  return (
    <div className="text-center lg:text-left">
      <h2
        id="contact-heading"
        style={{ fontFamily: '"Trebuchet MS", Arial, sans-serif' }}
        className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight"
      >
        Ready to build something that works smarter?
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg lg:mx-0">
        Let&apos;s discuss how technology, AI and automation can help improve
        your business and solve real problems.
      </p>

      <div className="mt-8 flex justify-center lg:justify-start">
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book a Free Call (opens in a new tab)"
          className="inline-flex w-full items-center justify-center rounded-lg border border-white/25 bg-[#177E89] px-7 py-4 text-base font-semibold text-white shadow-md transition-colors duration-200 hover:bg-[#136871] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
        >
          Book a Free Call →
        </a>
      </div>
    </div>
  );
}
