"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header62() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container max-w-lg text-center">
        <h1 className="mb-5 text-h1 font-bold md:mb-6">Doors and windows</h1>
        <p className="text-medium">
          We specialize in the comprehensive repair, replacement, and
          professional installation of doors and windows, delivering exceptional
          results with meticulous skill and genuine care in every project we
          undertake.
        </p>
        <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
          <Button title="Contact" href="/page-2">Contact</Button>
          <Button title="Learn" variant="secondary" href="/choose-us">
            Learn
          </Button>
        </div>
      </div>
    </section>
  );
}
