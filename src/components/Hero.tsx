import { Download, Phone } from "lucide-react";
import Button from "./shared/Button";

export default function Hero() {
  return (
    <section
      className="hero-surface relative flex min-h-[calc(100svh-3.5rem)] items-center py-10 sm:min-h-[calc(100svh-4rem)] sm:py-16 lg:py-20"
      id="home"
    >
      <div className="container-page relative">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="sm:gap-title-content flex max-w-3xl flex-col gap-6">
            <header>
              <h1 className="heading-1">
                Gabriel
                <span className="text-gradient-accent-strong"> Couto</span>
              </h1>
              <p className="heading-2 text-gradient-accent-soft">
                Desenvolvedor Front-End
              </p>
            </header>
            <p className="paragraph-1 text-body max-w-[60ch]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque
              esse accusantium eum praesentium exercitationem omnis deserunt
              porro, dolorum, laudantium saepe fugit, facere quis quibusdam eos.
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

          <div
            className="hidden justify-self-end lg:block"
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 560 560"
              fill="none"
              role="presentation"
              className="w-full max-w-[460px]"
            >
              <defs>
                <linearGradient
                  id="hero-aurora"
                  x1="120"
                  y1="120"
                  x2="440"
                  y2="440"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="var(--color-accent-300)" />
                  <stop offset="0.5" stopColor="var(--color-accent-500)" />
                  <stop offset="1" stopColor="var(--color-accent-700)" />
                </linearGradient>
                <radialGradient id="hero-glow" cx="0.5" cy="0.5" r="0.5">
                  <stop
                    offset="0"
                    stopColor="var(--color-accent-400)"
                    stopOpacity="0.45"
                  />
                  <stop
                    offset="1"
                    stopColor="var(--color-accent-400)"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>

              <circle cx="280" cy="280" r="230" fill="url(#hero-glow)" />

              <ellipse
                cx="280"
                cy="280"
                rx="238"
                ry="118"
                transform="rotate(-22 280 280)"
                stroke="url(#hero-aurora)"
                strokeOpacity="0.35"
                strokeWidth="1.5"
              />
              <ellipse
                cx="280"
                cy="280"
                rx="238"
                ry="118"
                transform="rotate(38 280 280)"
                stroke="url(#hero-aurora)"
                strokeOpacity="0.2"
                strokeWidth="1.5"
              />
              <ellipse
                cx="280"
                cy="280"
                rx="180"
                ry="180"
                stroke="var(--color-accent-500)"
                strokeOpacity="0.15"
                strokeWidth="1.5"
              />

              <circle cx="86" cy="176" r="6" fill="var(--color-accent-400)" />
              <circle cx="474" cy="384" r="4" fill="var(--color-accent-300)" />
              <circle cx="440" cy="120" r="3" fill="var(--color-accent-500)" />
              <circle cx="150" cy="410" r="3" fill="var(--color-accent-600)" />

              <g
                stroke="url(#hero-aurora)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M232 236 L196 280 L232 324" />
                <path d="M296 226 L264 334" />
                <path d="M328 236 L364 280 L328 324" />
              </g>

              <path
                d="M280 138 c3 22 11 30 33 33 c-22 3 -30 11 -33 33 c-3 -22 -11 -30 -33 -33 c22 -3 30 -11 33 -33z"
                fill="var(--color-accent-400)"
                fillOpacity="0.8"
              />
              <path
                d="M418 300 c2 12 6 16 18 18 c-12 2 -16 6 -18 18 c-2 -12 -6 -16 -18 -18 c12 -2 16 -6 18 -18z"
                fill="var(--color-accent-300)"
                fillOpacity="0.7"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
