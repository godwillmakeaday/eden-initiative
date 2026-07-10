"use client";

import { useState } from "react";
import { SectionHeader } from "./ui";
import { brand, interestAreas } from "@/lib/data";

const inputClasses =
  "w-full rounded-xl border border-canopy/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-bark/60 transition-colors focus:border-leaf";

export default function VolunteerForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="join" className="scroll-mt-20 bg-canopy py-20 sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Volunteer & Join"
              title="Join the movement to green our world."
              lede="Whether you can plant, teach, organize, advocate, or simply show up — there is a place for you in this work. Tell us who you are and how you would like to help."
              tone="dark"
            />
            <ul className="mt-8 space-y-3 text-sm text-fern/90">
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                Volunteer on tree planting, clean-ups, and community greening days.
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                Bring Eden programs to your school, community, or organization.
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                Support the work with skills, resources, or partnership.
              </li>
            </ul>
            <p className="mt-8 font-display text-lg font-medium text-fern">
              {brand.phrases.action}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="rounded-3xl bg-paper p-6 shadow-lift sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-canopy">
                  Full Name
                </label>
                <input id="fullName" name="fullName" type="text" placeholder="Your full name" className={inputClasses} />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-canopy">
                  Email
                </label>
                <input id="email" name="email" type="email" placeholder="you@example.com" className={inputClasses} />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-canopy">
                  Phone Number
                </label>
                <input id="phone" name="phone" type="tel" placeholder="+234 ..." className={inputClasses} />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="location" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-canopy">
                  Location
                </label>
                <input id="location" name="location" type="text" placeholder="City, State" className={inputClasses} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="interest" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-canopy">
                  Area of Interest
                </label>
                <select id="interest" name="interest" defaultValue="" className={inputClasses}>
                  <option value="" disabled>
                    Choose an area of interest
                  </option>
                  {interestAreas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-canopy">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us how you would like to be part of the mission…"
                  className={inputClasses}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-leaf px-6 py-3.5 text-sm font-semibold text-paper shadow-card transition-all hover:-translate-y-0.5 hover:bg-sprout hover:shadow-lift"
            >
              Join the Mission
            </button>

            <p className="mt-4 text-center text-xs text-bark" role="status" aria-live="polite">
              {submitted
                ? "Thank you for stepping forward. Sign-ups open officially soon — your interest is noted."
                : "Sign-up processing launches soon. The form is ready for the movement."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
