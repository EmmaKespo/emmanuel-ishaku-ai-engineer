"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { NAV_LINKS, SOCIAL_LINKS } from "./nav-data";

interface MobileNavMenuProps {
  pathname: string;
}

export default function MobileNavMenu({ pathname }: MobileNavMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsOpen(false);

    if (href === "/" && pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (href.startsWith("#")) {
      const targetElement = document.querySelector(href);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", href);
      }
    }
  };

  return (
    <div className="md:hidden">
      {/* Hamburger / Close Button */}
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
        aria-label={isOpen ? "Close main menu" : "Open main menu"}
        className="inline-flex items-center justify-center rounded-md p-2 text-[#167C80] transition-colors duration-200 hover:bg-[#F7FAFA] hover:text-[#177E89]"
      >
        {isOpen ? (
          <svg
            xmlns="http://w3.org"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" x2="6" y1="6" y2="18" />
            <line x1="6" x2="18" y1="6" y2="18" />
          </svg>
        ) : (
          <svg
            xmlns="http://w3.org"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        )}
      </button>

      {/* Mobile Dropdown Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation-menu"
          className="absolute inset-x-0 top-16 border-t border-b border-[#E2E8F0] bg-[#FFFFFF] px-4 pt-3 pb-5 shadow-sm"
        >
          <ul className="flex flex-col space-y-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-base text-[#167C80] transition-colors duration-200 hover:bg-[#F7FAFA] hover:text-[#177E89] ${
                      isActive
                        ? "bg-[#F7FAFA] font-bold"
                        : "font-semibold"
                    }`}
                  >
                    <span className="text-[#167C80]">{link.icon}</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile Social Links */}
          <div className="mt-4 flex items-center gap-3 border-t border-[#E2E8F0] px-2 pt-4">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit BuildWithEmma on ${social.name}`}
                className="rounded-md p-2 text-[#64748B] transition-colors duration-200 hover:bg-[#F7FAFA] hover:text-[#177E89]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
