"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VideoIframe } from "@/components/ui/video-iframe";
import { AnimatePresence, motion } from "motion/react";
import React, { useState } from "react";
import { ChevronRight, PlayCircle } from "relume-icons";

const useActiveValue = (initialValue) => {
  const [activeValue, setActiveValue] = useState(initialValue);

  const getActiveValue = (tabValue) => {
    return {
      height: activeValue === tabValue ? "auto" : 0,
      opacity: activeValue === tabValue ? 1 : 0,
    };
  };
  return {
    setActiveValue,
    getActiveValue,
  };
};

export function Layout491() {
  const activeValueState = useActiveValue("tab-one");
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mx-auto mb-12 max-w-lg text-center md:mb-18 lg:mb-20">
          <h1 className="mb-5 text-h2 font-bold md:mb-6">
            Interior and exterior painting done well
          </h1>
          <p className="text-medium">
            We prepare surfaces properly before any brush touches them, ensuring
            that every wall, trim piece, and ceiling receives the thorough
            attention it deserves. Quality finishes on walls, trim, and ceilings
            make all the difference in creating a polished, professional
            appearance that lasts for years to come. Our meticulous preparation
            process includes cleaning, sanding, and priming to guarantee
            superior results.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
            <Button variant="secondary" href="/choose-us">Explore</Button>
            <Button
              variant="link"
              size="link"
              iconRight={<ChevronRight className="text-scheme-text" />}
             href="/choose-us">
              Learn
            </Button>
          </div>
        </div>
        <Tabs
          defaultValue="tab-one"
          onValueChange={activeValueState.setActiveValue}
        >
          <div className="grid grid-cols-1 items-center justify-center gap-x-12 md:grid-cols-2 lg:gap-x-20">
            <TabsList className="mb-8 flex-col md:mb-0">
              <TabsTrigger
                value="tab-one"
                className="flex-col items-start justify-start rounded-none border-0 border-b px-0 py-6 text-left whitespace-normal data-[state=active]:border-scheme-border data-[state=active]:bg-transparent data-[state=inactive]:border-scheme-border data-[state=inactive]:opacity-25"
              >
                <h2 className="text-h4 font-bold">Walls and trim work</h2>
                <motion.div
                  initial={false}
                  animate={activeValueState.getActiveValue("tab-one")}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 md:mt-4">
                    Every wall receives the careful attention it truly deserves,
                    from meticulous preparation and priming to the application
                    of the final coat. Trim work thoughtfully frames each room,
                    creating clean lines and defining the space the way it
                    should be, enhancing both the aesthetic appeal and the
                    overall architectural character of your home.
                  </p>
                </motion.div>
              </TabsTrigger>
              <TabsTrigger
                value="tab-two"
                className="flex-col items-start justify-start rounded-none border-0 border-b px-0 py-6 text-left whitespace-normal data-[state=active]:border-scheme-border data-[state=active]:bg-transparent data-[state=inactive]:border-scheme-border data-[state=inactive]:opacity-25"
              >
                <h2 className="text-h4 font-bold">
                  Ceiling painting expertise
                </h2>
                <motion.div
                  initial={false}
                  animate={activeValueState.getActiveValue("tab-two")}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 md:mt-4">
                    Ceilings are demonstrably harder to paint than walls, and
                    nearly every professional in the industry knows it well. We
                    approach every ceiling project with the right technique,
                    precision, and meticulous care to ensure flawless results.
                  </p>
                </motion.div>
              </TabsTrigger>
              <TabsTrigger
                value="tab-three"
                className="flex-col items-start justify-start rounded-none border-0 border-b px-0 py-6 text-left whitespace-normal data-[state=active]:border-scheme-border data-[state=active]:bg-transparent data-[state=inactive]:border-scheme-border data-[state=inactive]:opacity-25"
              >
                <h2 className="text-h4 font-bold">Surface prep matters most</h2>
                <motion.div
                  initial={false}
                  animate={activeValueState.getActiveValue("tab-three")}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 md:mt-4">
                    Good paint means nothing without proper preparation. We
                    understand that the foundation of any quality paint job lies
                    in the meticulous work done before the brush ever touches
                    the surface. We do the work that shows in the final
                    result—the careful surface cleaning, sanding, patching, and
                    priming that transforms an ordinary space into something
                    extraordinary. Our commitment to thorough preparation is
                    what sets our work apart.
                  </p>
                </motion.div>
              </TabsTrigger>
            </TabsList>
            <div className="flex max-h-full w-full items-center justify-center overflow-hidden">
              <TabsContent
                value="tab-one"
                className="w-full data-[state=active]:animate-tabs"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    exit={{ opacity: 0 }}
                  >
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/d1e724ef-4244-49e2-7eca-e9bd338ba101/2560?exp=1780272000&sig=c11b7d5b7539d1198ce96e750ccff2b15ddcbfdb5aeeb6e2e0f89cd829d508df"
                      alt="Relume placeholder image 1"
                      className="rounded-image object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
              <TabsContent
                value="tab-two"
                className="w-full data-[state=active]:animate-tabs"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    exit={{ opacity: 0 }}
                  >
                    <Dialog>
                      <DialogTrigger className="relative flex w-full items-center justify-center overflow-hidden rounded-image">
                        <img
                          src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/a2354164-c994-4cf2-47f7-66343c176801/2560?exp=1780272000&sig=bf4adceccb5e325d402b32bb4c494621278838ab6df6bc285a6caf4182e3a499"
                          alt="Relume placeholder image 2"
                          className="size-full object-cover"
                        />
                        <span className="absolute inset-0 z-10 bg-neutral-darkest/50" />
                        <PlayCircle className="absolute z-20 size-20 text-white" />
                      </DialogTrigger>
                      <DialogContent>
                        <VideoIframe video="https://www.youtube.com/embed/8DKLYsikxTs?si=Ch9W0KrDWWUiCMMW" />
                      </DialogContent>
                    </Dialog>
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
              <TabsContent
                value="tab-three"
                className="w-full data-[state=active]:animate-tabs"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    exit={{ opacity: 0 }}
                  >
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/91009bd6-009b-41fb-d60b-dea21b4e1301/2560?exp=1780272000&sig=74f1aaa1e957c4c1ac577b90de9819a22856aa856f1235312334406087c775cd"
                      alt="Relume placeholder image 3"
                      className="rounded-image object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
