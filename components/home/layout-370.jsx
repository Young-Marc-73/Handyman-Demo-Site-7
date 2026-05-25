"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout370() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto max-w-lg text-center">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Bigger projects we tackle
            </h2>
            <p className="text-medium">
              When the work demands exceptional skill and extensive experience,
              we consistently deliver outstanding results that exceed
              expectations.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:gap-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card className="flex flex-col">
              <div className="flex items-center justify-center">
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/3c56dd08-1974-4576-c46d-ce57287fa701/2560?exp=1780272000&sig=2b31d45764eaef0ddaa2b665896d62bbe58b4c7a64bea27041e05df9bf1b65f9"
                  alt="Relume placeholder image 1"
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6">
                <div>
                  <p className="mb-2 text-small font-semibold">Outside</p>
                  <h3 className="mb-2 text-h5 font-bold">
                    Exterior maintenance
                  </h3>
                  <p>
                    Comprehensive Siding, Gutters, Trim, and Weatherproofing
                    Services for San Diego Homes and Properties
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-4 md:mt-6">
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
            </Card>
            <Card className="flex flex-col">
              <div className="flex items-center justify-center">
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/3c56dd08-1974-4576-c46d-ce57287fa701/2560?exp=1780272000&sig=2b31d45764eaef0ddaa2b665896d62bbe58b4c7a64bea27041e05df9bf1b65f9"
                  alt="Relume placeholder image 2"
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6">
                <div>
                  <p className="mb-2 text-small font-semibold">Outside</p>
                  <h3 className="mb-2 text-h5 font-bold">
                    Exterior maintenance
                  </h3>
                  <p>
                    Comprehensive Siding, Gutters, Trim, and Weatherproofing
                    Services for San Diego Homes and Properties
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-4 md:mt-6">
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
            </Card>
            <Card className="grid grid-cols-1 sm:col-span-2 sm:row-span-1 sm:grid-cols-2">
              <div className="flex items-center justify-center">
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/10a913ab-f345-45d5-22cf-390d527e5301/2560?exp=1780272000&sig=c7699cb024679053514245d6033659596b12aeacbd47656f7f1ec3f70193cd48"
                  alt="Relume placeholder image 3"
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-6">
                <div>
                  <p className="mb-2 text-small font-semibold">Custom</p>
                  <h3 className="mb-2 text-h5 font-bold">
                    Repair, replace, or build from scratch
                  </h3>
                  <p>
                    We handle complete, end-to-end projects that are carefully
                    tailored to meet the specific needs and unique requirements
                    of your home, ensuring that every detail is addressed with
                    precision and care.
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 md:mt-6">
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
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
