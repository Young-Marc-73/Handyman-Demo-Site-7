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
              Preparation matters before the first board goes down
            </h2>
            <p className="text-medium">
              A solid subfloor is the essential foundation where all good
              flooring truly begins. We thoroughly inspect, carefully level, and
              meticulously prepare the base so your new floor sits perfectly
              right and lasts significantly longer. Our expert team ensures
              every detail is addressed to create an ideal surface that will
              support your flooring investment for years to come.
            </p>
          </div>
          <div className="grid grid-cols-1 items-start justify-center gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/floor.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Subfloor preparation
              </h3>
              <p>
                We carefully level uneven surfaces and repair any existing
                damage before the installation process begins to ensure a proper
                foundation for your project.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/floor.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Moisture barriers
              </h3>
              <p>
                Protection against water damage is essential for keeping your
                floors sound and beautiful for years to come. By implementing
                proper waterproofing measures and maintenance strategies, you
                can significantly extend the lifespan of your flooring
                investment and prevent costly repairs down the road.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/transition_slide.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Finishing touches
              </h3>
              <p>
                Trim, transitions, and sealing complete the job with precision
                and attention to detail. These finishing touches represent the
                culmination of careful craftsmanship, ensuring that every edge
                is properly finished and every joint is securely sealed for
                lasting durability and protection.
              </p>
            </div>
          </div>
          <div className="mt-12 flex items-center gap-4 md:mt-18 lg:mt-20">
            <Button variant="secondary" href="/choose-us">Learn</Button>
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
