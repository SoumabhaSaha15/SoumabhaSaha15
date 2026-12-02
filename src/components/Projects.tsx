import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type FC, useRef } from "react";
import { HiExternalLink } from "react-icons/hi";

import { TabIndexes, type Project, Projects as ProjectList } from "@/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ProjectPreview: FC<Project> = (props) => {
  return (
    <div className="project-preview hover:aura text-accent card bg-base-100 image-full w-full max-h-full min-h-full shadow-sm transition-transform scale-95 hover:scale-100 hover:rotate-3 overflow-auto rounded-2xl duration-1000">
      <figure>
        <img src={props.image} alt={props.name} className="w-full h-full" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          <div className="badge badge-outline hover:text-primary rounded-full">{props.name}</div>
        </h2>
        <p className="p-2">
          {props.description}
          <br />
          {props.new && (
            <span className="badge badge-lg badge-accent ml-1 mt-1 rounded-full">{"🌠new"}</span>
          )}
          {props.skills.map((skill) => (
            <span
              key={skill}
              className="badge hover:bg-accent hover:text-accent-content ml-1 mt-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </p>
        <div className="card-actions justify-end">
          <a
            role="button"
            className="underline btn btn-primary hover:btn-secondary rounded-full"
            href={props.url}
            // children={}
          >
            <>
              View <HiExternalLink size={20} />
            </>
          </a>
        </div>
      </div>
    </div>
  );
};
const Projects: React.FC = () => {
  const projectsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        projectsRef.current
          ?.querySelectorAll<HTMLElement>(".project-preview")
          .forEach((card, index) => {
            gsap.fromTo(
              card,
              { autoAlpha: 0, y: 20 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                delay: (index % 3) * 0.08,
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
    { scope: projectsRef },
  );

  return (
    <>
      <div className="h-16" id={TabIndexes[1]}></div>
      <div
        ref={projectsRef}
        id={TabIndexes[1] + "content"}
        className="px-4 min-h-[calc(100dvh-64px)] grid auto-rows-[50dvh] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center place-items-center"
      >
        {ProjectList.map((item) => (
          <ProjectPreview key={item.name} {...item} />
        ))}
      </div>
    </>
  );
};
export default Projects;
