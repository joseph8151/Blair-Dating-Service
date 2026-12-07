import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { counselingTopics } from "@/data/counseling";

// Home teaser for the relationship counseling service.
export function Counseling() {
  return (
    <section id="counseling" className="border-t border-line py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-[1.8rem] font-medium leading-[1.35] tracking-[-0.03em] text-ink sm:text-[2.35rem]">
              소개팅 말고,
              <br />
              연애 상담도 합니다
            </h2>
            <p className="mt-5 font-body text-[15px] leading-[1.85] text-ink-light">
              썸, 연애, 이별, 재회. 혼자 정리하기 어려운 고민을 듣고 지금 상황을 함께 봅니다. 소개팅과
              별개로 신청하실 수 있습니다.
            </p>
            <Link
              href="/counseling"
              className="mt-8 inline-block font-body text-sm font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
            >
              연애 상담 알아보기
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:col-span-8">
            {counselingTopics.map((topic) => (
              <Link
                key={topic.key}
                href={`/counseling#${topic.key}`}
                className="group flex flex-col bg-paper p-7 transition-colors hover:bg-[#efeae3] sm:p-8"
              >
                <span className="font-display text-[1.6rem] font-medium tracking-[-0.02em] text-ink">
                  {topic.title}
                </span>
                <span className="mt-3 font-body text-[15px] leading-[1.75] text-ink-light">{topic.lead}</span>
                <span className="mt-6 font-body text-[13px] text-accent opacity-70 transition-opacity group-hover:opacity-100">
                  자세히 보기 →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
