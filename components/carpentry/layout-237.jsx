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
              What we build for your home
            </h2>
            <p className="text-medium">
              We handle every carpentry project with meticulous precision and
              unwavering care, treating each task as if it were our own home.
              Whether it's a small repair, custom woodworking, or a complete
              renovation, our team of skilled craftsmen brings years of
              experience and expertise to deliver exceptional results that are
              built to last for decades to come.
            </p>
          </div>
          <div className="grid grid-cols-1 items-start justify-center gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/build.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Custom shelving and built-ins
              </h3>
              <p>
                We design and install custom shelving systems that are carefully
                tailored to match your unique space, aesthetic preferences, and
                functional needs.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/roofing.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Trim and molding installation
              </h3>
              <p>
                Detailed trim work, including crown molding, baseboards, and
                chair rails, adds distinctive character and visual polish to any
                room in your home, elevating the overall aesthetic and creating
                a more refined, finished appearance throughout your living
                spaces.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/window.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Door and window framing
              </h3>
              <p>
                We meticulously frame all openings with precision craftsmanship
                to ensure proper fit, function, and long-lasting performance.
                Our skilled team carefully measures and constructs each frame to
                meet exact specifications, guaranteeing that doors, windows, and
                other openings operate smoothly and maintain their integrity
                over time.
              </p>
            </div>
          </div>
          <div className="mt-12 flex items-center gap-4 md:mt-18 lg:mt-20">
            <Button variant="secondary" href="/choose-us">Explore</Button>
            <Button
              iconRight={<ChevronRight className="text-scheme-text" />}
              variant="link"
              size="link"
             href="/choose-us">
              More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
