import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
  Animations pilotées par attributs, pour que les pages restent du simple JSX :
  data-reveal      apparition douce
  data-stagger     enfants qui apparaissent en cascade
  data-unveil      image dévoilée par un rideau
  data-parallax    image qui glisse plus lentement que la page
  data-draw        tracé SVG dessiné
  data-hscroll     rangée qui défile à l'horizontale pendant le scroll (grand écran)
  data-grow        trait vertical qui suit le scroll
  .split .line > span   titres qui montent ligne par ligne
*/
export default function ScrollMotion() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>("main");
    if (!root) return;
    const mm = gsap.matchMedia(root);

    mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 960px)" }, (context) => {
      const { motion, wide } = context.conditions as { motion: boolean; wide: boolean };
      if (!motion) return;
      const q = gsap.utils.selector(root);

      q(".split").forEach((title) => {
        gsap.from(title.querySelectorAll(".line > span"), {
          yPercent: 110, rotate: 2, duration: 1.1, ease: "expo.out", stagger: 0.09,
          scrollTrigger: { trigger: title, start: "top 92%", once: true },
        });
      });

      q("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0, y: 28, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
        });
      });

      q("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          autoAlpha: 0, y: 36, duration: 0.85, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
        });
      });

      q("[data-unveil]").forEach((frame) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 85%", once: true } });
        tl.from(frame, { clipPath: "inset(18% 12% 18% 12% round 28px)", duration: 1.3, ease: "expo.out" });
        const img = frame.querySelector("img");
        if (img) tl.from(img, { scale: 1.25, duration: 1.6, ease: "expo.out" }, 0);
      });

      q("[data-parallax]").forEach((element) => {
        const amount = Number(element.dataset.parallax || 12);
        gsap.fromTo(element, { yPercent: -amount / 2 }, {
          yPercent: amount / 2, ease: "none",
          scrollTrigger: { trigger: element.parentElement ?? element, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      q("[data-draw]").forEach((path) => {
        const length = (path as unknown as SVGPathElement).getTotalLength();
        gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
          strokeDashoffset: 0, duration: 1.4, delay: 0.6, ease: "power2.inOut",
          scrollTrigger: { trigger: path, start: "top 95%", once: true },
        });
      });

      q("[data-grow]").forEach((line) => {
        gsap.fromTo(line, { scaleY: 0 }, {
          scaleY: 1, ease: "none", transformOrigin: "top",
          scrollTrigger: { trigger: line.parentElement ?? line, start: "top 70%", end: "bottom 70%", scrub: true },
        });
      });

      if (wide) {
        q("[data-hscroll]").forEach((section) => {
          const track = section.querySelector<HTMLElement>(".hscroll-track");
          if (!track) return;
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
          gsap.to(track, {
            x: () => -distance(), ease: "none",
            scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
          });
        });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const late = window.setTimeout(refresh, 400);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(late);
      mm.revert();
    };
  }, [pathname]);

  return null;
}
