"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout304() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="max-w-lg">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              How we bring your carpentry vision to life
            </h2>
            <p className="text-medium">
              Our approach is straightforward and transparent in every way. We
              begin by listening carefully to our clients, understanding their
              unique needs and long-term vision. From there, we develop a
              comprehensive plan that addresses their goals and challenges. We
              then build solutions with precision and attention to detail,
              ensuring quality at every stage. Finally, we deliver work that not
              only meets expectations but stands the test of time, creating
              lasting value for those we serve.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:grid-cols-4">
          <div className="flex gap-6">
            <div>
              <img
                className="size-12 text-scheme-text"
                src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/mediation.svg"
              />
            </div>
            <div>
              <h3 className="mb-3 text-h5 font-bold md:mb-4">
                Initial consultation
              </h3>
              <p>
                We meet with you to understand your needs and discuss what's
                possible. This is where ideas take shape and expectations align.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div>
              <img
                className="size-12 text-scheme-text"
                src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/work.svg"
              />
            </div>
            <div>
              <h3 className="mb-3 text-h5 font-bold md:mb-4">
                Detailed planning
              </h3>
              <p>
                Our team creates a comprehensive plan with measurements,
                materials, and timeline. You'll receive a clear estimate before
                any work begins.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div>
              <img
                className="size-12 text-scheme-text"
                src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/work.svg"
              />
            </div>
            <div>
              <h3 className="mb-3 text-h5 font-bold md:mb-4">
                Skilled execution
              </h3>
              <p>
                Our craftsmen work with precision and attention to detail. Every
                cut, every joint, every finish reflects our commitment to
                quality.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div>
              <img
                className="size-12 text-scheme-text"
                src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/preview.svg"
              />
            </div>
            <div>
              <h3 className="mb-3 text-h5 font-bold md:mb-4">
                Final walkthrough
              </h3>
              <p>
                We review the completed work together and ensure everything
                meets your expectations. Your satisfaction is the only
                acceptable outcome.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-4 md:mt-18 lg:mt-20">
          <Button title="Explore" variant="secondary" href="/choose-us">
            Explore
          </Button>
          <Button
            title="Details"
            variant="link"
            size="link"
            iconRight={<ChevronRight className="text-scheme-text" />}
           href="/page-2">
            Details
          </Button>
        </div>
      </div>
    </section>
  );
}
