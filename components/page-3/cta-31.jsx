"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Cta31() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container flex flex-col items-center">
        <div className="mb-12 text-center md:mb-18 lg:mb-20">
          <div className="mx-auto w-full max-w-lg">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Get your free quote today
            </h2>
            <p className="text-medium">
              We are very prompt and will contact you right away. If its an
              emergency its best to call us so we can get it as soon as possible
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
              <Button title="Request" href="/page-2">Request</Button>
              <Button title="Call" variant="secondary" href="tel:+15555550123">
                Call
              </Button>
            </div>
          </div>
        </div>
        <div className="w-full">
          <img
            src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/ec64db94-53e0-49ec-db3e-48817fa48d01/2560?exp=1780272000&sig=c055de74a7917543905473fa25ed62b774677f35331406d70580670b027ce73c"
            className="size-full rounded-image object-cover"
            alt="Relume placeholder image"
          />
        </div>
      </div>
    </section>
  );
}
