"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import React, { useEffect, useState } from "react";
import { StarFull } from "relume-icons";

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

export function Testimonial12() {
  const carouselState = useCarousel();
  return (
    <section className="overflow-hidden px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mb-12 w-full max-w-lg md:mb-18 lg:mb-20">
          <h2 className="mb-5 text-h2 font-bold md:mb-6">Real stories</h2>
          <p className="text-medium">From the people we've helped</p>
        </div>
        <div className="relative pb-12 md:pb-16">
          <Carousel
            setApi={carouselState.setApi}
            opts={{ loop: true, align: "start" }}
            className="overflow-hidden"
          >
            <CarouselContent className="ml-0">
              <CarouselItem className="pl-0 md:basis-full lg:basis-1/3 lg:pr-16">
                <div className="mx-auto flex h-full max-w-lg flex-col justify-center">
                  <div className="mb-6 flex gap-1 md:mb-8">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-h6 font-bold">
                    "They showed up on time, finished the job clean, and charged
                    exactly what they quoted. That's all you want from a
                    handyman."
                  </h5>
                  <div className="mt-6 flex w-full flex-col md:mt-8 md:gap-4">
                    <div className="mb-4 size-14 min-h-14 min-w-14 overflow-hidden rounded-full md:mb-0">
                      <img
                        src="https://d1p38huyj6upaa.cloudfront.net/testimonial-5.jpg"
                        alt="Testimonial avatar 1"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="mb-3 md:mb-0">
                      <p className="font-semibold">David Reyes</p>
                      <p>San Diego homeowner</p>
                    </div>
                    <div className="inline-block">
                      <img
                        src="https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg"
                        alt="Webflow logo 1"
                        className="max-h-12"
                      />
                    </div>
                  </div>
                </div>
              </CarouselItem>
              <CarouselItem className="pl-0 md:basis-full lg:basis-1/3 lg:pr-16">
                <div className="mx-auto flex h-full max-w-lg flex-col justify-center">
                  <div className="mb-6 flex gap-1 md:mb-8">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-h6 font-bold">
                    "They showed up on time, finished the job clean, and charged
                    exactly what they quoted. That's all you want from a
                    handyman."
                  </h5>
                  <div className="mt-6 flex w-full flex-col md:mt-8 md:gap-4">
                    <div className="mb-4 size-14 min-h-14 min-w-14 overflow-hidden rounded-full md:mb-0">
                      <img
                        src="https://d1p38huyj6upaa.cloudfront.net/testimonial-5.jpg"
                        alt="Testimonial avatar 1"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="mb-3 md:mb-0">
                      <p className="font-semibold">David Reyes</p>
                      <p>San Diego homeowner</p>
                    </div>
                    <div className="inline-block">
                      <img
                        src="https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg"
                        alt="Webflow logo 1"
                        className="max-h-12"
                      />
                    </div>
                  </div>
                </div>
              </CarouselItem>
              <CarouselItem className="pl-0 md:basis-full lg:basis-1/3 lg:pr-16">
                <div className="mx-auto flex h-full max-w-lg flex-col justify-center">
                  <div className="mb-6 flex gap-1 md:mb-8">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-h6 font-bold">
                    "They showed up on time, finished the job clean, and charged
                    exactly what they quoted. That's all you want from a
                    handyman."
                  </h5>
                  <div className="mt-6 flex w-full flex-col md:mt-8 md:gap-4">
                    <div className="mb-4 size-14 min-h-14 min-w-14 overflow-hidden rounded-full md:mb-0">
                      <img
                        src="https://d1p38huyj6upaa.cloudfront.net/testimonial-5.jpg"
                        alt="Testimonial avatar 1"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="mb-3 md:mb-0">
                      <p className="font-semibold">David Reyes</p>
                      <p>San Diego homeowner</p>
                    </div>
                    <div className="inline-block">
                      <img
                        src="https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg"
                        alt="Webflow logo 1"
                        className="max-h-12"
                      />
                    </div>
                  </div>
                </div>
              </CarouselItem>
              <CarouselItem className="pl-0 md:basis-full lg:basis-1/3 lg:pr-16">
                <div className="mx-auto flex h-full max-w-lg flex-col justify-center">
                  <div className="mb-6 flex gap-1 md:mb-8">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-h6 font-bold">
                    "They showed up on time, finished the job clean, and charged
                    exactly what they quoted. That's all you want from a
                    handyman."
                  </h5>
                  <div className="mt-6 flex w-full flex-col md:mt-8 md:gap-4">
                    <div className="mb-4 size-14 min-h-14 min-w-14 overflow-hidden rounded-full md:mb-0">
                      <img
                        src="https://d1p38huyj6upaa.cloudfront.net/testimonial-5.jpg"
                        alt="Testimonial avatar 1"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="mb-3 md:mb-0">
                      <p className="font-semibold">David Reyes</p>
                      <p>San Diego homeowner</p>
                    </div>
                    <div className="inline-block">
                      <img
                        src="https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg"
                        alt="Webflow logo 1"
                        className="max-h-12"
                      />
                    </div>
                  </div>
                </div>
              </CarouselItem>
              <CarouselItem className="pl-0 md:basis-full lg:basis-1/3 lg:pr-16">
                <div className="mx-auto flex h-full max-w-lg flex-col justify-center">
                  <div className="mb-6 flex gap-1 md:mb-8">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-h6 font-bold">
                    "They showed up on time, finished the job clean, and charged
                    exactly what they quoted. That's all you want from a
                    handyman."
                  </h5>
                  <div className="mt-6 flex w-full flex-col md:mt-8 md:gap-4">
                    <div className="mb-4 size-14 min-h-14 min-w-14 overflow-hidden rounded-full md:mb-0">
                      <img
                        src="https://d1p38huyj6upaa.cloudfront.net/testimonial-5.jpg"
                        alt="Testimonial avatar 1"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="mb-3 md:mb-0">
                      <p className="font-semibold">David Reyes</p>
                      <p>San Diego homeowner</p>
                    </div>
                    <div className="inline-block">
                      <img
                        src="https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg"
                        alt="Webflow logo 1"
                        className="max-h-12"
                      />
                    </div>
                  </div>
                </div>
              </CarouselItem>
              <CarouselItem className="pl-0 md:basis-full lg:basis-1/3 lg:pr-16">
                <div className="mx-auto flex h-full max-w-lg flex-col justify-center">
                  <div className="mb-6 flex gap-1 md:mb-8">
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                    <StarFull className="size-6 text-scheme-text" />
                  </div>
                  <h5 className="text-h6 font-bold">
                    "They showed up on time, finished the job clean, and charged
                    exactly what they quoted. That's all you want from a
                    handyman."
                  </h5>
                  <div className="mt-6 flex w-full flex-col md:mt-8 md:gap-4">
                    <div className="mb-4 size-14 min-h-14 min-w-14 overflow-hidden rounded-full md:mb-0">
                      <img
                        src="https://d1p38huyj6upaa.cloudfront.net/testimonial-5.jpg"
                        alt="Testimonial avatar 1"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="mb-3 md:mb-0">
                      <p className="font-semibold">David Reyes</p>
                      <p>San Diego homeowner</p>
                    </div>
                    <div className="inline-block">
                      <img
                        src="https://d22po4pjz3o32e.cloudfront.net/webflow-logo.svg"
                        alt="Webflow logo 1"
                        className="max-h-12"
                      />
                    </div>
                  </div>
                </div>
              </CarouselItem>
            </CarouselContent>
            <div className="mt-8 flex items-center justify-between md:mt-12">
              <div className="mt-5 flex w-full items-start justify-start">
                <button
                  onClick={carouselState.handleDotClick(0)}
                  className={carouselState.dotClassName(0)}
                />
                <button
                  onClick={carouselState.handleDotClick(1)}
                  className={carouselState.dotClassName(1)}
                />
                <button
                  onClick={carouselState.handleDotClick(2)}
                  className={carouselState.dotClassName(2)}
                />
                <button
                  onClick={carouselState.handleDotClick(3)}
                  className={carouselState.dotClassName(3)}
                />
                <button
                  onClick={carouselState.handleDotClick(4)}
                  className={carouselState.dotClassName(4)}
                />
                <button
                  onClick={carouselState.handleDotClick(5)}
                  className={carouselState.dotClassName(5)}
                />
              </div>
              <div className="flex items-end justify-end gap-2 md:gap-4">
                <CarouselPrevious className="static top-0 right-0 size-12 -translate-y-0" />
                <CarouselNext className="static top-0 right-0 size-12 -translate-y-0" />
              </div>
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
