"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout502() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container">
        <div className="md:mb-18 mx-auto mb-12 w-full max-w-lg text-center md:w-auto lg:mb-20">
          <h1 className="text-h2 mb-5 font-bold md:mb-6">
            Ramps and smooth transitions
          </h1>
          <p className="text-medium">
            A ramp that fits seamlessly into your home and meets all local
            building codes. We specialize in building custom-designed ramps
            tailored to your specific needs or installing convenient portable
            options that can be easily moved and adjusted. Troublesome
            thresholds disappear, creating smooth transitions between levels.
            Getting in and out of your home becomes simple, safe, and accessible
            for everyone.
          </p>
          <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
            <Button title="Install" variant="secondary" href="/page-2">
              Install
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
        <Tabs defaultValue="tab-one">
          <TabsList className="mb-12 items-center gap-6 md:mb-16 md:justify-center">
            <TabsTrigger
              value="tab-one"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Custom ramps
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Portable ramps
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Threshold removal
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="tab-one"
            className="data-[state=active]:animate-tabs"
          >
            <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/4cd462dc-083b-4f1f-47a0-819a968ef001/2560?exp=1780272000&sig=633071e1ad2fd41a58d46677e9b76392dae25383dee9044c329c91b5d5f39153"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 1"
                />
              </div>
              <div>
                <p className="mb-3 font-semibold md:mb-4">Ramps</p>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  Built to code and your home
                </h2>
                <p>
                  Custom ramps are expertly designed to follow the exact slope
                  and length that your specific entrance requires. We anchor
                  them securely and solidly to ensure stability and safety.
                  Wheelchairs and walkers roll smoothly across the surface,
                  providing reliable accessibility for all users.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Install" variant="secondary" href="/page-2">
                    Install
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
          </TabsContent>
          <TabsContent
            value="tab-two"
            className="data-[state=active]:animate-tabs"
          >
            <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/cfa78d30-f67f-4478-4725-9c3e613a5d01/2560?exp=1780272000&sig=6437950045a9cab7f2ec9df4b286caee47d8ba1b259c61b95db740ad7700b70d"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 2"
                />
              </div>
              <div>
                <p className="mb-3 font-semibold md:mb-4">Ramps</p>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  Built to code and your home
                </h2>
                <p>
                  Custom ramps are expertly designed to follow the exact slope
                  and length that your specific entrance requires. We anchor
                  them securely and solidly to ensure stability and safety.
                  Wheelchairs and walkers roll smoothly across the surface,
                  providing reliable accessibility for all users.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Install" variant="secondary" href="/page-2">
                    Install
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
          </TabsContent>
          <TabsContent
            value="tab-three"
            className="data-[state=active]:animate-tabs"
          >
            <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/afad7582-e7c3-405d-234f-2606a1ecf401/2560?exp=1780272000&sig=ba36c54235fc762809ed0d93d69da7663bf1e86ff1bb9931c3f6d7dbbeab313c"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 3"
                />
              </div>
              <div>
                <p className="mb-3 font-semibold md:mb-4">Ramps</p>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  Built to code and your home
                </h2>
                <p>
                  Custom ramps are expertly designed to follow the exact slope
                  and length that your specific entrance requires. We anchor
                  them securely and solidly to ensure stability and safety.
                  Wheelchairs and walkers roll smoothly across the surface,
                  providing reliable accessibility for all users.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Install" variant="secondary" href="/page-2">
                    Install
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
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
