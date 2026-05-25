"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout501() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mx-auto mb-12 w-full max-w-lg text-center md:mb-18 md:w-auto lg:mb-20">
          <h1 className="mb-5 text-h2 font-bold md:mb-6">
            Drywall and painting
          </h1>
          <p className="text-medium">
            Holes, cracks, and scuffs disappear completely under our skilled
            hands. We carefully patch every imperfection, meticulously sand the
            surface smooth, and expertly paint until the wall looks absolutely
            pristine, as if it never took a single hit or suffered any damage
            whatsoever.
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
              Before
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              After
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Process
            </TabsTrigger>
          </TabsList>
          <div>
            <TabsContent
              value="tab-one"
              className="data-[state=active]:animate-tabs"
            >
              <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
                <div>
                  <p className="mb-3 font-semibold md:mb-4">Before</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Assessment and prep work
                  </h2>
                  <p>
                    We carefully examine what's broken and damaged, then
                    thoroughly prepare the entire work area for the job ahead.
                    Protective dust covers are laid down across floors and
                    furniture, our tools are arranged and organized, and we
                    begin the process with a clean slate, ensuring everything is
                    ready for a fresh start.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                    <Button title="Next" variant="secondary" href="/choose-us">
                      Next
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
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/6d252944-05aa-4efd-4584-dbbec21add01/2560?exp=1780272000&sig=9001ad8909e0d2fee3d99a648e608a08e09b85e9c53119e84bf0574598e5e329"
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
                  <p className="mb-3 font-semibold md:mb-4">During</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Repair and finishing
                  </h2>
                  <p>
                    Patches get applied, sanded smooth, and primed. The work is
                    careful and the finish is even.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                    <Button title="Next" variant="secondary" href="/choose-us">
                      Next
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
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/31dafa9a-1182-4119-90c9-8e39f3234901/2560?exp=1780272000&sig=9f6b207298e0812c0e83fec5e2b3c6f5462dfcfc8418c4d287ba3fa79c430f72"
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
                  <p className="mb-3 font-semibold md:mb-4">After</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Paint and final inspection
                  </h2>
                  <p>
                    Color goes on, edges are clean, and we walk through with you
                    to make sure it's right.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                    <Button title="Done" variant="secondary" href="/page-2">
                      Done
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
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/36cc31f4-0811-434a-3ff4-77c07a78c401/2560?exp=1780272000&sig=7392694dac0b8744287d6b9a2f240c843c3df881803a9642a401c9446a2a3840"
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
