"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Cta31() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container flex flex-col items-center">
        <div className="mb-12 text-center md:mb-18 lg:mb-20">
          <div className="mx-auto w-full max-w-lg">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Get your free quote today
            </h2>
            <p className="text-medium">
              Its never too soon to call us. If you have a project that your not
              going to get to for a little while. Give us a call and we'll stop
              by and you will have an idea of what its going to take. We give
              free estimates all the time.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
              <Button title="Request" href="/page-2">Request</Button>
              <Button title="Call" variant="secondary" href="tel:+15555550123">
                Call
              </Button>
            </div>
          </div>
        </div>
        <div className="w-full">
          <img
            src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/6b2a24d6-4fca-494e-9872-a91bedd6d801/2560?exp=1780272000&sig=fab759117ddf7b795517fc402075d755223cb669e72aefbfe7cb1ba5ee24c926"
            className="size-full rounded-image object-cover"
            alt="Relume placeholder image"
          />
        </div>
      </div>
    </section>
  );
}
