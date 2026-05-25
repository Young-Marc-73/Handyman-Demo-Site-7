"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout19() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-3">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Surface preparation sets the foundation for lasting results
            </h2>
            <p className="mb-5 text-medium md:mb-6">
              We carefully patch all holes, sand rough spots smooth, and apply
              primer to surfaces before any painting begins. Furniture and
              floors are fully protected with coverings so you only see the
              pristine finished work, not the preparation process.
            </p>
            <ul className="my-4 list-disc pl-5">
              <li className="my-1 self-start pl-2">
                <p>Patching and sanding</p>
              </li>
              <li className="my-1 self-start pl-2">
                <p>Priming for better adhesion</p>
              </li>
              <li className="my-1 self-start pl-2">
                <p>Protecting your belongings</p>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button title="View" variant="secondary" href="/page-2">
                View
              </Button>
              <Button
                title="Learn"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
               href="/choose-us">
                Learn
              </Button>
            </div>
          </div>
          <div>
            <img
              src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/035520d7-81b0-487f-f47c-4bf6a33e1301/2560?exp=1780272000&sig=d716ef1b578cebc0a3d1a019b5ca57dfd47fbbf163d2bebaf5351b6f6925bcd6"
              className="w-full rounded-image object-cover"
              alt="Relume placeholder image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
