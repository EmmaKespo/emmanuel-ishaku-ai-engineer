"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SOCIAL_LINKS } from "./nav-data";
import MobileNavMenu from "./MobileNavMenu";

export default function Navbar() {
  const pathname = usePathname();

  const handleDesktopNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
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

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
      className="sticky top-0 z-50 w-full border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-md"
    >
      <nav
        aria-label="Primary Navigation"
        className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo */}
        <div className="flex shrink-0 items-center">
          <Link
            href="/"
            onClick={handleLogoClick}
            style={{ fontFamily: '"Trebuchet MS", Arial, sans-serif' }}
            className="text-xl font-bold tracking-tight text-[#1F2937] transition-colors duration-200 hover:text-[#167C80]"
          >
            BuildWith<span className="text-[#167C80]">Emma</span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex md:items-center md:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(e) => handleDesktopNavClick(e, link.href)}
                  className={`inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm text-[#167C80] transition-colors duration-200 hover:bg-[#F7FAFA] hover:text-[#177E89] ${
                    isActive ? "font-bold" : "font-semibold"
                  }`}
                >
                  <span className="text-[#167C80]">{link.icon}</span>
                  <span>{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop Social Links */}
        <div className="hidden md:flex md:items-center md:gap-2">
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

        {/* Mobile Navigation Component */}
        <MobileNavMenu pathname={pathname} />
      </nav>
    </header>
  );
}
