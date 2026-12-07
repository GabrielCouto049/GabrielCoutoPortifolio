import { Mail, MapPin, Phone, Send } from "lucide-react";
import Button from "./shared/Button";
import Card from "./shared/Card";
import SectionHeader from "./shared/SectionHeader";

export default function Contacts() {
  return (
    <section className="section" id="contact">
      <div
        className="container-page gap-grid-spacious grid items-center lg:grid-cols-2"
        data-reveal
      >
        <div className="flex flex-col">
          <SectionHeader
            eyebrow="Vamos conversar?"
            title="Contatos"
            id="contact-title"
            className="mb-title-content"
          />

          <p className="paragraph-2 text-ink mb-title-content max-w-[60ch]">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Temporibus
            totam libero deserunt laboriosam magnam fugiat, deleniti illo
            assumenda mollitia fuga.
          </p>

          <ul className="gap-list-item flex flex-col">
            {[
              {
                Icon: Mail,
                title: "Email",
                value: "gabrielCouto993@gmail.com",
                href: "mailto:gabrielCouto993@gmail.com",
              },
              {
                Icon: Phone,
                title: "Telefone",
                value: "+55 (51) 99641-3890",
                href: "tel:+5551996413890",
              },
              {
                Icon: MapPin,
                title: "Localização",
                value: "Camaquã-RS Brasil",
                href: undefined,
              },
            ].map((item) => {
              const { Icon, title, value, href } = item;

              return (
                <Card
                  key={title}
                  as="li"
                  className="gap-icon-text flex min-w-0 items-center p-4"
                >
                  <div className="bg-brand-surface text-brand flex size-10 shrink-0 items-center justify-center rounded-xl">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="heading-4">{title}</h3>
                    {href ? (
                      <a
                        className="link text-muted wrap-break-word"
                        href={href}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="paragraph-3 text-muted">
                        {value}
                      </p>
                    )}
                  </div>
                </Card>
              );
            })}
          </ul>
        </div>

        <form
          aria-labelledby="contact-title"
          className="border-line bg-panel gap-field p-card grid h-full w-full grid-cols-1 rounded-2xl border shadow-lg shadow-shade sm:grid-cols-2"
        >
          <label className="paragraph-2 text-body gap-field-label flex flex-col">
            Nome
            <input
              type="text"
              name="name"
              placeholder="Seu nome"
              required
              className="border-line bg-field text-ink placeholder:text-placeholder hover:border-line-hover focus:border-brand-focus focus:ring-brand-ring/60 rounded-xl border px-3 py-2.5 transition outline-none focus:ring-4"
            />
          </label>

          <label className="paragraph-2 text-body gap-field-label flex flex-col">
            Email
            <input
              type="email"
              name="email"
              placeholder="seu@email.com"
              required
              className="border-line bg-field text-ink placeholder:text-placeholder hover:border-line-hover focus:border-brand-focus focus:ring-brand-ring/60 rounded-xl border px-3 py-2.5 transition outline-none focus:ring-4"
            />
          </label>

          <label className="paragraph-2 text-body gap-field-label flex flex-col sm:col-span-2">
            Mensagem
            <textarea
              name="message"
              rows={5}
              placeholder="Como posso ajudar?"
              required
              className="border-line bg-field text-ink placeholder:text-placeholder hover:border-line-hover focus:border-brand-focus focus:ring-brand-ring/60 resize-none rounded-xl border p-3 transition outline-none focus:ring-4"
            />
          </label>

          <Button
            type="submit"
            text="Enviar Mensagem"
            Icon={Send}
            className="w-full sm:col-span-2"
          />
        </form>
      </div>
    </section>
  );
}
