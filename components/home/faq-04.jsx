"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import React from "react";
import { Add } from "relume-icons";

export function Faq4() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container max-w-lg">
        <div className="mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="mb-5 text-h2 font-bold md:mb-6">Questions</h2>
          <p className="text-medium">
            Find answers to common questions about booking your stay and
            learning more about our services
          </p>
        </div>
        <Accordion type="multiple">
          <div className="grid items-start justify-items-stretch gap-4">
            <Card>
              <AccordionItem
                value="item-0"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                >
                  How do I book?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  Call us at (619) 555-0147 or fill out the quote form on this
                  page. We respond within hours and confirm your appointment
                  time.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-1"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                >
                  What areas do you serve?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  We cover San Diego County including downtown, North County,
                  and East County neighborhoods. Check our service areas page
                  for your zip code.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-2"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                >
                  Are you licensed and insured?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  Yes. Every technician carries full licensing and insurance. We
                  protect your home and our work with proper credentials.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-3"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                >
                  How much does it cost?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  Pricing depends on the job. We offer free quotes so you know
                  the cost before we start. No surprises, no hidden fees.
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card>
              <AccordionItem
                value="item-4"
                className="border-none px-5 md:px-6"
              >
                <AccordionTrigger
                  icon={
                    <Add className="size-7 shrink-0 text-scheme-text transition-transform duration-300 md:size-8" />
                  }
                  className="text-medium md:py-5 [&[data-state=open]>svg]:rotate-45"
                >
                  Can you do emergency repairs?
                </AccordionTrigger>
                <AccordionContent className="md:pb-6">
                  We handle same-week service for most jobs. For urgent issues,
                  call us directly and we'll do our best to fit you in quickly.
                </AccordionContent>
              </AccordionItem>
            </Card>
          </div>
        </Accordion>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-h4 font-bold md:mb-4">
            Still have questions?
          </h4>
          <p className="text-medium">
            The best way to find out is to call or send us a message.
          </p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact" variant="secondary" href="/page-2">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
