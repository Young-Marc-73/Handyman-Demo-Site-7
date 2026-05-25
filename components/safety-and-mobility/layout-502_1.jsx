"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout502_1() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="md:mb-18 mx-auto mb-12 w-full max-w-lg text-center md:w-auto lg:mb-20">
          <h1 className="text-h2 mb-5 font-bold md:mb-6">
            Grab bars for every space
          </h1>
          <p className="text-medium">
            We install safety bars in the specific locations where you need them
            most. Bathrooms, hallways, and entryways are our specialty. Each bar
            is anchored with precision and positioned strategically to provide
            real, reliable support when you need it.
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
              Bathroom
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Hallways
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Entryways
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="tab-one"
            className="data-[state=active]:animate-tabs"
          >
            <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/e5c02039-9ed7-4fea-b421-871e4260d201/2560?exp=1780272000&sig=6691652c010960c18adc9259c0c3a964f93e1ee105bca52c81bcc5d0335a8140"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 1"
                />
              </div>
              <div>
                <p className="mb-3 font-semibold md:mb-4">Bathroom</p>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  Grab bars where you shower and bathe
                </h2>
                <p>
                  Wet tile presents a serious safety hazard in bathrooms,
                  particularly for elderly individuals and those with mobility
                  challenges. We install sturdy grab bars at multiple locations
                  throughout the bathroom, including the tub, shower enclosure,
                  and near the toilet. Each bar is professionally mounted using
                  heavy-duty fasteners anchored securely into the wall studs to
                  ensure maximum stability. Everything is carefully positioned
                  and tested for optimal balance and support, providing users
                  with reliable handholds when moving around wet surfaces.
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
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/e7ae854c-e9f7-4a3b-555e-350ac4b63101/2560?exp=1780272000&sig=264afae0d031782a44ef0b3a8336308dc459cf2baeadb268a64e2af4fa926e67"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 2"
                />
              </div>
              <div>
                <p className="mb-3 font-semibold md:mb-4">Bathroom</p>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  Grab bars where you shower and bathe
                </h2>
                <p>
                  Wet tile presents a serious safety hazard in bathrooms,
                  particularly for elderly individuals and those with mobility
                  challenges. We install sturdy grab bars at multiple locations
                  throughout the bathroom, including the tub, shower enclosure,
                  and near the toilet. Each bar is professionally mounted using
                  heavy-duty fasteners anchored securely into the wall studs to
                  ensure maximum stability. Everything is carefully positioned
                  and tested for optimal balance and support, providing users
                  with reliable handholds when moving around wet surfaces.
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
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/01f8ed0d-44c6-473f-1522-cac3587b6601/2560?exp=1780272000&sig=21aec2bc4b2284e60da2f975906c47403fc20ee5ddba7344d21bd52c3a269d43"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 3"
                />
              </div>
              <div>
                <p className="mb-3 font-semibold md:mb-4">Bathroom</p>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  Grab bars where you shower and bathe
                </h2>
                <p>
                  Wet tile presents a serious safety hazard in bathrooms,
                  particularly for elderly individuals and those with mobility
                  challenges. We install sturdy grab bars at multiple locations
                  throughout the bathroom, including the tub, shower enclosure,
                  and near the toilet. Each bar is professionally mounted using
                  heavy-duty fasteners anchored securely into the wall studs to
                  ensure maximum stability. Everything is carefully positioned
                  and tested for optimal balance and support, providing users
                  with reliable handholds when moving around wet surfaces.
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
