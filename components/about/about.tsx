"use client";

import Image from "next/image";
import { useState } from "react";

const PROFILE_IMAGE_SRC = "/images/profile.jpg";
const CV_FILE_PATH = "/documents/BuildWithEmma-CV.pdf";

export default function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full scroll-mt-16 overflow-x-hidden bg-surface py-16 text-surface-foreground sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* Profile Image & Identity Column */}
          <div className="mx-auto flex w-full max-w-sm flex-col items-center text-center md:col-span-5 md:max-w-none">
            <div className="card-tertiary relative aspect-square w-full overflow-hidden rounded-2xl shadow-sm">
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
                  className="flex h-full w-full flex-col items-center justify-center bg-muted p-6 text-center text-muted-foreground"
                >
                  <svg
                    xmlns="http://w3.org"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="mb-3 h-14 w-14 text-primary/70"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span className="text-sm font-medium text-surface-foreground">
                    Profile Photo Placeholder
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground">
                    Add photo at public{PROFILE_IMAGE_SRC}
                  </span>
                </div>
              )}
            </div>

            <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Emmanuel Ishaku
            </h3>
            <p className="mt-1 text-sm font-medium text-primary sm:text-base">
              AI Automation &amp; Integration Engineer
            </p>
          </div>

          {/* Bio & Introduction Column */}
          <div className="flex flex-col items-start md:col-span-7">
            <h2
              id="about-heading"
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              About Me
            </h2>

            <p className="mt-2 text-sm font-semibold leading-snug text-primary sm:text-base">
              AI Automation Engineer | Marketing &amp; Sales Automation | CRM |
              AI Agents | Web Developer
            </p>

            <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-foreground/90 sm:text-lg">
              <p>
                I m a developer from Nigeria who uses AI, automation, and
                technology to help businesses scale and achieve measurable
                results.
              </p>
              <p>
                I care more about outcomes than tools—understanding how a
                business works, finding what can be improved, and building
                systems that make a real difference.
              </p>
              <p>
                From copywriting to web development and now AI automation, I ve
                built my skills around one goal: helping businesses make more
                money through better technology.
              </p>
            </div>

            <div className="mt-8 w-full sm:w-auto">
              <a
                href={CV_FILE_PATH}
                download="BuildWithEmma-CV.pdf"
                aria-label="Download My CV (PDF)"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-secondary px-6 py-3.5 text-base font-semibold text-secondary-foreground shadow-sm transition-colors hover:bg-secondary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto"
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
