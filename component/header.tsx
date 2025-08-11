import React from "react";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex flex-row items-center  justify-between mt-5 py-2 px-4 sm:px-0">
      <div className="flex  gap-x-4">
        <div
          className="logo-icon relative w-[50px] h-[50px]"
          aria-hidden="true"
        >
          <Image
            src="/newchaptermedialogo+dark-transparent.png"
            fill
            // className="w-[50px] h-[50px]"
            alt={""}
          />
        </div>

        <div className="hidden sm:block">
          <div className="wordmark">newchaptermedia</div>
          <div className="muted">creative brand • digital marketing</div>
        </div>
      </div>

      <nav aria-label="Main navigation" className="hidden sm:flex">
        <a href="#work">Work</a>
        <a href="#products">Products</a>
        <a href="#medium">Medium</a>
      </nav>
    </header>
  );
}
