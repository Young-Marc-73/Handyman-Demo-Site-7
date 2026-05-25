"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header62() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container max-w-lg text-center">
        <h1 className="mb-5 text-h1 font-bold md:mb-6">
          Expert carpentry work
        </h1>
        <p className="text-medium">
          Don't wait any longer to achieve the home of your dreams. Let Mr.
          Handyman help you transform your home with our comprehensive expert
          carpentry services. From the initial consultation to the final project
          completion, we'll work closely with you every step of the way,
          ensuring your vision becomes reality and your satisfaction is
          guaranteed.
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
