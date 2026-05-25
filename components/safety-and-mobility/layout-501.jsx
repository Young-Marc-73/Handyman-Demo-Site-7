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
            Walk-in tubs and safe showers
          </h1>
          <p className="text-medium">
            Wet floors demand respect and careful attention. We specialize in
            installing premium walk-in tubs featuring exceptionally low
            thresholds and textured non-slip surfaces that provide superior
            traction. Strategically positioned grab bars are installed exactly
            where you need them most for maximum support and stability. Every
            component and fixture is thoughtfully designed and constructed with
            both safety and ease of use as our top priorities, ensuring a secure
            and comfortable bathing experience for everyone.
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
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Walk-in tubs
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Non-slip flooring
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=active]:border-scheme-text data-[state=active]:bg-transparent data-[state=inactive]:border-transparent"
            >
              Accessible fixtures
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
                    Step in without struggle or fear
                  </h2>
                  <p>
                    Walk-in tubs eliminate the challenging climb into
                    traditional bathtubs. With their low entry step, wide door
                    opening, and solid seating surface, walk-in tubs provide a
                    safer bathing experience for those with mobility concerns.
                    Our professional team handles the complete installation
                    process, ensuring everything is properly fitted and ready to
                    use. You can enjoy bathing safely and comfortably in your
                    own home without worrying about the technical details or
                    safety risks associated with standard tubs.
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
                <div>
                  <img
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/1c4f7054-d243-419b-8528-b5091cfe5501/2560?exp=1780272000&sig=f002c74b8695ef38ea87da841f480b112956720bbe2293061ef088c1e2a9ecba"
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
                  <p className="mb-3 font-semibold md:mb-4">Flooring</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Grip where your feet land
                  </h2>
                  <p>
                    Non-slip surfaces stop the slip. We apply them to tub floors
                    and shower bases. Your footing stays sure even when wet.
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
                <div>
                  <img
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/f96b8d72-8128-4427-b416-552b62434501/2560?exp=1780272000&sig=2f6f9ecac9d6292b1c197fe7b74c184f614b109a0168902d42c8d7731bed1976"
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
                  <p className="mb-3 font-semibold md:mb-4">Fixtures</p>
                  <h2 className="mb-5 text-h3 font-bold md:mb-6">
                    Handles and rails built to hold
                  </h2>
                  <p>
                    Accessible showerheads and controls mount at the right
                    height. Everything is reachable and operable. No stretching,
                    no struggle.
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
                <div>
                  <img
                    src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/2bd3690c-213c-41b2-2330-91933b124101/2560?exp=1780272000&sig=b65285f1f8a6dea6689bf4fb237c401c12733fc56ab0dc8cdc27698519659e3b"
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
