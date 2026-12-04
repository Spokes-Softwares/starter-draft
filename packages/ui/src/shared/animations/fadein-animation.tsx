"use client";

import { cn } from "@repo/ui/lib/utils";
import { useEffect, useRef, useState } from "react";

export default function AnimationFadeIn({
  children,
  delay = 0,
  key,
  className,
}: {
  children: React.ReactElement;
  delay?: number;
  key?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    /* The IntersectionObserver is an interface of the Intersection Observer API.
    It allows us to observe changes within the top level viewport.  */
    const observer = new IntersectionObserver(
      /* 'entry' in this case would be the description of the DOM element being watched.
      i.e. is it intersecting? how much is visible etc?  */
      ([entry]) => {
        /* isIntersecting is a boolean value on whether or not the element is being viewed (intersected) by the viewport */
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      /* Threshold is how much of the element has to be visible before the action takes place. 0.1 = 10%.
      0.5 would = 50% of element before animation kicks in*/
      { threshold: 0.1 },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        className,
        `opacity-0${isVisible ? " animate-fadein" : ""}`,
      )}
      style={isVisible ? { animationDelay: `${delay}ms` } : undefined}
      key={key}
    >
      {children}
    </div>
  );
}
