"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  TextField,
  TextareaField,
  RadioGroup,
  ConsentCheckbox,
} from "@/components/forms/FormField";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { Button } from "@/components/ui/Button";
import { isRequired, isValidEmail, isValidPhone } from "@/lib/validation";
import { submitCounselingRequest } from "@/lib/submitForm";
import { trackEvent } from "@/lib/analytics";

// Relationship counseling request. Submissions are delivered by email through
// the same Formspree form as the other forms, under their own subject line.
type FormState = {
  name: string;
  phone: string;
  email: string;
  topic: string;
  situation: string;
  contactMethod: string;
  contactTime: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  topic: "",
  situation: "",
  contactMethod: "phone",
  contactTime: "",
};

const topicOptions = [
  { value: "some", label: "썸" },
  { value: "dating", label: "연애" },
  { value: "breakup", label: "이별" },
  { value: "reunion", label: "재회" },
  { value: "other", label: "기타" },
];

const contactMethodOptions = [
  { value: "phone", label: "전화" },
  { value: "sms", label: "문자" },
  { value: "email", label: "이메일" },
];

const contactTimeOptions = [
  { value: "weekday_day", label: "평일 낮" },
  { value: "weekday_evening", label: "평일 저녁" },
  { value: "weekend", label: "주말" },
  { value: "any", label: "언제든 괜찮음" },
];

type Errors = Partial<Record<keyof FormState | "consent", string>>;

export function CounselingForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(initialState);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const topic = searchParams.get("topic");
    if (topic && topicOptions.some((o) => o.value === topic)) {
      setForm((prev) => ({ ...prev, topic }));
    }
  }, [searchParams]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!isRequired(form.name)) next.name = "이름을 입력해주세요.";
    if (!isValidPhone(form.phone)) next.phone = "휴대폰 번호를 정확히 입력해주세요.";
    if (form.contactMethod === "email" && !isValidEmail(form.email))
      next.email = "이메일로 답변받으시려면 이메일을 입력해주세요.";
    else if (form.email && !isValidEmail(form.email)) next.email = "이메일을 정확히 입력해주세요.";
    if (!isRequired(form.topic)) next.topic = "상담 주제를 선택해주세요.";
    if (!isRequired(form.situation)) next.situation = "지금 상황을 간단히 적어주세요.";
    if (!consent) next.consent = "개인정보 수집 및 이용에 동의해주세요.";
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setTimeout(() => {
        document
          .querySelector("[data-field-error]")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    if (form.email) data.append("_replyto", form.email);

    const result = await submitCounselingRequest(data);
    setSubmitting(false);
    if (result.ok) {
      trackEvent("counseling_form_submit", { topic: form.topic });
      setSubmitted(true);
    } else {
      setSubmitError(result.error);
    }
  }

  if (submitted) {
    return (
      <FormSuccess
        title="상담 신청이 접수되었습니다."
        description="내용을 확인한 뒤 남겨 주신 방법으로 연락드립니다."
        actions={
          <Button href="/" variant="ghost" size="md">
            홈으로
          </Button>
        }
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
      <RadioGroup
        legend="상담 주제"
        name="topic"
        required
        value={form.topic}
        onChange={(v) => update("topic", v)}
        options={topicOptions}
        error={errors.topic}
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <TextField
          label="이름"
          name="name"
          required
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          error={errors.name}
        />
        <TextField
          label="휴대폰 번호"
          name="phone"
          type="tel"
          required
          placeholder="010-0000-0000"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          error={errors.phone}
        />
        <TextField
          label="이메일"
          name="email"
          type="email"
          placeholder="이메일로 답변받으실 때 입력"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          error={errors.email}
        />
        <RadioGroup
          legend="연락받을 방법"
          name="contactMethod"
          value={form.contactMethod}
          onChange={(v) => update("contactMethod", v)}
          options={contactMethodOptions}
        />
      </div>
      <RadioGroup
        legend="연락 가능한 시간대"
        name="contactTime"
        value={form.contactTime}
        onChange={(v) => update("contactTime", v)}
        options={contactTimeOptions}
      />
      <TextareaField
        label="지금 상황"
        name="situation"
        required
        placeholder="편하게 적어 주세요. 길지 않아도 괜찮습니다."
        value={form.situation}
        onChange={(e) => update("situation", e.target.value)}
        error={errors.situation}
      />
      <ConsentCheckbox
        checked={consent}
        onChange={setConsent}
        error={errors.consent}
        label="개인정보 수집 및 이용에 동의합니다. 상담 내용은 비공개로 관리되며, 상담 목적 외에는 사용되지 않습니다."
      />
      {submitError ? <p className="font-body text-sm text-blush-soft">{submitError}</p> : null}
      <Button type="submit" size="lg" disabled={submitting} className="self-start">
        {submitting ? "보내는 중..." : "연애 상담 신청"}
      </Button>
    </form>
  );
}
