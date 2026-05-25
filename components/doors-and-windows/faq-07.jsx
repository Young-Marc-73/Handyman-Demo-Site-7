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
            Find answers to common questions about our door and window services.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:gap-y-12">
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              What's your process?
            </p>
            <p>
              We start with a thorough inspection of your doors and windows to
              understand what needs attention. Then we discuss options, provide
              a clear estimate, and schedule the work at your convenience. Our
              team handles everything from start to finish with minimal
              disruption to your home.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              How long does it take?
            </p>
            <p>
              Most repairs take a few hours, while replacements typically take a
              day or two depending on the scope. We'll give you a realistic
              timeline before we start so you know what to expect.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              What brands do you work with?
            </p>
            <p>
              We work with quality manufacturers and can install or repair most
              major brands. Whether you prefer a specific brand or need our
              recommendation, we'll find the right solution for your needs.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              Do you offer warranties?
            </p>
            <p>
              Yes, we stand behind our work with solid warranties on both labor
              and materials. We'll explain all coverage details before you
              commit so there are no surprises down the road.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              Are new doors secure?
            </p>
            <p>
              Modern doors and windows come with advanced locking mechanisms and
              reinforced frames. We ensure proper installation so your home
              stays secure and protected from the elements.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-h4 font-bold md:mb-4">Need more help?</h4>
          <p className="text-medium">
            Reach out and we'll answer any remaining questions.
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
