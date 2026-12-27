"use client";

import { certificates, communities, type Credential } from "@/data/credentials";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Container } from "./ui/Container";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

function CredentialList({ title, items }: { title: string; items: Credential[] }) {
  const { l } = useLanguage();
  return (
    <SpotlightCard className="h-full p-6 sm:p-7">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <ul className="mt-4 divide-y divide-white/[0.06]">
        {items.map((item) => (
          <li key={item.title.tr} className="py-3">
            <p className="text-sm text-zinc-200">{l(item.title)}</p>
            <p className="mt-1 font-mono text-xs text-zinc-400">{l(item.detail)}</p>
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}

export function Credentials() {
  const { t } = useLanguage();
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-title"
      className="py-24 sm:py-28 lg:py-32"
    >
      <Container>
        <SectionHeading
          id="credentials-title"
          index="04"
          eyebrow={t.credentials.eyebrow}
          title={t.credentials.title}
          description={t.credentials.description}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <CredentialList title={t.credentials.certificates} items={certificates} />
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <CredentialList title={t.credentials.communities} items={communities} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
