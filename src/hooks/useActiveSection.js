import { useEffect, useState } from "react";

export default function useActiveSection(ids, offset = 96) {
  const [active, setActive] = useState(ids[0] || "");

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const onScroll = () => {
      const marker = window.scrollY + offset;
      let current = sections[0].id;

      for (let i = 0; i < sections.length; i += 1) {
        if (sections[i].offsetTop <= marker) {
          current = sections[i].id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 4;

      if (atBottom) {
        current = sections[sections.length - 1].id;
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids, offset]);

  return active;
}
