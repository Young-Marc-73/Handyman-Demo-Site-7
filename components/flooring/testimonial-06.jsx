"use client";

import React from "react";
import { StarFull } from "relume-icons";

export function Testimonial6() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mb-12 w-full md:mb-18 lg:mb-20">
          <h1 className="mb-5 text-h2 font-bold md:mb-6">What clients say</h1>
          <p className="text-medium">Real feedback from San Diego homeowners</p>
        </div>
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-3 md:gap-x-8 lg:gap-x-12 lg:gap-y-16">
          <div className="flex h-full max-w-lg flex-col items-start justify-start text-left">
            <div className="mb-6 flex gap-1 md:mb-8">
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
            </div>
            <h5 className="text-h6 font-bold">
              "They showed up on time, worked clean, and my hardwood floors look
              better than when the house was built."
            </h5>
            <div className="mt-6 flex w-full flex-col md:mt-8 md:w-auto">
              <div className="mb-4 size-14 min-h-14 min-w-14 overflow-hidden rounded-full">
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/d5c6e342-9575-4bd4-bcd7-2094134e1801/2560?exp=1780272000&sig=365ea545572569b42977d598c8c5b381088dc4c7da508645a8c8aeb237730ad5"
                  alt="Testimonial avatar 1"
                  className="size-full object-cover"
                />
              </div>
              <div className="mb-3 md:mb-4">
                <p className="font-semibold">Michael Torres</p>
                <p>Homeowner, San Diego</p>
              </div>
              <div className="hidden w-px self-stretch bg-scheme-border md:block" />
              <div className="inline-block">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg"
                  alt="Webflow logo 1"
                  className="max-h-12"
                />
              </div>
            </div>
          </div>
          <div className="flex h-full max-w-lg flex-col items-start justify-start text-left">
            <div className="mb-6 flex gap-1 md:mb-8">
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
            </div>
            <h5 className="text-h6 font-bold">
              "The tile repair saved us thousands. They matched the old work
              perfectly and we couldn't tell where the damage was."
            </h5>
            <div className="mt-6 flex w-full flex-col md:mt-8 md:w-auto">
              <div className="mb-4 size-14 min-h-14 min-w-14 overflow-hidden rounded-full">
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/2eb53685-2222-4057-ea4d-d59daa668501/2560?exp=1780272000&sig=a3ebc9ff80d9fbb27f3f9094e5b5454918e90126a4d9dc0137729545a50cc79d"
                  alt="Testimonial avatar 1"
                  className="size-full object-cover"
                />
              </div>
              <div className="mb-3 md:mb-4">
                <p className="font-semibold">Sarah Chen</p>
                <p>Homeowner, San Diego</p>
              </div>
              <div className="hidden w-px self-stretch bg-scheme-border md:block" />
              <div className="inline-block">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg"
                  alt="Webflow logo 1"
                  className="max-h-12"
                />
              </div>
            </div>
          </div>
          <div className="flex h-full max-w-lg flex-col items-start justify-start text-left">
            <div className="mb-6 flex gap-1 md:mb-8">
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
              <StarFull className="size-6 text-scheme-text" />
            </div>
            <h5 className="text-h6 font-bold">
              "Professional crew, fair pricing, and they explained everything as
              they worked. This is how it should be done."
            </h5>
            <div className="mt-6 flex w-full flex-col md:mt-8 md:w-auto">
              <div className="mb-4 size-14 min-h-14 min-w-14 overflow-hidden rounded-full">
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/f9e3e84a-7fc4-4571-314e-e4bf89c99101/2560?exp=1780272000&sig=c9c0f8ab11802ff0027ed16f71f36e88f22a58ab1257b7e7b6788403374b224f"
                  alt="Testimonial avatar 1"
                  className="size-full object-cover"
                />
              </div>
              <div className="mb-3 md:mb-4">
                <p className="font-semibold">James Murphy</p>
                <p>Homeowner, San Diego</p>
              </div>
              <div className="hidden w-px self-stretch bg-scheme-border md:block" />
              <div className="inline-block">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg"
                  alt="Webflow logo 1"
                  className="max-h-12"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
