import { ArrowUpRight, Check } from "lucide-react";

import Card from "./shared/Card";
import SectionHeader from "./shared/SectionHeader";
import Button from "./shared/Button";
import { serviceCards } from "../data/services";

export default function Services() {
  return (
    <section className="section bg-surface-deep" id="services">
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
                className={`p-card gap-title-content relative flex h-full flex-col rounded-2xl border transition-all duration-300 ${
                  main
                    ? "border-brand-line bg-canvas shadow-lg shadow-shade"
                    : "border-line bg-canvas hover:border-line-strong hover:shadow-md"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="subheading text-brand">
                    {eyebrow}
                  </h3>
                </div>

                <div>
                  <h2
                    className={`heading-3 mb-1 ${
                      main ? "text-brand" : "text-ink"
                    }`}
                  >
                    {title}
                  </h2>

                  <p className="paragraph-2 text-subtle">
                    {subtitle}
                  </p>
                </div>

                <div>
                  <p className="subheading text-subtle mb-2">
                    A partir de:
                  </p>

                  <span
                    className={`value ${
                      main ? "text-brand" : "text-ink"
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

                <ul className="paragraph-2 text-muted gap-list-item flex flex-col">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="gap-icon-text flex items-start"
                    >
                      <Check
                        size={16}
                        strokeWidth={2.5}
                        aria-hidden="true"
                        className="text-brand-icon mt-0.5 shrink-0"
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
