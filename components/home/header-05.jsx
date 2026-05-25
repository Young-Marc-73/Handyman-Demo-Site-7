"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header5() {
  return (
    <section className="relative px-[5%] scheme-1">
      <div className="relative z-10 container">
        <div className="flex max-h-[60rem] min-h-svh items-center py-16 md:py-24 lg:py-28">
          <div className="max-w-md">
            <h1 className="mb-5 text-h1 font-bold text-white md:mb-6">
              Home Repair & Handyman Services in your area
            </h1>
            <p className="text-medium text-white">
              Providing safe, professional, and reliable handyman services to
              residents throughout your area. Our team is more than happy to
              tackle your entire "to-do" list for you. Our Handyman Services
              fixes what matters in your home so don't hesitate to give us a
              call!
            </p>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button title="Call" variant="alternate" href="tel:+15555550123">
                Call
              </Button>
              <Button title="Quote" variant="secondary-alt" href="/page-2">
                Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/4e560adf-1a68-4643-dfb1-edb0fb9e3101/2560?exp=1780272000&sig=427910f59ce432eb66de85a23b9c8eecc07575fc02ab63346eda83d9a6b7d600"
          className="size-full object-cover"
          alt="Relume placeholder background image"
        />
        <div className="absolute inset-0 bg-neutral-darkest/50" />
      </div>
    </section>
  );
}
