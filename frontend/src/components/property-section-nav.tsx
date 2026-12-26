// Wellyura grouped property upgrade
"use client";

import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "property-overview", label: "Overview" },
  { id: "property-amenities", label: "Amenities" },
  { id: "property-rooms", label: "Rooms" },
  { id: "property-location", label: "Location" },
];

export function PropertySectionNav() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const nav = ref.current;
    const page = nav?.closest<HTMLElement>(".grouped-property-page");
    if (!nav || !page) return;
    const header = document.querySelector<HTMLElement>(".site-header");
    const navElement = nav;
    const pageElement = page;

    function update() {
      const position = header ? getComputedStyle(header).position : "";
      const offset = header && (position === "sticky" || position === "fixed")
        ? Math.ceil(header.getBoundingClientRect().height) : 0;
      pageElement.style.setProperty("--property-header-offset", `${offset}px`);
      pageElement.style.setProperty("--property-nav-height", `${Math.ceil(navElement.getBoundingClientRect().height)}px`);
      const threshold = offset + navElement.getBoundingClientRect().height + 32;
      let next = sections[0].id;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= threshold) next = section.id;
      }
      setActive(next);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    if (header) observer?.observe(header);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer?.disconnect();
    };
  }, []);

  return (
    <nav ref={ref} className="property-section-nav" aria-label="Property sections">
      {sections.map((section) => (
        <a key={section.id} href={`#${section.id}`} aria-current={active === section.id ? "location" : undefined}>
          {section.label}
        </a>
      ))}
    </nav>
  );
}
