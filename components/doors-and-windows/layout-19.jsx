"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout19() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Storm and entry doors that stand the test
            </h2>
            <p className="mb-5 text-medium md:mb-6">
              Your front door takes a relentless beating from harsh weather
              conditions and the inevitable passage of time. We specialize in
              the professional installation and repair of high-quality storm and
              entry doors that are engineered and built to last for years to
              come, effectively keeping the damaging elements out and your home
              secure and protected. These doors serve as the critical first line
              of defense against wind, rain, snow, and other environmental
              hazards that threaten your home's integrity and your family's
              safety.
            </p>
            <ul className="my-4 list-disc pl-5">
              <li className="my-1 self-start pl-2">
                <p>Weather-resistant frames and seals</p>
              </li>
              <li className="my-1 self-start pl-2">
                <p>Heavy-duty locks and reinforced hinges</p>
              </li>
              <li className="my-1 self-start pl-2">
                <p>Professional installation for perfect fit</p>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button title="Contact" variant="secondary" href="/page-2">
                Contact
              </Button>
              <Button
                title="Learn"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
               href="/choose-us">
                Learn
              </Button>
            </div>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/abd9f5af-19c0-4b41-3a94-c46e20608901/2560?exp=1780272000&sig=d398c4a07a28078f441bcbf3a80f743f0048f8814d06a39d7b93eda1b2fcb37f"
              className="w-full rounded-image object-cover"
              alt="Relume placeholder image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
