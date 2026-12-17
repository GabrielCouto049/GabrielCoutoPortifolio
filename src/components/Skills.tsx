import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { twMerge } from "tailwind-merge";
import Card from "./shared/Card";
import SectionHeader from "./shared/SectionHeader";
import { SKILLSETS, type Skill, type Tab } from "../data/skills";

export default function Skills() {
  const [currTab, setCurrTab] = useState<Tab>("frontEnd");
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const currentSkills =
    SKILLSETS.find((skillSet) => skillSet.tab === currTab)?.skills ?? [];

  const updateScrollState = () => {
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 1);
    setCanNext(track.scrollLeft < maxScrollLeft - 1);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const sync = () => {
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      setCanPrev(track.scrollLeft > 1);
      setCanNext(track.scrollLeft < maxScrollLeft - 1);
    };

    track.scrollTo({ left: 0, behavior: "auto" });
    sync();

    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [currTab]);

  const scrollByPage = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const amount = track.clientWidth;
    track.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const navigationKeys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!navigationKeys.includes(event.key)) return;

    event.preventDefault();

    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % SKILLSETS.length;
    }

    if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + SKILLSETS.length) % SKILLSETS.length;
    }

    if (event.key === "Home") {
      nextIndex = 0;
    }

    if (event.key === "End") {
      nextIndex = SKILLSETS.length - 1;
    }

    const nextTab = SKILLSETS[nextIndex];
    setCurrTab(nextTab.tab);
    document.getElementById(`skills-tab-${nextTab.tab}`)?.focus();
  };

  return (
    <section className="section dark:bg-base-900" id="skills">
      <div className="container-page" data-reveal>
        <SectionHeader
          eyebrow="Minhas Ferramentas"
          title="Habilidades"
          className="mb-title-content"
        />

        <div
          role="tablist"
          aria-label="Categorias de habilidades"
          className="border-base-200 bg-base-100 dark:border-base-700 dark:bg-base-800 grid w-full grid-cols-2 gap-1 rounded-2xl border p-1 sm:inline-flex sm:w-fit sm:max-w-full sm:flex-wrap sm:rounded-full"
        >
          {SKILLSETS.map((skillSet, index) => {
            const isActive = currTab === skillSet.tab;

            return (
              <button
                key={skillSet.tab}
                id={`skills-tab-${skillSet.tab}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="skills-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setCurrTab(skillSet.tab)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={twMerge(
                  "focus-visible:outline-accent-600 dark:focus-visible:outline-accent-400 w-full cursor-pointer rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto sm:rounded-full sm:px-4",
                  isActive
                    ? "bg-base-50 text-accent-700 dark:bg-base-900 dark:text-accent-200 shadow-sm"
                    : "text-base-600 hover:bg-base-50/70 hover:text-base-900 dark:text-base-400 dark:hover:bg-base-700/70 dark:hover:text-base-100",
                )}
              >
                {skillSet.title}
              </button>
            );
          })}
        </div>

        <div className="mt-title-content">
          <div className="mb-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollByPage("prev")}
              aria-label="Tecnologias anteriores"
              disabled={!canPrev}
              className="text-base-700 hover:bg-base-100 hover:text-base-950 dark:text-base-300 dark:hover:bg-base-800 dark:hover:text-base-50 focus-visible:outline-accent-600 dark:focus-visible:outline-accent-400 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-base-200 bg-base-50 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-base-700 dark:bg-base-900"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollByPage("next")}
              aria-label="Próximas tecnologias"
              disabled={!canNext}
              className="text-base-700 hover:bg-base-100 hover:text-base-950 dark:text-base-300 dark:hover:bg-base-800 dark:hover:text-base-50 focus-visible:outline-accent-600 dark:focus-visible:outline-accent-400 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-base-200 bg-base-50 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-base-700 dark:bg-base-900"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-hidden">
            <ul
              ref={trackRef}
              id="skills-panel"
              role="tabpanel"
              aria-labelledby={`skills-tab-${currTab}`}
              onScroll={updateScrollState}
              className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {currentSkills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SkillCardProps {
  skill: Skill;
}

function SkillCard({ skill }: SkillCardProps) {
  const Icon = skill.icon;

  return (
    <Card
      as="li"
      className="group gap-icon-text dark:border-base-700 dark:bg-base-800 flex min-h-16 w-[calc((100%-1rem)/2)] shrink-0 snap-start flex-col items-center justify-center px-4 py-5 sm:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-5rem)/6)]"
    >
      <span>
        {typeof Icon === "string" ? (
          <img
            src={Icon}
            alt=""
            aria-hidden="true"
            className="size-8 object-contain"
            loading="lazy"
          />
        ) : Icon ? (
          <Icon size={20} aria-hidden="true" />
        ) : (
          <span
            aria-hidden="true"
            className="gradient-accent-soft size-2.5 rounded-full"
          />
        )}
      </span>

      <span className="paragraph-3 text-base-800 dark:text-base-100 min-w-0 text-center">
        {skill.name}
      </span>
    </Card>
  );
}
