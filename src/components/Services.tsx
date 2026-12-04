import { ArrowUpRight, Check } from "lucide-react";
import Card from "./shared/Card";
import SectionHeader from "./shared/SectionHeader";
import Button from "./shared/Button";
import { serviceCards } from "../data/services";

export default function Services() {
  return (
    <section className="section" id="services">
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
                className={`p-card gap-title-content flex h-full flex-col ${
                  main
                    ? "border-accent-300 bg-accent-50/50 shadow-sm dark:border-accent-600 dark:bg-accent-950/30"
                    : ""
                }`}
              >
                <div className="gap-2 flex flex-wrap items-center justify-between">
                  <h3 className="subheading text-accent-700 dark:text-accent-400">
                    {eyebrow}
                  </h3>
                  {main && (
                    <span className="subheading text-accent-800 dark:text-accent-200 bg-accent-100 dark:bg-accent-900/50 w-fit rounded-full px-2.5 py-1">
                      Mais popular
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="heading-3 text-base-950 mb-1 dark:text-base-100">
                    {title}
                  </h2>
                  <p className="paragraph-2 text-base-600 dark:text-base-400">
                    {subtitle}
                  </p>
                </div>

                <div>
                  <p className="subheading text-base-500 mb-2 dark:text-base-400">
                    A partir de:
                  </p>
                  <span className="heading-3 text-base-950 dark:text-base-100">
                    {price}
                  </span>
                </div>

                <ul className="paragraph-2 text-base-700 gap-list-item flex flex-col dark:text-base-300">
                  {features.map((feature) => (
                    <li key={feature} className="gap-icon-text flex items-start">
                      <Check
                        size={16}
                        strokeWidth={2.5}
                        aria-hidden="true"
                        className="text-accent-600 mt-0.5 shrink-0 dark:text-accent-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={main ? "primary" : "secondary"}
                  text="Fazer orçamento"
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
