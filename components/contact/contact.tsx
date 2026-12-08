import React from "react";

import { ContactIntro } from "@/components/contact/contact-intro";
import { ContactForm } from "@/components/contact/contact-form";


export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
      className="w-full overflow-x-hidden bg-[#167C80] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ContactIntro />
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
