"use client";

import React from "react";

export function Testimonial1() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container w-full max-w-lg">
        <div className="flex flex-col items-center text-center">
          <h5 className="text-h5 font-bold">
            "Mr. Handyman transformed our kitchen with beautiful custom cabinets
            that fit perfectly in our space. The craftsmanship was exceptional
            and the team was professional from start to finish."
          </h5>
          <div className="mt-6 flex flex-col items-center justify-center md:mt-8">
            <div className="mx-auto mb-3 size-16 min-h-16 min-w-16 overflow-hidden rounded-full md:mb-4">
              <img
                src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/d01ea3dc-3bef-4d83-6ee3-624717b28301/2560?exp=1780272000&sig=971ddefc811c2608f61efe75f4babcfe69190d6b219d0c3dfa50f223a0b99caf"
                alt="Testimonial avatar"
                className="size-full object-cover"
              />
            </div>
            <p className="font-semibold">Sarah Mitchell</p>
            <p>Homeowner, Portland</p>
          </div>
        </div>
      </div>
    </section>
  );
}
