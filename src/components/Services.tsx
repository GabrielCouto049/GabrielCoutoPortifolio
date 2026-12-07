import { ArrowUpRight, Check } from "lucide-react";

import Card from "./shared/Card";
import CornerMarks from "./shared/graphics/CornerMarks";
import SectionHeader from "./shared/SectionHeader";
import Button from "./shared/Button";
import { serviceCards } from "../data/services";

export default function Services() {
  return (
    <section className="section bg-base-100 dark:bg-black" id="services">
      <div className="container-page" data-reveal>
        <SectionHeader
          eyebrow="Vamos trabalhar juntos"
          title="Meus serviços"
          className="mb-title-content"
        />

        <ul className="gap-grid-default grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map(
            ({ eyebrow, features, price, subtitle, title, main }) => (
              <Card
                as="li"
                key={title}
                className={`group p-card gap-title-content relative flex h-full flex-col rounded-2xl border transition-all duration-300 ${
                  main
                    ? "border-accent-300 dark:border-accent-800 shadow-accent-500/10 dark:bg-base-950 dark:shadow-accent-400/5 bg-white shadow-lg"
                    : "border-base-200 bg-base-50 hover:border-base-300 dark:border-base-800 dark:bg-base-950 dark:hover:border-base-700 hover:shadow-md"
                }`}
              >
                <CornerMarks className="inset-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="subheading text-accent-700 dark:text-accent-400">
                    {eyebrow}
                  </h3>
                </div>

                <div>
                  <h2
                    className={`heading-3 mb-1 ${
                      main
                        ? "text-accent-700 dark:text-accent-400"
                        : "text-base-950 dark:text-base-100"
                    }`}
                  >
                    {title}
                  </h2>

                  <p className="paragraph-2 text-base-600 dark:text-base-400">
                    {subtitle}
                  </p>
                </div>

                <div>
                  <p className="subheading text-base-600 dark:text-base-400 mb-2">
                    A partir de:
                  </p>

                  <span
                    className={`value ${
                      main
                        ? "text-accent-700 dark:text-accent-400"
                        : "text-base-950 dark:text-base-100"
                    }`}
                  >
                    {typeof price === "number"
                      ? new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(price)
                      : price}
                  </span>
                </div>

                <ul className="paragraph-2 text-base-700 gap-list-item dark:text-base-300 flex flex-col">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="gap-icon-text flex items-start"
                    >
                      <Check
                        size={16}
                        strokeWidth={2.5}
                        aria-hidden="true"
                        className="text-accent-600 dark:text-accent-400 mt-0.5 shrink-0"
                      />

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={main ? "primary" : "secondary"}
                  text="Ver mais"
                  Icon={ArrowUpRight}
                  className="mt-auto w-full"
                />
              </Card>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
