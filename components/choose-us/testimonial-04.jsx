"use client";

import React from "react";
import { StarFull } from "relume-icons";

export function Testimonial4() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mx-auto w-full max-w-lg text-center">
          <div className="mb-6 flex items-center justify-center gap-1 md:mb-8">
            <StarFull className="size-6 text-scheme-text" />
            <StarFull className="size-6 text-scheme-text" />
            <StarFull className="size-6 text-scheme-text" />
            <StarFull className="size-6 text-scheme-text" />
            <StarFull className="size-6 text-scheme-text" />
          </div>
          <h5 className="text-h5 font-bold">
            "They showed up exactly when they said they would, finished the job
            better than I expected, and charged exactly what they quoted. That's
            rare these days."
          </h5>
          <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 text-center md:mt-8 md:w-auto md:flex-row md:gap-5 md:text-left">
            <div className="size-14 min-h-14 min-w-14 overflow-hidden rounded-full">
              <img
                src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/bce552ea-2a2e-4995-5a1d-778b243f0e01/2560?exp=1780272000&sig=c0fc2b192bd5cbf7085931e2ae2a25745e8ad41d469dbbe9175e31725fa27b7d"
                alt="Testimonial avatar 1"
                className="size-full object-cover"
              />
            </div>
            <div className="mb-4 md:mb-0">
              <p>Michael Torres</p>
              <p>Homeowner, San Diego</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
