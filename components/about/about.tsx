"use client";

import Image from "next/image";
import { useState } from "react";

const PROFILE_IMAGE_SRC = "/profile.png";
const CV_FILE_PATH = "/api/download-cv";

const EXPERTISE_BADGES = [
  "AI Automation",
  "CRM & Integrations",
  "AI Agents",
  "Web Development",
];

export default function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full scroll-mt-16 overflow-x-hidden bg-[#167C80] py-16 text-white sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* Profile Image & Identity Column */}
          <div className="mx-auto flex w-full max-w-sm flex-col items-center text-center md:col-span-5 md:max-w-none">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border-2 border-white/25 bg-[#126669] shadow-lg">
              {!imageError ? (
                <Image
                  src={PROFILE_IMAGE_SRC}
                  alt="Profile photograph of Emmanuel Ishaku, AI Automation & Integration Engineer"
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 40vw, 450px"
                  className="object-cover object-center"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div
                  role="img"
                  aria-label="Profile photograph placeholder for Emmanuel Ishaku"
                  className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1B8E92] to-[#115E61] p-6 text-center text-[#E6F3F3]"
                >
                  <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/10 shadow-inner">
                    <svg
                      xmlns="http://w3.org"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-12 w-12 text-white"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <span className="text-base font-semibold tracking-wide text-white">
                    Emmanuel Ishaku
                  </span>
                  <span className="mt-1 text-xs text-[#E6F3F3]">
                    AI Automation &amp; Integration Engineer
                  </span>
                </div>
              )}
            </div>

            <h3 className="mt-5 text-xl font-bold tracking-tight text-white sm:text-2xl">
              Emmanuel Ishaku
            </h3>
            <p className="mt-1 text-sm font-medium text-[#E6F3F3] sm:text-base">
              AI Automation &amp; Integration Engineer
            </p>
          </div>

          {/* Bio & Introduction Column */}
          <div className="flex flex-col items-start md:col-span-7">
            <h2
              id="about-heading"
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              About Me
            </h2>

            <p className="mt-2.5 text-lg font-semibold leading-snug text-white sm:text-xl">
              AI Automation &amp; Integration Engineer
            </p>

            {/* Expertise Badges */}
            <ul
              aria-label="Core areas of expertise"
              className="mt-4 flex flex-wrap gap-2.5"
            >
              {EXPERTISE_BADGES.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-medium tracking-wide text-white backdrop-blur-xs sm:text-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>

            {/* Biography */}
            <div className="mt-7 max-w-prose space-y-5 text-base leading-7 text-white sm:text-lg sm:leading-8">
              <p>
                I&apos;m a developer from Nigeria who uses AI, automation, and
                technology to help businesses scale and achieve measurable
                results.
              </p>
              <p>
                I care more about outcomes than tools—understanding how a
                business works, finding what can be improved, and building
                systems that make a real difference.
              </p>
              <p>
                From copywriting to web development and now AI automation,
                I&apos;ve built my skills around one goal: helping businesses
                make more money through better technology.
              </p>
            </div>

            {/* Download CV Button */}
            <div className="mt-9 w-full sm:w-auto">
              <a
                href={CV_FILE_PATH}
                download="Emmanuel-Ishaku-CV.pdf"
                aria-label="Download My CV (PDF)"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#FFFFFF] px-6 py-3.5 text-base font-semibold text-[#167C80] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E6F3F3] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                <svg
                  xmlns="http://w3.org"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                <span>Download My CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
