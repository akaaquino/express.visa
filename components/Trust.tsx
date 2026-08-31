import { trustProfile } from "@/config/site";
import Reveal from "./Reveal";

export default function Trust() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <h2 className="max-w-2xl font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Quem está por trás do seu atendimento?
          </h2>
        </Reveal>

        <Reveal className="mt-12">
          <div className="flex flex-col items-start gap-8 rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-dashed border-border bg-bg text-center text-[12px] text-muted">
              {trustProfile.photoPlaceholder}
            </div>

            <div>
              <p className="font-display text-lg font-semibold text-navy">
                {trustProfile.name}
              </p>
              <p className="mt-0.5 text-[13.5px] text-blue">
                {trustProfile.role}
              </p>
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink/75">
                {trustProfile.bio}
              </p>
              <a
                href={trustProfile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-[13px] text-muted hover:text-navy"
              >
                Instagram: {trustProfile.instagramHandle}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
