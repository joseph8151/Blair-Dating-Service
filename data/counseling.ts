// Relationship counseling (separate from matchmaking). Keep every line modest:
// no promised outcomes, especially for 재회.
export type CounselingTopic = {
  key: "some" | "dating" | "breakup" | "reunion";
  title: string;
  lead: string;
  body: string;
  asks: string[];
};

export const counselingTopics: CounselingTopic[] = [
  {
    key: "some",
    title: "썸",
    lead: "관계가 어디쯤인지 모르겠을 때.",
    body: "연락이 오가는 흐름, 만남의 간격, 다음에 무엇을 말할지까지 지금 상황을 함께 정리합니다.",
    asks: ["처음 알게 된 계기와 지금까지의 흐름", "연락과 만남의 빈도", "망설여지는 부분"],
  },
  {
    key: "dating",
    title: "연애",
    lead: "만나고 있지만 자꾸 같은 문제로 부딪힐 때.",
    body: "반복되는 다툼, 대화 방식, 결혼 이야기를 꺼낼 시점처럼 두 사람 사이의 고민을 듣고 정리합니다.",
    asks: ["만난 기간과 지금의 관계", "자주 부딪히는 일", "바라는 관계의 모습"],
  },
  {
    key: "breakup",
    title: "이별",
    lead: "헤어질지 고민 중이거나, 막 헤어졌을 때.",
    body: "이별을 결정하기 전의 고민도, 헤어진 뒤 마음을 정리하는 과정도 이야기할 수 있습니다.",
    asks: ["지금 어떤 상황인지", "가장 마음에 걸리는 것", "앞으로 어떻게 하고 싶은지"],
  },
  {
    key: "reunion",
    title: "재회",
    lead: "다시 연락해도 될지 고민될 때.",
    body: "헤어진 이유와 지금의 상황을 함께 보고, 다시 만나려면 무엇이 달라져야 하는지 정리합니다. 결과를 약속드리지는 않습니다.",
    asks: ["헤어진 시기와 이유", "헤어진 뒤의 연락 여부", "다시 만나고 싶은 이유"],
  },
];

export const counselingFaq = [
  {
    question: "소개팅을 이용하지 않아도 연애 상담만 받을 수 있나요?",
    answer: "네. 연애 상담은 소개팅과 별개로 신청하실 수 있습니다.",
  },
  {
    question: "상담 내용이 다른 사람에게 알려지나요?",
    answer: "아니요. 상담 내용은 비공개로 관리하며, 상담 목적 외에는 사용하지 않습니다.",
  },
  {
    question: "비용과 진행 방식은 어떻게 되나요?",
    answer: "신청 내용을 확인한 뒤 연락드려 비용과 진행 방식을 안내해 드립니다.",
  },
  // TODO(owner): 상담 비용, 1회 상담 시간, 진행 방법(전화/대면/카카오톡), 상담자 정보를 알려 주시면 추가합니다.
];
