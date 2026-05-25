"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout501() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container">
        <div className="mx-auto mb-12 w-full max-w-lg text-center md:mb-18 md:w-auto lg:mb-20">
          <h1 className="mb-5 text-h2 font-bold md:mb-6">
            Fast, friendly, and reliable
          </h1>
          <p className="text-medium">
            We answer your call the same day and show up when promised—every
            single time. No waiting around wondering if we'll actually arrive,
            no confusion about what to expect, just straightforward service that
            genuinely respects your time and schedule. We understand that your
            time is valuable, which is why we prioritize reliability and
            punctuality in everything we do.
          </p>
          <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
            <Button title="Contact" variant="secondary" href="/page-2">
              Contact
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
        <Tabs defaultValue="tab-one">
          <TabsList className="mb-12 items-center gap-6 md:mb-16 md:justify-center">
            <TabsTrigger
              value="tab-one"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Response time
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              On-time arrivals
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Easy communication
            </TabsTrigger>
          </TabsList>
          <div>
            <TabsContent
              value="tab-one"
              className="data-[state=active]:animate-tabs"
            >
              <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
                <div>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    We talk straight with you
                  </h2>
                  <p>
                    No jargon, no corporate runaround, no unnecessary
                    complexity. We tell you straightforwardly what needs to be
                    done and explain exactly why it matters, then we roll up our
                    sleeves and deliver on that promise. That's the
                    straightforward approach that's built our reputation as a
                    trusted service provider in our area.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                    <Button title="Call" variant="secondary" href="tel:+15555550123">
                      Call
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
                <div>
                  <img
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/a4a1a89d-131a-4223-1cd7-36265661f301/2560?exp=1780272000&sig=743719046cbdde7952cdf928b502e9d0030aa71a599377bc9f861f055080c7aa"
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
                  <p className="mb-3 font-semibold md:mb-4">Honest</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Your home matters to us
                  </h2>
                  <p>
                    We treat every job like it's our own place. That means
                    careful work, attention to detail, and respect for your
                    space from start to finish.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                    <Button title="Book" variant="secondary" href="/page-2">
                      Book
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
                <div>
                  <img
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/d5913ab7-acdf-4c68-34dc-f83080b7fc01/2560?exp=1780272000&sig=b3d7e67fc2df507a1badd720026932faa40c34dbdd494ee9ff17eea45996b7c4"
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
                  <p className="mb-3 font-semibold md:mb-4">Tagline</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Medium length section heading goes here
                  </h2>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse varius enim in eros elementum tristique. Duis
                    cursus, mi quis viverra ornare, eros dolor interdum nulla,
                    ut commodo diam libero vitae erat.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                    <Button title="Button" variant="secondary" href="/page-2">
                      Button
                    </Button>
                    <Button
                      title="Button"
                      variant="link"
                      size="link"
                      iconRight={<ChevronRight className="text-scheme-text" />}
                     href="/page-2">
                      Button
                    </Button>
                  </div>
                </div>
                <div>
                  <img
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/0aea03da-0097-41b5-4428-d1cdacb87e01/2560?exp=1780272000&sig=1d925a59152624ff34c2ae19d0b5dab30e30e41e52095ce2d0d699953212c198"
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
