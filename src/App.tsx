import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type FC, useRef } from "react";
import { FaGlobe } from "react-icons/fa";
import { useRipple } from "use-ripple-hook";

import Certifications from "@/components/Certifications";
import Contacts from "@/components/Contacts";
import Home from "@/components/Home";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import { TabIndexes, SocialLinks } from "@/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const App: FC = () => {
  const [ripple, event] = useRipple({ color: "currentColor" });
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        TabIndexes.forEach((ids) => {
          gsap.fromTo(
            `#${ids}content`,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: `#${ids}content`,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            },
          );
        });
      });

      return () => media.revert();
    },
    { scope: contentRef },
  );

  return (
    <>
      <Navbar />
      <div ref={contentRef} className="min-h-dvh bg-transparent overflow-y-auto">
        <Home />
        <Projects />
        <Certifications />
        <Contacts />
      </div>
      <div className="fab">
        <button
          type="button"
          tabIndex={0}
          ref={ripple}
          onPointerDown={event}
          aria-label="Open website and social links"
          className="btn btn-lg btn-circle btn-accent hover:btn-secondary"
        >
          <FaGlobe size={24} />
        </button>

        {SocialLinks.map((item) => (
          <a
            key={item.link}
            // role="div"
            href={item.link}
            className="link link-accent"
          >
            <div className="tooltip tooltip-left rounded-full" data-tip={item.name}>
              <button
                type="button"
                aria-label={item.name}
                className="btn btn-lg btn-circle btn-primary hover:btn-secondary"
              >
                <item.icon className="hover:btn-accent-content" size={24} />
              </button>
            </div>
          </a>
        ))}
      </div>
    </>
  );
};

export default App;
