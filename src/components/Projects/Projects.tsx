import { useEffect, useRef, useState } from "react";
import { CodeXml, SquareArrowOutUpRight } from "lucide-react";
import { twMerge } from "tailwind-merge";
import Card from "../shared/Card";
import LinkButton from "../shared/LinkButton";
import SectionHeader from "../shared/SectionHeader";
import Stepper from "./Stepper";
import PROJECTS from "../../data/projects";

export default function Projects() {
  const [currPage, setCurrPage] = useState<number>(1);
  const [activeProject, setActiveProject] = useState<number>(1);
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 768px)").matches,
  );
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 768px)");
    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
      setCurrPage(1);
      setActiveProject(1);
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, [isMobile]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const closest = Array.from(track.children).reduce(
      (closest, child, index) => {
        const distance = Math.abs(
          (child as HTMLElement).offsetLeft - track.scrollLeft,
        );
        return distance < closest.distance ? { index, distance } : closest;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    );

    setActiveProject(closest.index + 1);
  };

  const goToProject = (index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;

    track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  const visibleProjects = isMobile
    ? PROJECTS
    : PROJECTS.slice(3 * (currPage - 1), 3 * currPage);

  return (
    <section className="bg-base-50 section dark:bg-base-950" id="projects">
      <div className="container-page" data-reveal>
        <SectionHeader
          eyebrow="Um pouco do meu trabalho"
          title="Meus projetos"
          className="mb-title-content"
        />

        <ul
          ref={trackRef}
          onScroll={isMobile ? handleScroll : undefined}
          className={twMerge(
            "relative gap-grid-default",
            isMobile
              ? "flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              : "grid sm:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} {...project} isMobile={isMobile} />
          ))}
        </ul>

        {isMobile ? (
          <nav
            aria-label="Projetos"
            className="mt-card flex items-center justify-center gap-1"
          >
            {PROJECTS.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => goToProject(index)}
                aria-label={`Ir para o projeto ${project.title}`}
                aria-current={activeProject === index + 1 ? "true" : undefined}
                className={twMerge(
                  "focus-visible:outline-accent-600 dark:focus-visible:outline-accent-400 h-2 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
                  activeProject === index + 1
                    ? "bg-accent-500 w-5"
                    : "bg-base-300 hover:bg-base-400 dark:bg-base-700 dark:hover:bg-base-600 w-2",
                )}
              />
            ))}
          </nav>
        ) : (
          <Stepper
            className="mt-title-content"
            numOfProjects={PROJECTS.length}
            currPage={currPage}
            setCurrPage={setCurrPage}
          />
        )}
      </div>
    </section>
  );
}

function ProjectCard({
  imageURL,
  demoURL,
  stack,
  description,
  githubURL,
  title,
  isMobile = false,
}: {
  imageURL: string;
  title: string;
  stack: string[];
  description: string;
  demoURL: string;
  githubURL: string;
  isMobile?: boolean;
}) {
  return (
    <li
      className={twMerge(
        "h-full min-w-0",
        isMobile && "w-full shrink-0 snap-start",
      )}
    >
      <Card
        as="article"
        className="group hover:shadow-base-950/5 flex h-full flex-col overflow-hidden duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-black/40"
      >
        <div className="bg-base-200 dark:bg-base-800 relative overflow-hidden">
          <img
            className="aspect-3/2 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            src={imageURL}
            alt={`Prévia do projeto ${title}`}
            loading="lazy"
            decoding="async"
          />
          <div
            className="from-base-950/25 pointer-events-none absolute inset-0 bg-linear-to-t to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
        <div className="p-card flex flex-1 flex-col">
          <h3 className="heading-3 text-base-950 mb-heading-content dark:text-base-100">
            {title}
          </h3>
          <p className="text-base-800 paragraph-2 mb-grid-default dark:text-base-300">
            {description}
          </p>

          <ul className="mb-grid-default flex flex-wrap gap-2">
            {stack.map((item) => (
              <li
                key={item}
                className="border-base-200 bg-base-100 text-base-800 hover:border-accent-300 hover:bg-accent-100 hover:text-accent-700 dark:border-base-800 dark:bg-base-900 dark:text-base-300 dark:hover:border-accent-500 dark:hover:bg-accent-900 dark:hover:text-accent-300 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-200"
              >
                {item}
              </li>
            ))}
          </ul>

          <footer className="gap-actions mt-auto grid sm:grid-cols-2">
            <LinkButton
              text="Ver Projeto"
              Icon={SquareArrowOutUpRight}
              href={demoURL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            />
            <LinkButton
              text="Código"
              Icon={CodeXml}
              variant="secondary"
              href={githubURL}
              target="_blank"
              rel="noopener noreferrer"
              className="dark:bg-base-800/80 dark:text-base-200 dark:border-accent-900 w-full"
            />
          </footer>
        </div>
      </Card>
    </li>
  );
}
