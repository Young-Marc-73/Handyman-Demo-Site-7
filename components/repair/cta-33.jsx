"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Cta33() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mb-8 md:mb-10 lg:mb-12">
          <div className="mx-auto w-full max-w-lg text-center">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Get repairs done right
            </h2>
            <p className="text-medium">
              Request a free estimate today and we'll provide you with a
              detailed breakdown showing exactly what the work costs and how we
              arrived at that price.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
              <Button title="Request" href="/page-2">Request</Button>
              <Button title="Learn" variant="secondary" href="/choose-us">
                Learn
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 py-2" />
      </div>
    </section>
  );
}
