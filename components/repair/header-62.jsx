"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header62() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container max-w-lg text-center">
        <h1 className="mb-5 text-h1 font-bold md:mb-6">We fix it right</h1>
        <p className="text-medium">
          Honest work that lasts for years to come. We carefully handle whatever
          breaks down and take the time to make it whole again, restoring it to
          its original strength and quality.
        </p>
        <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
          <Button title="Start" href="/page-2">Start</Button>
          <Button title="Learn" variant="secondary" href="/choose-us">
            Learn
          </Button>
        </div>
      </div>
    </section>
  );
}
