"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Faq7() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container w-full max-w-lg">
        <div className="mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="mb-5 text-h2 font-bold md:mb-6">Questions</h2>
          <p className="text-medium">
            Find answers about our safety and mobility installation services.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:gap-y-12">
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              What areas need grab bars?
            </p>
            <p>
              Bathrooms are the priority. Hallways and entryways matter too. We
              assess your home and recommend what makes sense for your
              situation.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              How long does installation take?
            </p>
            <p>
              Most jobs finish in a day or two. We work clean and fast. You'll
              have your fixtures ready to use by the time we leave.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              Do you handle stair lifts?
            </p>
            <p>
              Yes. We install straight and curved stair lifts. Our team handles
              everything from measurement to testing. You get a safe, reliable
              lift that works.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              What about ramps and thresholds?
            </p>
            <p>
              We build ramps to code and remove barriers at doorways.
              Accessibility means nothing if you can't get through the entrance.
              We fix that.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              Are your installers trained?
            </p>
            <p>
              Every installer is certified and experienced. We don't cut corners
              on safety. Your home gets the same attention we'd give our own
              families.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-h4 font-bold md:mb-4">
            Still have questions?
          </h4>
          <p className="text-medium">
            Reach out and we'll answer what you need.
          </p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact" variant="secondary" href="/page-2">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
