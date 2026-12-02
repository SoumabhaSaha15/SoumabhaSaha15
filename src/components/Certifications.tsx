import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type FC, useRef } from "react";
import { HiExternalLink } from "react-icons/hi";

import { type Certificate, Certificates, TabIndexes } from "@/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CertificatePreview: FC<Certificate> = (prop: Certificate) => {
  return (
    <div className="certificate-preview hover:aura text-accent card bg-base-100 image-full w-full max-h-full min-h-full shadow-sm scale-95 hover:scale-100 hover:rotate-3 transition-transform overflow-auto rounded-2xl duration-1750">
      <figure>
        <img src={prop.preview} alt={prop.name} className="w-full h-full" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          <div className="badge badge-outline hover:text-primary rounded-full">{prop.name}</div>
        </h2>
        <p className="p-2">{prop.description}</p>
        <div className="card-actions justify-end">
          <a href={prop.url} className="btn btn-primary hover:btn-secondary underline rounded-full">
            View <HiExternalLink size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

const Certifications: React.FC = () => {
  const certificationsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        certificationsRef.current
          ?.querySelectorAll<HTMLElement>(".certificate-preview")
          .forEach((card, index) => {
            gsap.fromTo(
              card,
              { autoAlpha: 0, y: 20 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                delay: (index % 4) * 0.08,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  toggleActions: "play none none reverse",
                },
              },
            );
          });
      });

      return () => media.revert();
    },
    { scope: certificationsRef },
  );

  return (
    <>
      <div className="h-16" id={TabIndexes[2]}></div>
      <div
        ref={certificationsRef}
        id={TabIndexes[2] + "content"}
        className="px-4 min-h-[calc(100dvh-64px)] grid auto-rows-[33.33dvh] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-center place-items-center"
      >
        {Certificates.map((item) => (
          <CertificatePreview key={item.name} {...item} />
        ))}
      </div>
    </>
  );
};

export default Certifications;
