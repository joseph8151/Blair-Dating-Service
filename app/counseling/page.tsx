import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { CounselingForm } from "@/components/forms/CounselingForm";
import { counselingFaq, counselingTopics } from "@/data/counseling";

export const metadata: Metadata = {
  title: "연애 상담 — 썸·연애·이별·재회",
  description:
    "블레어데이팅 연애 상담. 썸, 연애, 이별, 재회 고민을 듣고 지금 상황을 함께 정리합니다. 소개팅과 별개로 신청하실 수 있고, 상담 내용은 비공개로 관리됩니다.",
  alternates: { canonical: "/counseling" },
  openGraph: {
    title: "연애 상담 — 썸·연애·이별·재회 | 블레어데이팅",
    description: "썸, 연애, 이별, 재회 고민을 듣고 지금 상황을 함께 정리합니다.",
    url: "/counseling",
    type: "website",
    locale: "ko_KR",
    siteName: "블레어데이팅",
    images: ["/opengraph-image.png"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: counselingFaq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function CounselingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-40">
        <Container>
          <h1>
            <span className="mb-6 block font-body text-[13px] font-normal text-ink-light">
              연애 상담 · 썸 · 연애 · 이별 · 재회
            </span>
            <span className="block max-w-3xl font-display text-[2.4rem] font-medium leading-[1.25] tracking-[-0.04em] text-ink sm:text-[3.4rem]">
              혼자 정리하기 어려운 마음을,
              <br />
              차분히 함께 봅니다.
            </span>
          </h1>
          <p className="mt-7 max-w-xl font-body text-[17px] leading-[1.85] text-ink-light">
            소개팅과 별개로 연애 고민만 상담하실 수 있습니다. 지금 상황을 듣고, 무엇을 먼저 하면
            좋을지 함께 정리합니다. 상담 내용은 비공개로 관리됩니다.
          </p>
          <a
            href="#counseling-form"
            className="mt-9 inline-flex items-center bg-accent px-8 py-4 font-body text-[15px] font-medium text-paper transition-colors hover:bg-accent-deep"
          >
            연애 상담 신청
          </a>
        </Container>
      </section>

      <section className="border-t border-line py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2">
            {counselingTopics.map((topic) => (
              <article key={topic.key} id={topic.key} className="scroll-mt-28 border-t border-ink pt-6">
                <h2 className="font-display text-[1.9rem] font-medium tracking-[-0.03em] text-ink">
                  {topic.title}
                </h2>
                <p className="mt-3 font-body text-[16px] font-medium text-ink">{topic.lead}</p>
                <p className="mt-3 font-body text-[15px] leading-[1.85] text-ink-light">{topic.body}</p>
                <p className="mt-5 font-body text-[13px] leading-[1.8] text-ink-light">
                  <span className="text-ink">상담에서 여쭙는 것</span> · {topic.asks.join(" · ")}
                </p>
                <a
                  href={`?topic=${topic.key}#counseling-form`}
                  className="mt-5 inline-block font-body text-[13px] text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
                >
                  {topic.title} 상담 신청
                </a>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="counseling-form" className="scroll-mt-20 border-t border-line bg-[#efeae3] py-20 sm:py-24">
        <Container className="max-w-3xl">
          <h2 className="font-display text-[1.9rem] font-medium tracking-[-0.03em] text-ink sm:text-[2.3rem]">
            연애 상담 신청
          </h2>
          <p className="mt-4 font-body text-[15px] leading-[1.85] text-ink-light">
            신청 내용을 확인한 뒤 남겨 주신 방법으로 연락드려 비용과 진행 방식을 안내해 드립니다.
          </p>
          <div className="mt-10 border border-line bg-cream p-6 sm:p-10">
            <Suspense fallback={null}>
              <CounselingForm />
            </Suspense>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <h2 className="font-display text-[1.9rem] font-medium tracking-[-0.03em] text-ink lg:col-span-4">
              자주 묻는 질문
            </h2>
            <dl className="border-t border-ink/80 lg:col-span-8">
              {counselingFaq.map((item) => (
                <div key={item.question} className="border-b border-line py-5">
                  <dt className="font-body text-[16px] font-medium text-ink">{item.question}</dt>
                  <dd className="mt-2 font-body text-[15px] leading-[1.85] text-ink-light">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
