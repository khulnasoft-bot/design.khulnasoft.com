'use client';

import { Label, Slider } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-72 flex-col gap-2">
      <Slider defaultValue={30}>
        <Label>Volume</Label>
        <Slider.Output />
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>
    </div>
  );
}
