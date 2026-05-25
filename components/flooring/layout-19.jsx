"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout19() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-3">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Expert flooring installation done right
            </h2>
            <p className="mb-5 text-medium md:mb-6">
              We install a wide variety of flooring options, including premium
              hardwood, durable laminate, elegant tile, and flexible vinyl, all
              with exceptional precision and meticulous care. Every single floor
              installation we undertake receives the individual attention and
              expert craftsmanship it truly deserves, ensuring lasting beauty
              and performance.
            </p>
            <ul className="my-4 list-disc pl-5">
              <li className="my-1 self-start pl-2">
                <p>Hardwood floors that endure</p>
              </li>
              <li className="my-1 self-start pl-2">
                <p>Laminate that handles daily wear</p>
              </li>
              <li className="my-1 self-start pl-2">
                <p>Tile work built to last</p>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button title="Learn" variant="secondary" href="/choose-us">
                Learn
              </Button>
              <Button
                title="More"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
               href="/choose-us">
                More
              </Button>
            </div>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/c67474af-b647-4936-419a-90e148797601/2560?exp=1780272000&sig=3096e72e5aef956d015f5fc810918b26ac59e9bb33bd1e5d2e55d369ea3837bb"
              className="w-full rounded-image object-cover"
              alt="Relume placeholder image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
