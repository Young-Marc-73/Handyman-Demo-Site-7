"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useMediaQuery } from "@/hooks/use-media-query";
import { motion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";
import { ChevronRight, StarFull } from "relume-icons";

const useAnimation = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const isMobile = useMediaQuery("(max-width: 767px)");

  const leftCardsMobile = useTransform(
    scrollYProgress,
    [0, 1],
    ["20vh", "-70vh"],
  );
  const leftCardsDesktop = useTransform(
    scrollYProgress,
    [0, 1],
    ["-10rem", "5rem"],
  );
  const rightCardsMobile = useTransform(
    scrollYProgress,
    [0, 1],
    ["20vh", "-70vh"],
  );
  const rightCardsDesktop = useTransform(
    scrollYProgress,
    [0, 1],
    ["10rem", "-5rem"],
  );

  const leftCards = isMobile ? leftCardsMobile : leftCardsDesktop;
  const rightCards = isMobile ? rightCardsMobile : rightCardsDesktop;

  return {
    sectionRef,
    leftCards,
    rightCards,
  };
};

export function Testimonial33() {
  const animationState = useAnimation();
  return (
    <section
      ref={animationState.sectionRef}
      className="overflow-hidden px-[5%] py-12 md:py-16 lg:py-20 scheme-2"
    >
      <Card className="container grid min-h-svh auto-cols-fr grid-cols-1 lg:h-[90vh] lg:min-h-[auto] lg:grid-cols-[0.75fr_1fr] lg:overflow-visible">
        <div className="flex flex-col justify-center p-8 md:p-12">
          <div>
            <h2 className="mb-5 text-h1 font-bold md:mb-6">Real stories</h2>
            <p className="text-medium">
              Homeowners in your area have trusted us to get the job done and
              get it done right. We would like a chance to work with you too.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
            <Button title="Previous" variant="secondary">
              Previous
            </Button>
            <Button
              title="Next"
              variant="link"
              size="link"
              iconRight={<ChevronRight className="text-scheme-text" />}
            >
              Next
            </Button>
          </div>
        </div>
        <div className="grid h-screen auto-cols-fr grid-cols-1 content-center items-center gap-4 overflow-hidden border-t border-scheme-border px-4 md:h-[70vh] md:grid-cols-2 md:px-8 lg:h-auto lg:border-none lg:pr-12 lg:pl-0">
          <motion.div
            className="grid size-full columns-2 auto-cols-fr grid-cols-1 gap-4 self-center"
            style={{ y: animationState.leftCards }}
          >
            <div className="grid size-full auto-cols-fr grid-cols-1 content-center gap-x-6 gap-y-4">
              <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
                <div className="mb-5 md:mb-6">
                  <div className="mb-3 flex md:mb-4">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-medium">
                    "Professional work at a fair price, exactly what I needed."
                  </h5>
                </div>
                <div className="flex w-full flex-col items-start text-left md:w-fit md:flex-row md:items-center">
                  <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/dceb55d0-8cb2-4daf-0a02-7dff04bac601/2560?exp=1780272000&sig=e43f10122ba94dfc5ecdb279f8f90c058e29b91819c7d649cb80a5de7c366d84"
                      alt="Relume placeholder image 1"
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">Marcus Chen</p>
                    <p>Portland homeowner</p>
                  </div>
                </div>
              </Card>
              <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
                <div className="mb-5 md:mb-6">
                  <div className="mb-3 flex md:mb-4">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-medium">
                    "The crew knew what they were doing and treated my home with
                    respect."
                  </h5>
                </div>
                <div className="flex w-full flex-col items-start text-left md:w-fit md:flex-row md:items-center">
                  <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/37948b6a-b421-4feb-b821-042cda7f6b01/2560?exp=1780272000&sig=4bb7b26b5fd17a2a22ed6a9dc031b016c3ec6e3a812f0dffc63c672d8e26b8c8"
                      alt="Relume placeholder image 2"
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">Jennifer Walsh</p>
                    <p>Denver homeowner</p>
                  </div>
                </div>
              </Card>
              <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
                <div className="mb-5 md:mb-6">
                  <div className="mb-3 flex md:mb-4">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-medium">
                    "My kitchen renovation turned out better than I imagined,
                    highly recommend them."
                  </h5>
                </div>
                <div className="flex w-full flex-col items-start text-left md:w-fit md:flex-row md:items-center">
                  <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/36a8135c-466a-4fb8-2557-a2a2f9890a01/2560?exp=1780272000&sig=c0f9eb8dc61d5987cf61cb8777ae4769d44913892d4f41f1a3145ea815399d71"
                      alt="Relume placeholder image 3"
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">Lisa Anderson</p>
                    <p>Boston homeowner</p>
                  </div>
                </div>
              </Card>
              <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
                <div className="mb-5 md:mb-6">
                  <div className="mb-3 flex md:mb-4">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-medium">
                    "They cleaned up after themselves and left my home in
                    perfect condition."
                  </h5>
                </div>
                <div className="flex w-full flex-col items-start text-left md:w-fit md:flex-row md:items-center">
                  <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/88816400-a37a-458a-462b-ca895080e001/2560?exp=1780272000&sig=036827ae13f4cb9719d507e7927103eedc0d91dacb0e91466a9b0361b484055a"
                      alt="Relume placeholder image 4"
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">Michael Torres</p>
                    <p>Phoenix homeowner</p>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
          <motion.div
            className="grid size-full auto-cols-fr grid-cols-1 gap-4"
            style={{ y: animationState.rightCards }}
          >
            <div className="grid size-full auto-cols-fr grid-cols-1 content-center gap-4">
              <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
                <div className="mb-5 md:mb-6">
                  <div className="mb-3 flex md:mb-4">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-medium">
                    "They showed up on time and fixed the problem without any
                    fuss."
                  </h5>
                </div>
                <div className="flex w-full flex-col items-start text-left md:w-fit md:flex-row md:items-center">
                  <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                    <img
                      src="https://d1p38huyj6upaa.cloudfront.net/testimonial-5.jpg"
                      alt="Relume placeholder image 5"
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">David Reyes</p>
                    <p>San Diego homeowner</p>
                  </div>
                </div>
              </Card>
              <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
                <div className="mb-5 md:mb-6">
                  <div className="mb-3 flex md:mb-4">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-medium">
                    "They fixed my roof and I've had no problems since, that was
                    two years ago."
                  </h5>
                </div>
                <div className="flex w-full flex-col items-start text-left md:w-fit md:flex-row md:items-center">
                  <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/537a2bba-33e6-4c2f-74b5-c2b502575901/2560?exp=1780272000&sig=1401c39ba9c2590ec69ff830ec5f2cc14f4b6f06e6821230a6d6655517b0c26f"
                      alt="Relume placeholder image 6"
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">Patricia Nguyen</p>
                    <p>Seattle homeowner</p>
                  </div>
                </div>
              </Card>
              <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
                <div className="mb-5 md:mb-6">
                  <div className="mb-3 flex md:mb-4">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-medium">
                    "No surprises, no hidden charges, just honest work from
                    start to finish."
                  </h5>
                </div>
                <div className="flex w-full flex-col items-start text-left md:w-fit md:flex-row md:items-center">
                  <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/90cec537-255f-4b53-6d98-b18f268f4a01/2560?exp=1780272000&sig=4a54084e88afd761a9efbdced098920cac94783af75751bee40a33c5f7c75907"
                      alt="Relume placeholder image 7"
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">Robert Martinez</p>
                    <p>Austin homeowner</p>
                  </div>
                </div>
              </Card>
              <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
                <div className="mb-5 md:mb-6">
                  <div className="mb-3 flex md:mb-4">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-medium">
                    "Fair estimate, quality work, and they answered all my
                    questions along the way."
                  </h5>
                </div>
                <div className="flex w-full flex-col items-start text-left md:w-fit md:flex-row md:items-center">
                  <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/626f2b89-496c-4b1d-c251-060305669701/2560?exp=1780272000&sig=49b763bd9bd42c03b790546a76fa10ec851b0e24dff429f6e2b1ec8061f0d757"
                      alt="Relume placeholder image 8"
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">Susan Patel</p>
                    <p>Miami homeowner</p>
                  </div>
                </div>
              </Card>
              <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
                <div className="mb-5 md:mb-6">
                  <div className="mb-3 flex md:mb-4">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-medium">
                    "Called them on a Saturday and they came out Monday morning,
                    very reliable."
                  </h5>
                </div>
                <div className="flex w-full flex-col items-start text-left md:w-fit md:flex-row md:items-center">
                  <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                    <img
                      src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/86f9d027-5e5e-462b-a1de-93e425d2d101/2560?exp=1780272000&sig=1e3ff5e79ed06cfc01e5117a594cd135bb34001511fb49e23b12a3c8f2daf5f3"
                      alt="Relume placeholder image 9"
                      className="size-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">Thomas Brooks</p>
                    <p>Atlanta homeowner</p>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </Card>
    </section>
  );
}
