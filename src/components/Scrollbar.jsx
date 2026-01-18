import { useEffect, useRef, useState } from "react";

export default function ScrollContainer({ children, className = "" }) {
  const ref = useRef(null);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timeout;

    const onScroll = () => {
      setScrolling(true);

      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setScrolling(false);
      }, 500);
    };

    el.addEventListener("scroll", onScroll);

    return () => {
      el.removeEventListener("scroll", onScroll);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-smart ${scrolling ? "scrolling" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
