"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout501_1() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mx-auto mb-12 w-full max-w-lg text-center md:mb-18 md:w-auto lg:mb-20">
          <h1 className="mb-5 text-h2 font-bold md:mb-6">Doors and windows</h1>
          <p className="text-medium">
            Locks that work reliably, hinges that hold strong and steady, and
            seals that keep the harsh weather out year-round. We take pride in
            making sure every single opening closes tight and secure, while
            still opening easy and smooth whenever you need it to.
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
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Locks
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Seals
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Hardware
            </TabsTrigger>
          </TabsList>
          <div>
            <TabsContent
              value="tab-one"
              className="data-[state=active]:animate-tabs"
            >
              <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
                <div>
                  <p className="mb-3 font-semibold md:mb-4">Locks</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Deadbolts and latches that work
                  </h2>
                  <p>
                    Broken locks get replaced or repaired by our experienced
                    technicians who understand the importance of reliable
                    security. We install only the highest quality hardware
                    available that is built to last for years and keeps your
                    home secure against unwanted intrusions. Whether your lock
                    needs a simple repair or a complete replacement, we have the
                    expertise and materials to get the job done right.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                    <Button title="Fix" variant="secondary" href="/page-2">
                      Fix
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
                <div>
                  <img
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/4bf4b41b-21e0-4519-6f76-f209f806d001/2560?exp=1780272000&sig=20a1eceeb3510d8f45fe6579720ce058fc24d56cf4014d616d8ca61d4d6ef063"
                    className="w-full rounded-image object-cover"
                    alt="Relume placeholder image 1"
                  />
                </div>
              </div>
            </TabsContent>
            <TabsContent
              value="tab-two"
              className="data-[state=active]:animate-tabs"
            >
              <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
                <div>
                  <p className="mb-3 font-semibold md:mb-4">Seals</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Weatherstripping and caulk
                  </h2>
                  <p>
                    Air leaks and water damage stop here. We seal gaps and
                    cracks so drafts don't steal your heat.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                    <Button title="Fix" variant="secondary" href="/page-2">
                      Fix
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
                <div>
                  <img
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/e8ae5397-0246-456c-ec3f-8720f2b0e201/2560?exp=1780272000&sig=5c5603f36a83f2815326b48aaa2ce880cba7708889c5d54d17e7ee7ef34b4a0e"
                    className="w-full rounded-image object-cover"
                    alt="Relume placeholder image 2"
                  />
                </div>
              </div>
            </TabsContent>
            <TabsContent
              value="tab-three"
              className="data-[state=active]:animate-tabs"
            >
              <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
                <div>
                  <p className="mb-3 font-semibold md:mb-4">Hardware</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Hinges, handles, and frames
                  </h2>
                  <p>
                    Bent hinges get straightened or swapped out. Handles that
                    stick get loosened, and frames that sag get shimmed back
                    square.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                    <Button title="Fix" variant="secondary" href="/page-2">
                      Fix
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
                <div>
                  <img
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/615ef66c-488c-47c0-3773-acb95a7a3d01/2560?exp=1780272000&sig=e208385a58ce794f653a8602903f02ecfe1e35e207a17ce197be32c5b3b8b131"
                    className="w-full rounded-image object-cover"
                    alt="Relume placeholder image 3"
                  />
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
