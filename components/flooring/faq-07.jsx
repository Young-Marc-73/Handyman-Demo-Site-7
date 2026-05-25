"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Faq7() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container w-full max-w-lg">
        <div className="mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="mb-5 text-h2 font-bold md:mb-6">FAQs</h2>
          <p className="text-medium">
            Find answers to common questions about our flooring services and
            materials.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:gap-y-12">
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              How long does installation take?
            </p>
            <p>
              Most residential flooring jobs take between three to seven days
              depending on the material and room size. We work efficiently
              without cutting corners on quality. Our crew will discuss the
              timeline before we begin.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              What materials do you install?
            </p>
            <p>
              We handle hardwood, laminate, tile, vinyl, and engineered wood
              floors. Each material has its own strengths and we'll help you
              choose what works best for your space and budget. San Diego's
              climate suits most options well.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              Do you repair existing floors?
            </p>
            <p>
              Yes, we repair damaged hardwood, replace cracked tiles, and fix
              squeaky laminate. Sometimes repair makes more sense than
              replacement. We'll assess the damage and give you honest options.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              How much does flooring cost?
            </p>
            <p>
              Costs vary by material and square footage. Hardwood runs higher
              than laminate, and tile depends on the grade you choose. We
              provide detailed estimates so you know exactly what to expect
              before work starts.
            </p>
          </div>
          <div>
            <p className="mb-3 text-medium font-bold md:mb-4">
              What about floor maintenance?
            </p>
            <p>
              Different materials need different care. Hardwood requires regular
              sweeping and occasional refinishing. Tile needs grout maintenance.
              We'll give you specific instructions for whatever you choose to
              keep your floors looking good.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-h4 font-bold md:mb-4">
            Still have questions?
          </h4>
          <p className="text-medium">
            Contact us and we'll answer anything else.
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
