"use client";

import React from "react";

export function Testimonial1() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container w-full max-w-lg">
        <div className="flex flex-col items-center text-center">
          <h5 className="text-h5 font-bold">
            "They fixed our front door and replaced two windows in a single
            afternoon. The work was clean, professional, and they left no mess
            behind."
          </h5>
          <div className="mt-6 flex flex-col items-center justify-center md:mt-8">
            <div className="mx-auto mb-3 size-16 min-h-16 min-w-16 overflow-hidden rounded-full md:mb-4">
              <img
                src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/b634d9c8-15f8-4e76-820d-ceeb40738501/2560?exp=1780272000&sig=b195b3bec782f445c1fa9848558c777c3d1cc498419805986a92e6655d71054f"
                alt="Testimonial avatar"
                className="size-full object-cover"
              />
            </div>
            <p className="font-semibold">Margaret Chen</p>
            <p>Homeowner, Portland</p>
          </div>
        </div>
      </div>
    </section>
  );
}
