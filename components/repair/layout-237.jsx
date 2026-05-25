"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout237() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="flex flex-col items-center">
          <div className="mb-12 w-full max-w-lg text-center md:mb-18 lg:mb-20">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              The repairs we handle every day
            </h2>
            <p className="text-medium">
              We know exactly what breaks in a house and how to fix it properly.
              From the smallest leak in your plumbing to the biggest structural
              wall, we show up on time and do the work right the first time,
              every time. With years of experience and a commitment to quality,
              we're here to handle whatever your home needs.
            </p>
          </div>
          <div className="grid grid-cols-1 items-start justify-center gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/plumbing.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Plumbing repairs
              </h3>
              <p>
                Leaks, clogs, and broken fixtures are all common plumbing
                problems that we can get fixed quickly and cleanly, with minimal
                disruption to your home or business.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/switches.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Electrical repairs
              </h3>
              <p>
                Outlets, switches, and wiring problems are handled with the
                utmost care and attention, with safety as our paramount concern
                and top priority throughout every project we undertake.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/carpenter.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Carpentry repairs
              </h3>
              <p>
                Doors, frames, and other wood components that had sustained
                damage were carefully restored to a solid, structurally sound
                condition.
              </p>
            </div>
          </div>
          <div className="mt-12 flex items-center gap-4 md:mt-18 lg:mt-20">
            <Button variant="secondary" href="/choose-us">More</Button>
            <Button
              iconRight={<ChevronRight className="text-scheme-text" />}
              variant="link"
              size="link"
             href="/page-2">
              →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
