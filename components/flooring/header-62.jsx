"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header62() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container max-w-lg text-center">
        <h1 className="mb-5 text-h1 font-bold md:mb-6">Floors that last</h1>
        <p className="text-medium">
          Professional Installation and Repair Services for Hardwood, Laminate,
          Tile, and Additional Flooring Options Throughout the Region Discover
          comprehensive flooring solutions tailored to meet your specific needs.
          Our expert team specializes in professional installation and
          meticulous repair services for a wide range of flooring materials,
          including premium hardwood, durable laminate, elegant tile, and
          numerous additional flooring options. We proudly serve customers
          throughout the region with unmatched quality and attention to detail.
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
