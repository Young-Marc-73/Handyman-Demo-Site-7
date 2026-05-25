"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout237() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="flex flex-col items-center">
          <div className="mb-12 w-full max-w-lg text-center md:mb-18 lg:mb-20">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              We handle every type of door and window work
            </h2>
            <p className="text-medium">
              From simple repairs to complete installations, we've got the
              skills and experience to do it right. Your doors and windows will
              work smoothly and look sharp.
            </p>
          </div>
          <div className="grid grid-cols-1 items-start justify-center gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/lock.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Repair services we provide
              </h3>
              <p>
                We specialize in fixing broken locks, damaged window frames, and
                misaligned tracks with exceptional precision and attention to
                detail. Our skilled technicians are equipped to handle a wide
                variety of repair needs, ensuring that your windows and doors
                function smoothly and securely once again.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/window.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Replacement and installation
              </h3>
              <p>
                We specialize in the professional installation of a wide variety
                of door and window products, including entry doors, sliding
                doors, storm doors, and high-quality windows that are
                custom-fitted to match your home's exact specifications and
                dimensions perfectly.
              </p>
            </div>
            <div className="flex w-full flex-col items-center text-center">
              <div className="mb-5 md:mb-6">
                <img
                  className="size-12 text-scheme-text"
                  src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/home.svg"
                />
              </div>
              <h3 className="mb-5 text-h4 font-bold md:mb-6">
                Interior and exterior work
              </h3>
              <p>
                We handle both the interior and exterior sides of your home with
                equal skill, expertise, and meticulous attention to detail.
              </p>
            </div>
          </div>
          <div className="mt-12 flex items-center gap-4 md:mt-18 lg:mt-20">
            <Button variant="secondary" href="/page-2">Contact</Button>
            <Button
              iconRight={<ChevronRight className="text-scheme-text" />}
              variant="link"
              size="link"
             href="/choose-us">
              Learn
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
