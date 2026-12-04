import Card from "./shared/Card";
import SectionHeader from "./shared/SectionHeader";
import { serviceCards } from "../data/services";
import Button from "./shared/Button";
import { ArrowUpRight } from "lucide-react";

export default function Services() {
  return (
    <section className="section container-page">
      <SectionHeader
        eyebrow="Vamos trabalhar juntos"
        title="Meus serviços"
        className="mb-title-content"
      />

      <div className="gap-grid-default grid grid-cols-3">
        {serviceCards.map(({ eyebrow, features, price, subtitle, title, main }, index) => (
          <Card className={`p-card flex flex-col gap-title-content ${main && "-translate-y-6 bg-base-50 gradient-accent-strong dark:border-base-900"}`} key={index}>
            <h3 className="subheading">{eyebrow}</h3>
            <div>
              <h2 className="heading-3 mb-2">{title}</h2>
              <p className="paragraph-2 text-base-400">{subtitle}</p>
            </div>

            <div>
              <p className="subheading mb-2 text-base-300">A partir de:</p>
              <span className="heading-2">{price}</span>
            </div>
            <ul className="paragraph-2 flex flex-col gap-3">
              {features.map((feature) => (
                <li>{feature}</li>
              ))}
            </ul>

            <Button
            variant={main? "primary": "secondary"}
              text="Fazer orçamento"
              Icon={ArrowUpRight}
              className="w-full"
            />
          </Card>
        ))}
      </div>
    </section>
  );
}
