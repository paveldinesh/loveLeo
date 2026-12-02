"use client";

import Image from "next/image";

export function HeroBackground() {
  const notifyLoaded = () => {
    window.dispatchEvent(new CustomEvent("hero-image-loaded"));
  };

  return (
    <Image
      src="/images/hero-bg.jpg"
      alt=""
      fill
      priority
      sizes="100vw"
      onLoad={notifyLoaded}
      onError={notifyLoaded}
      className="object-cover object-center md:object-[center_70%]"
    />
  );
}
