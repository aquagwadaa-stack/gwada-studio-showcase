import { ChevronDown } from "lucide-react";
import { reveal } from "@/components/site/Motion";
import { useT } from "@/lib/langue";

export type FaqItem = { question: string; answer: string };

export function FaqSection({ items, title }: { items: FaqItem[]; title?: string }) {
  const t = useT();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="mx-auto max-w-[860px]">
        <h2
          {...reveal()}
          className="font-display text-[clamp(1.9rem,3.2vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.04em]"
        >
          {title ?? t("Vos questions", "Your questions")}
        </h2>
        <div className="mt-8 grid gap-3">
          {items.map((item, index) => (
            <details
              key={item.question}
              {...reveal(index % 4)}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold">
                {item.question}
                <ChevronDown className="h-4 w-4 shrink-0 text-[#54d7c8] transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-white/62">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
