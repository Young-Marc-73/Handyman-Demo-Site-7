"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout207() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-x-20">
          <div className="order-2 md:order-1">
            <img
              src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/121664a2-fcc9-43b8-fcce-01d6146d4401/2560?exp=1780272000&sig=152638cc39b7e09fc5df951bdc06a25a1447557d3e08091f93d58ccd01f40f50"
              className="w-full rounded-image object-cover"
              alt="Relume placeholder image"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Premium paints that stand the test of time
            </h2>
            <p className="mb-5 text-medium md:mb-6">
              We use only the highest quality paints built to last through years
              of wear and weathering, including eco-friendly options that don't
              compromise on durability or performance. The right material truly
              makes all the difference in how your walls look and feel years
              from now, affecting everything from color vibrancy to resistance
              against fading, moisture, and daily wear. Investing in premium
              paint ensures your project maintains its beauty and integrity for
              the long term.
            </p>
            <div className="grid grid-cols-1 gap-4 py-2">
              <div className="flex self-start">
                <div className="mr-4 flex-none self-start">
                  <img
                    className="size-6 text-scheme-text"
                    src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/select.svg"
                  />
                </div>
                <p>Premium paint selection</p>
              </div>
              <div className="flex self-start">
                <div className="mr-4 flex-none self-start">
                  <img
                    className="size-6 text-scheme-text"
                    src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/source_environment.svg"
                  />
                </div>
                <p>Environmentally conscious choices</p>
              </div>
              <div className="flex self-start">
                <div className="mr-4 flex-none self-start">
                  <img
                    className="size-6 text-scheme-text"
                    src="https://cdn.jsdelivr.net/npm/@material-symbols/svg-500@latest/rounded/colors.svg"
                  />
                </div>
                <p>Long-lasting color and finish</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button title="Browse" variant="secondary" href="/page-2">
                Browse
              </Button>
              <Button
                title="Learn"
                variant="link"
                size="link"
                iconRight={<ChevronRight className="text-scheme-text" />}
               href="/choose-us">
                Learn
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
