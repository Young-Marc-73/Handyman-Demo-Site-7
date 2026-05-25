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
            We answer what you need to know about how we work and what we fix.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:gap-y-12">
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              How fast can you come?
            </p>
            <p>
              We schedule most repairs within two days. Emergency calls get
              handled sooner. Call us and we'll tell you when we can be there.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              Do you guarantee your work?
            </p>
            <p>
              Yes. We stand behind what we fix. If something fails because of
              our work, we come back and make it right at no cost.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              What areas do you serve?
            </p>
            <p>
              We work throughout the local area and surrounding towns. Call to
              confirm we reach your address. Most places within thirty minutes
              of town are covered.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              Do you charge for estimates?
            </p>
            <p>
              No charge for the estimate. We come out, look at what's broken,
              and tell you what it costs. You decide if you want us to do the
              work.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              What if I need emergency service?
            </p>
            <p>
              We take emergency calls. Burst pipes and electrical problems don't
              wait for business hours. Call and we'll get someone out fast.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-h4 font-bold md:mb-4">Need more answers?</h4>
          <p className="text-medium">
            Reach out and we'll talk through what you need.
          </p>
          <div className="mt-6 md:mt-8">
            <Button title="Call" variant="secondary" href="tel:+15555550123">
              Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
