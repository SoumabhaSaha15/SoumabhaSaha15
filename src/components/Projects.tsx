import { type FC } from "react";
import { HiExternalLink } from "react-icons/hi";

import { TabIndexes, type Project, Projects as ProjectList } from "@/utils";

const ProjectPreview: FC<Project> = (props) => {
  return (
    <div className="hover:aura text-accent card bg-base-100 image-full w-full max-h-full min-h-full shadow-sm transition-transform scale-95 hover:scale-100 hover:rotate-3 overflow-auto rounded-2xl duration-1000">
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
  // const { ref, inView } = useInView({ threshold: 0.1 });
  return (
    <>
      <div className="h-16" id={TabIndexes[1]}></div>
      <div
        id={TabIndexes[1] + "content"}
        // ref={ref}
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
