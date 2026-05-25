"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header62() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container max-w-lg text-center">
        <h1 className="mb-5 text-h1 font-bold md:mb-6">
          Professional painting services
        </h1>
        <p className="text-medium">
          Interior and exterior work done right. We specialize in both
          residential and commercial projects, handled with care and attention
          to detail throughout the San Diego area. Whether you're looking to
          renovate your home or upgrade your business space, our experienced
          team delivers quality craftsmanship on every job.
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
