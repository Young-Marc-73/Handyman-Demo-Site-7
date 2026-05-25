"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout502() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="md:mb-18 mx-auto mb-12 w-full max-w-lg text-center md:w-auto lg:mb-20">
          <h1 className="text-h2 mb-5 font-bold md:mb-6">
            Licensed and bonded
          </h1>
          <p className="text-medium">
            Our team maintains current licenses and comprehensive insurance
            coverage across all of our trades and service areas. We've been
            consistently delivering quality work and building trust with our
            customers for many years throughout this region.
          </p>
        </div>
        <Tabs defaultValue="tab-one">
          <TabsList className="mb-12 items-center gap-6 md:mb-16 md:justify-center">
            <TabsTrigger
              value="tab-one"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Credentials
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Experience
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Standards
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="tab-one"
            className="data-[state=active]:animate-tabs"
          >
            <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/fb81369f-3e46-4fc4-8905-e484d716a001/2560?exp=1780272000&sig=0c35962cd8af5ab0340571540fa947c24f90ea38e0bf167a91eb78d5b4ebd859"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 1"
                />
              </div>
              <div>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  We know what we're doing here
                </h2>
                <p>
                  My team is an experienced and dedicated crew with years of
                  professional service under our belts. We have been trusted to
                  work in countless homes across the region and consistently
                  hold ourselves to the highest standards for cleanliness,
                  attention to detail, and respect for people's property. We
                  take pride in treating every home as if it were our own, and
                  we understand how important it is to maintain integrity and
                  professionalism during every job we undertake.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Learn" variant="secondary" href="/choose-us">
                    Learn
                  </Button>
                  <Button
                    title="Arrow"
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                   href="/page-2">
                    Arrow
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
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/36e79acf-a1cd-4235-5012-02ae18b6f701/2560?exp=1780272000&sig=56fe34645dd92b8dc219119b519441b01cce342a533933907d6f276ef256aa9e"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 2"
                />
              </div>
              <div>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  We know what we're doing here
                </h2>
                <p>
                  My team is an experienced and dedicated crew with years of
                  professional service under our belts. We have been trusted to
                  work in countless homes across the region and consistently
                  hold ourselves to the highest standards for cleanliness,
                  attention to detail, and respect for people's property. We
                  take pride in treating every home as if it were our own, and
                  we understand how important it is to maintain integrity and
                  professionalism during every job we undertake.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Learn" variant="secondary" href="/choose-us">
                    Learn
                  </Button>
                  <Button
                    title="Arrow"
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                   href="/page-2">
                    Arrow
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
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/4d51860a-f3d8-4866-4eef-7178c2900801/2560?exp=1780272000&sig=0ac2d0684ea1c52ec908a74e2020b8a29efe33614799a33dad77ac0f70fea65d"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 3"
                />
              </div>
              <div>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  We know what we're doing here
                </h2>
                <p>
                  My team is an experienced and dedicated crew with years of
                  professional service under our belts. We have been trusted to
                  work in countless homes across the region and consistently
                  hold ourselves to the highest standards for cleanliness,
                  attention to detail, and respect for people's property. We
                  take pride in treating every home as if it were our own, and
                  we understand how important it is to maintain integrity and
                  professionalism during every job we undertake.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Learn" variant="secondary" href="/choose-us">
                    Learn
                  </Button>
                  <Button
                    title="Arrow"
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                   href="/page-2">
                    Arrow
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
