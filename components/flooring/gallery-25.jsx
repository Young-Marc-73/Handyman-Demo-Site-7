"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import React, { useEffect, useState } from "react";

const useCarousel = () => {
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const handleDotClick = (index) => () => {
    if (api) {
      api.scrollTo(index);
    }
  };

  const dotClassName = (index) => {
    return `mx-[3px] inline-block size-2 rounded-full ${
      current === index + 1 ? "bg-scheme-text" : "bg-scheme-text/20"
    }`;
  };

  return { api, setApi, current, handleDotClick, dotClassName };
};

export function Gallery25() {
  const useCarousel = useCarousel();
  return (
    <section className="overflow-hidden py-16 md:py-24 lg:py-28 scheme-1">
      <div className="grid auto-cols-fr grid-cols-1 items-center gap-12 md:gap-16 lg:grid-cols-2 lg:gap-0">
        <div className="flex lg:justify-self-end">
          <div className="mx-[5%] w-full max-w-md lg:mb-24 lg:ml-[5vw] lg:mr-20">
            <h2 className="text-h2 mb-5 font-bold md:mb-6">Our work</h2>
            <p className="text-medium">
              See the remarkable difference that quality installation and
              professional repair services can make in the long-term performance
              and durability of your equipment.
            </p>
          </div>
        </div>
        <Carousel
          setApi={useCarousel.setApi}
          opts={{ loop: true, align: "start" }}
          className="overflow-hidden px-[5%] lg:px-0"
        >
          <CarouselContent className="ml-0">
            <CarouselItem className="basis-[95%] pl-0 pr-6 sm:basis-4/5 md:basis-1/2 md:pr-8 lg:basis-4/5">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/e19b8c99-681c-43af-8db6-813a109bb601/2560?exp=1780272000&sig=a6393da0fc3161dbbb099918c2a74a15089f7f764d0f75caa48e9f000ecb7ca7"
                  alt="Relume placeholder image 1"
                  className="rounded-image size-full object-cover"
                />
              </div>
            </CarouselItem>
            <CarouselItem className="basis-[95%] pl-0 pr-6 sm:basis-4/5 md:basis-1/2 md:pr-8 lg:basis-4/5">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/06ab31b6-31c6-4af5-ff43-f285f60e8401/2560?exp=1780272000&sig=03c0ef02a80162cfa34877666d83d63d21398a0b72c797050107dde2e2577f9a"
                  alt="Relume placeholder image 2"
                  className="rounded-image size-full object-cover"
                />
              </div>
            </CarouselItem>
            <CarouselItem className="basis-[95%] pl-0 pr-6 sm:basis-4/5 md:basis-1/2 md:pr-8 lg:basis-4/5">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/c64e6d0a-1be8-4c0e-744d-c063b5aa3e01/2560?exp=1780272000&sig=ac70cb427998a93366ace6f1cf68b9f00199a3e9c8148b122a8517256cbcb45e"
                  alt="Relume placeholder image 3"
                  className="rounded-image size-full object-cover"
                />
              </div>
            </CarouselItem>
            <CarouselItem className="basis-[95%] pl-0 pr-6 sm:basis-4/5 md:basis-1/2 md:pr-8 lg:basis-4/5">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/35b89e0c-5ff0-4403-c442-3810e4a2be01/2560?exp=1780272000&sig=fc92bb79170a284b1a713b71cb1ea88fe4f858d5dd8b2c7732134d8ec8d188d7"
                  alt="Relume placeholder image 4"
                  className="rounded-image size-full object-cover"
                />
              </div>
            </CarouselItem>
            <CarouselItem className="basis-[95%] pl-0 pr-6 sm:basis-4/5 md:basis-1/2 md:pr-8 lg:basis-4/5">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/d45a5421-2670-4779-94f7-406cdd618c01/2560?exp=1780272000&sig=9bbd481945bf0b4a55ab76a6ba767ba9fdcdb0b3a804da527e0c27a8c2ee858a"
                  alt="Relume placeholder image 5"
                  className="rounded-image size-full object-cover"
                />
              </div>
            </CarouselItem>
            <CarouselItem className="basis-[95%] pl-0 pr-6 sm:basis-4/5 md:basis-1/2 md:pr-8 lg:basis-4/5">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/90fbb537-35db-460d-9cdf-f2611e62c501/2560?exp=1780272000&sig=12221e981ec41662c7c6404e0f79f3d482c7dfe26fc6cc3ede162616d8175df3"
                  alt="Relume placeholder image 6"
                  className="rounded-image size-full object-cover"
                />
              </div>
            </CarouselItem>
            <CarouselItem className="basis-[95%] pl-0 pr-6 sm:basis-4/5 md:basis-1/2 md:pr-8 lg:basis-4/5">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/b6ec99fb-b51d-4a00-9cf3-650ecba06201/2560?exp=1780272000&sig=40e610c89f0b9a5e611cdee4173521c83da154e0dbc532b0653693245c25455c"
                  alt="Relume placeholder image 7"
                  className="rounded-image size-full object-cover"
                />
              </div>
            </CarouselItem>
          </CarouselContent>
          <div className="mt-12 flex items-center justify-between">
            <div className="flex gap-2 md:gap-4">
              <CarouselPrevious className="static left-0 top-0 size-12 -translate-y-0" />
              <CarouselNext className="static left-0 top-0 size-12 -translate-y-0" />
            </div>
            <div className="absolute right-[5%] mt-5 flex items-center justify-end md:right-8 lg:right-16">
              <button
                onClick={useCarousel.handleDotClick(0)}
                className={useCarousel.dotClassName(0)}
              />
              <button
                onClick={useCarousel.handleDotClick(1)}
                className={useCarousel.dotClassName(1)}
              />
              <button
                onClick={useCarousel.handleDotClick(2)}
                className={useCarousel.dotClassName(2)}
              />
              <button
                onClick={useCarousel.handleDotClick(3)}
                className={useCarousel.dotClassName(3)}
              />
              <button
                onClick={useCarousel.handleDotClick(4)}
                className={useCarousel.dotClassName(4)}
              />
              <button
                onClick={useCarousel.handleDotClick(5)}
                className={useCarousel.dotClassName(5)}
              />
              <button
                onClick={useCarousel.handleDotClick(6)}
                className={useCarousel.dotClassName(6)}
              />
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
