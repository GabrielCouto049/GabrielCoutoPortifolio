import { Download, Phone } from "lucide-react";
import Button from "./shared/Button";
import HeroLines from "./shared/graphics/HeroLines";
import CornerMarks from "./shared/graphics/CornerMarks";

export default function Hero() {
  return (
    <section
      className="hero-surface relative flex min-h-[calc(100svh-3.5rem)] items-center py-10 sm:min-h-[calc(100svh-4rem)] sm:py-16 lg:py-20"
      id="home"
    >
      <div className="grid-backdrop" aria-hidden="true" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 items-center justify-end overflow-hidden pr-4 md:flex lg:pr-12"
      >
        <HeroLines className="text-accent-600 dark:text-accent-400 w-[clamp(320px,38vw,520px)]" />
      </div>

      <div className="container-page relative">
        <div className="sm:gap-title-content relative flex max-w-3xl flex-col gap-6">
          <CornerMarks className="-inset-3 hidden md:block" />
          <header>
            <h1 className="heading-1">
              Gabriel
              <span className="text-gradient-accent-strong"> Couto</span>
            </h1>
            <p className="heading-2 text-gradient-accent-soft">
              Desenvolvedor Front-End
            </p>
          </header>
          <p className="paragraph-1 text-base-800 dark:text-base-200 max-w-[60ch]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque esse
            accusantium eum praesentium exercitationem omnis deserunt porro,
            dolorum, laudantium saepe fugit, facere quis quibusdam eos.
          </p>
          <div className="gap-actions grid grid-cols-1 sm:flex sm:flex-wrap">
            <Button
              text="Baixar Currículo"
              Icon={Download}
              className="w-full sm:w-auto"
            />
            <Button
              text="Entrar em Contato"
              Icon={Phone}
              variant="secondary"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
