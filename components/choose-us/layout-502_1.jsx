"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout502_1() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="md:mb-18 mx-auto mb-12 w-full max-w-lg text-center md:w-auto lg:mb-20">
          <h1 className="text-h2 mb-5 font-bold md:mb-6">
            Transparent pricing, no surprises
          </h1>
          <p className="text-medium">
            You'll receive a detailed written estimate before we begin any work
            on your project. The price we quote is exactly what you'll pay—there
            are no hidden fees, surprise charges, or unexpected costs. We stand
            confidently behind every job we complete with our comprehensive
            satisfaction guarantee, ensuring your complete peace of mind.
          </p>
          <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
            <Button title="Estimate" variant="secondary" href="/page-2">
              Estimate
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
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Upfront pricing
            </TabsTrigger>
            <TabsTrigger
              value="tab-two"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Honest estimates
            </TabsTrigger>
            <TabsTrigger
              value="tab-three"
              className="data-[state=active]:border-scheme-text rounded-none border-0 border-b bg-transparent px-0 py-2 data-[state=inactive]:border-transparent data-[state=active]:bg-transparent"
            >
              Guaranteed work
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="tab-one"
            className="data-[state=active]:animate-tabs"
          >
            <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
              <div>
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/a43fdf01-bd97-4e5f-a9a8-f03412ba3701/2560?exp=1780272000&sig=438537a65230d64e300f1d7fe0cce9628cc6d0b6441a63f50cb16bba497e1359"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 1"
                />
              </div>
              <div>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  No hidden costs or surprise charges
                </h2>
                <p>
                  We break down every single expense in comprehensive detail so
                  you know exactly where your money goes and how it's being
                  spent. No guessing games, no surprise second invoices that
                  arrive after the work is already completed. We believe in
                  complete transparency throughout the entire process.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Review" variant="secondary" href="/choose-us">
                    Review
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
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/c9fe8c0c-e1ff-47df-c7ca-2bd43e630301/2560?exp=1780272000&sig=917fe6e059032730ca8e80c839895a8bde5981293e0f49fa0297483a239797c8"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 2"
                />
              </div>
              <div>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  No hidden costs or surprise charges
                </h2>
                <p>
                  We break down every single expense in comprehensive detail so
                  you know exactly where your money goes and how it's being
                  spent. No guessing games, no surprise second invoices that
                  arrive after the work is already completed. We believe in
                  complete transparency throughout the entire process.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Review" variant="secondary" href="/choose-us">
                    Review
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
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/f77639ff-74bf-48b9-64e1-dc6d8ad0f901/2560?exp=1780272000&sig=13158cd110964b8dddbbe611a653023c5612c4da310d602e3ed4437b6d9884cd"
                  className="rounded-image w-full object-cover"
                  alt="Relume placeholder image 3"
                />
              </div>
              <div>
                <h2 className="text-h3 mb-5 font-bold md:mb-6">
                  No hidden costs or surprise charges
                </h2>
                <p>
                  We break down every single expense in comprehensive detail so
                  you know exactly where your money goes and how it's being
                  spent. No guessing games, no surprise second invoices that
                  arrive after the work is already completed. We believe in
                  complete transparency throughout the entire process.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Review" variant="secondary" href="/choose-us">
                    Review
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
