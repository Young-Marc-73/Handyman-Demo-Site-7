"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout502() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-3">
      <div className="container">
        <div className="md:mb-18 mx-auto mb-12 w-full max-w-lg text-center md:w-auto lg:mb-20">
          <h1 className="text-h2 mb-5 font-bold md:mb-6">
            Appliances and fixtures
          </h1>
          <p className="text-medium">
            We install whatever appliances you purchase and repair anything that
            breaks down. Whether it's dishwashers, ranges, water heaters, or
            other major appliances, we ensure everything gets set up correctly
            and thoroughly checked not once, but twice to guarantee your
            complete satisfaction and peace of mind.
          </p>
          <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
            <Button title="View" variant="secondary" href="/page-2">
              View
            </Button>
            <Button
              title="→"
              variant="link"
              size="link"
              iconRight={<ChevronRight className="text-scheme-text" />}
             href="/page-2">
              →
            </Button>
          </div>
        </div>
        <Tabs defaultValue="tab-one">
          <TabsList className="mb-12 items-center gap-6 md:mb-16 md:justify-center">
            <TabsTrigger
              value="tab-one"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Installation
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Repairs
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Safety
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="tab-one"
            className="data-[state=active]:animate-tabs"
          >
            <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/e15fd1cc-59dd-4152-8dd3-fa15ffd60201/2560?exp=1780272000&sig=8b7dd35a8dbca8ad7657a3c8f0e94d15db2acc19fb3f0f0ed6bafbf73e8a0ba3"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 1"
                />
              </div>
              <div>
                <p className="mb-3 font-semibold md:mb-4">Installation</p>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  New appliances set up proper
                </h2>
                <p>
                  Dishwashers, ranges, and water heaters are among the most
                  important appliances in any home, and we take great care to
                  ensure they get connected properly. We carefully follow the
                  manufacturer's manual for each specific model and thoroughly
                  test all functions and connections before we leave your home
                  to guarantee everything is working safely and efficiently.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Install" variant="secondary" href="/page-2">
                    Install
                  </Button>
                  <Button
                    title="→"
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                   href="/page-2">
                    →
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
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/dccb3b63-85a0-4d7e-9670-54848b4fa401/2560?exp=1780272000&sig=94e4c6673ed7e81c044ac3d08060af3ed280f8113f18e02a130244987f07eef5"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 2"
                />
              </div>
              <div>
                <p className="mb-3 font-semibold md:mb-4">Installation</p>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  New appliances set up proper
                </h2>
                <p>
                  Dishwashers, ranges, and water heaters are among the most
                  important appliances in any home, and we take great care to
                  ensure they get connected properly. We carefully follow the
                  manufacturer's manual for each specific model and thoroughly
                  test all functions and connections before we leave your home
                  to guarantee everything is working safely and efficiently.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Install" variant="secondary" href="/page-2">
                    Install
                  </Button>
                  <Button
                    title="→"
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                   href="/page-2">
                    →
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
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/617b57af-2e0a-4392-465e-bd42b3fa9901/2560?exp=1780272000&sig=69ae968a5d3bfde67a839279f955bd86dde2d4d25de3a913d0170d843acca866"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 3"
                />
              </div>
              <div>
                <p className="mb-3 font-semibold md:mb-4">Installation</p>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  New appliances set up proper
                </h2>
                <p>
                  Dishwashers, ranges, and water heaters are among the most
                  important appliances in any home, and we take great care to
                  ensure they get connected properly. We carefully follow the
                  manufacturer's manual for each specific model and thoroughly
                  test all functions and connections before we leave your home
                  to guarantee everything is working safely and efficiently.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Install" variant="secondary" href="/page-2">
                    Install
                  </Button>
                  <Button
                    title="→"
                    variant="link"
                    size="link"
                    iconRight={<ChevronRight className="text-scheme-text" />}
                   href="/page-2">
                    →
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
