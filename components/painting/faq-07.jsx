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
            Find answers about our painting services and what to expect.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:gap-y-12">
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              How do you choose colors?
            </p>
            <p>
              We listen to what you want and show samples in your actual light.
              Color choice matters and we take time to get it right before we
              paint.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              What's the typical timeline?
            </p>
            <p>
              Most interior projects take three to five days depending on size
              and prep work needed. We'll give you a clear schedule before we
              start.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              Do you offer any warranty?
            </p>
            <p>
              Yes. We stand behind our work with a one-year warranty on paint
              quality and application. If something doesn't hold up, we'll fix
              it.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              How thorough is cleanup?
            </p>
            <p>
              We clean as we go and leave your space ready to use. Drop cloths
              come up, trim gets wiped, and we haul away our materials.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              Can you handle commercial work?
            </p>
            <p>
              We do residential and commercial projects in San Diego. Whether
              it's an office or a home, we bring the same attention to detail.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-h4 font-bold md:mb-4">Need more help?</h4>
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
