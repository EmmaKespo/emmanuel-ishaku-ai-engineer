"use client";

import React, { startTransition, useEffect, useState } from "react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    startTransition(() => {
      setCurrentYear(new Date().getFullYear());
    });
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
      className="w-full border-t border-[#E2E8F0] bg-[#FFFFFF]"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Copyright */}
        <p className="text-sm font-medium text-[#64748B]">
          &copy; {currentYear}{" "}
          <span className="font-semibold text-[#1F2937]">
            BuildWith<span className="text-[#167C80]">Emma</span>
          </span>
          . All rights reserved.
        </p>

        {/* Move to Top Arrow Button */}
        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Scroll back to top"
          className="inline-flex items-center justify-center rounded-md border border-[#E2E8F0] bg-[#FFFFFF] p-2 text-[#167C80] transition-colors duration-200 hover:bg-[#F7FAFA] hover:text-[#177E89]"
        >
          <svg
            xmlns="http://w3.org"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
