"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout13() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-flow-row md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Restore your floors to their former glory
            </h2>
            <p className="mb-5 text-medium md:mb-6">
              Damaged hardwood floors, cracked tile surfaces, and worn laminate
              flooring don't have to mean costly replacement. We repair what's
              broken and extend the life of your valuable investment with our
              skilled craftsmanship and attention to detail. Whether you're
              dealing with minor cosmetic issues or more significant structural
              damage, our experienced team has the expertise to restore your
              floors to their former beauty and functionality.
            </p>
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
              src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/064bb7be-af8f-4787-f3a0-b94fd1fe3f01/2560?exp=1780272000&sig=787e05da477cb8fecd20c3de9990b2b9b770f30ec3355ba42ef2adc1025f885d"
              className="w-full rounded-image object-cover"
              alt="Relume placeholder image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
