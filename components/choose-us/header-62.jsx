"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header62() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container max-w-lg text-center">
        <h1 className="mb-5 text-h1 font-bold md:mb-6">Why Choose Us?</h1>
        <p className="text-medium">
          When you hire me, you’re not just hiring someone to fix a problem —
          you’re hiring someone who gets to know your home and takes pride in
          helping you protect it. I learn the ins and outs of your home. Over
          time, I become familiar with your property’s layout, plumbing,
          electrical systems, and the little quirks every house has. That means
          you spend less time explaining problems and get faster, more accurate
          repairs done right the first time. I save you time, stress, and money.
          Instead of calling a separate plumber, carpenter, painter, or repair
          company for every small project, I can handle a wide range of repairs
          and improvements in one visit. That keeps your costs down and makes
          home maintenance simple. I can manage larger projects too. When a job
          requires licensed specialists, I can coordinate and oversee the work
          to help make sure everything is completed properly and professionally.
          You don’t have to juggle multiple contractors on your own. You know
          who’s coming into your home. Trust matters. With me, you avoid the
          uncertainty of hiring random workers or unverified contractors. I
          build long-term relationships with homeowners by being dependable,
          respectful, and committed to quality workmanship you can feel
          confident about. My goal is simple: To become the reliable person you
          can call whenever something in your home needs attention.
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
