"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header62() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container max-w-lg text-center">
        <h1 className="mb-5 text-h1 font-bold md:mb-6">Move with confidence</h1>
        <p className="text-medium">
          We install a comprehensive range of safety and mobility fixtures
          designed to make your home more accessible, comfortable, and secure
          for you and your family. Our expert installations ensure that every
          fixture is properly positioned and securely fitted to meet your
          specific needs.
        </p>
        <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
          <Button title="Install" href="/page-2">Install</Button>
          <Button title="Learn" variant="secondary" href="/choose-us">
            Learn
          </Button>
        </div>
      </div>
    </section>
  );
}
