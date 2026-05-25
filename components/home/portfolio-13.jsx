"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import React from "react";

export function Portfolio13() {
  return (
    <section id="projects" className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mx-auto mb-12 max-w-lg text-center md:mb-18 lg:mb-20">
          <h2 className="mb-5 text-h2 font-bold md:mb-6">
            Work we've completed
          </h2>
          <p className="text-medium">
            Discover real projects from real homeowners living in your local
            area, showcasing authentic renovations, improvements, and
            transformations that have been completed by our skilled team.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
          <Card>
            <div>
              <a href="/repair">
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/f680d353-2ee3-4e33-256f-7d5d3062f801/2560?exp=1780272000&sig=3258d20de323a5e5cee3cec2ee774de6f3f1722cc8dcb6f128780a7b9da0be0b"
                  className="size-full object-cover"
                  alt="Relume placeholder image"
                />
              </a>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-h5 font-bold">
                <a href="/repair">Kitchen faucet replacement</a>
              </h3>
              <p>
                The leaking faucet has been successfully repaired and completely
                replaced with a brand new fixture that was professionally
                installed.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <Badge>
                  <a href="/repair">Plumbing</a>
                </Badge>
                <Badge>
                  <a href="/repair">Quick fix</a>
                </Badge>
                <Badge>
                  <a href="/painting">Interior</a>
                </Badge>
              </div>
            </div>
          </Card>
          <Card>
            <div>
              <a href="/repair">
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/a24252a8-01d5-4f6c-2060-1fd388142901/2560?exp=1780272000&sig=e9c9feff3d3b4d638bc3bb3373e04cfb1684d4782349411db12623162caeaea7"
                  className="size-full object-cover"
                  alt="Relume placeholder image"
                />
              </a>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-h5 font-bold">
                <a href="/repair">Deck restoration</a>
              </h3>
              <p>
                Sanded smooth, expertly stained with rich color, and sealed with
                protective finish for years of reliable use and lasting
                durability.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <Badge>
                  <a href="/doors-and-windows">Decking</a>
                </Badge>
                <Badge>
                  <a href="/repair">Exterior</a>
                </Badge>
                <Badge>
                  <a href="/repair">Restoration</a>
                </Badge>
              </div>
            </div>
          </Card>
          <Card>
            <div>
              <a href="/safety-and-mobility">
                <img
                  src="https://imagedelivery.net/RAP5LnVUMDfmG3LRL4kHtw/055b7615-5a6d-4eae-7965-4ffb89c75d01/2560?exp=1780272000&sig=de79ce9ae5ec28f8519192caec75f0575838936f2b98666b878a316ae3b751b8"
                  className="size-full object-cover"
                  alt="Relume placeholder image"
                />
              </a>
            </div>
            <div className="px-5 py-6 sm:px-6">
              <h3 className="mb-2 text-h5 font-bold">
                <a href="/repair">Electrical outlet upgrade</a>
              </h3>
              <p>
                Added new electrical circuits and outlets throughout the home
                office space to provide adequate power supply for computers,
                monitors, printers, and other essential equipment and devices.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 md:mt-4">
                <Badge>
                  <a href="/repair">Electrical</a>
                </Badge>
                <Badge>
                  <a href="/repair">Wiring</a>
                </Badge>
                <Badge>
                  <a href="/safety-and-mobility">Safety</a>
                </Badge>
              </div>
            </div>
          </Card>
        </div>
        <div className="mt-12 flex justify-center md:mt-18 lg:mt-20" />
      </div>
    </section>
  );
}
