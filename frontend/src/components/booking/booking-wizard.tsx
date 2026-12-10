"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleCheckBig, Pencil, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsAppEnquiryLink } from "@/components/whatsapp/whatsapp-button";
import { categoryName, getCategory } from "@/content/categories";
import { getPackage } from "@/content/packages";
import type { CategorySlug } from "@/content/types";
import { formatDateKey, formatTime } from "@/lib/format";
import { cn, omitKey } from "@/lib/utils";
import { customerDetailsSchema, fieldErrors } from "@/lib/validation";
import { getBookingService, type BookingResult } from "@/services/booking";

import { BookingSummary, type BookingDraft } from "./booking-summary";
import { CategoryStep, DateStep, DetailsStep, PackageStep, TimeStep, type DetailsValues } from "./steps";

const STEPS = ["Category", "Package", "Date", "Time", "Your details", "Review"] as const;
/** Step 7 ("Submit") is the request itself; it is shown in the progress bar and completed by the submit button. */
const PROGRESS_LABELS = [...STEPS, "Submit"] as const;
const STEP_TITLES = [
  "What would you like to photograph?",
  "Choose your package",
  "Pick a preferred date",
  "Choose a start time",
  "Your contact details",
  "Review your booking request",
];

const EMPTY_DETAILS: DetailsValues = {
  fullName: "",
  email: "",
  phone: "",
  babyAge: "",
  notes: "",
  consent: false,
};

type SubmitState = { status: "idle" } | { status: "submitting" } | { status: "done"; result: BookingResult };

export function BookingWizard() {
  const params = useSearchParams();
  const [draft, setDraft] = useState<BookingDraft>(() => {
    const category = getCategory(params.get("category") ?? "")?.slug ?? null;
    const pkg = getPackage(params.get("package") ?? "");
    return { category, packageId: pkg && pkg.category === category ? pkg.id : null, date: null, time: null };
  });
  const [step, setStep] = useState(() => (draft.packageId ? 2 : draft.category ? 1 : 0));
  const [details, setDetails] = useState<DetailsValues>(EMPTY_DETAILS);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [stepError, setStepError] = useState<string | null>(null);
  const [submit, setSubmit] = useState<SubmitState>({ status: "idle" });
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, submit.status]);

  const update = (patch: Partial<BookingDraft>) => {
    setStepError(null);
    setDraft((d) => ({ ...d, ...patch }));
  };

  const validateStep = (): boolean => {
    const messages = [
      !draft.category && "Please choose a photography category.",
      !draft.packageId && "Please choose a package.",
      !draft.date && "Please choose a date.",
      !draft.time && "Please choose an available time.",
    ];
    if (step <= 3 && messages[step]) {
      setStepError(messages[step] as string);
      return false;
    }
    if (step === 4) {
      const parsed = customerDetailsSchema.safeParse(details);
      if (!parsed.success) {
        setErrors(fieldErrors(parsed.error));
        setStepError("Please correct the highlighted fields.");
        return false;
      }
      setErrors({});
    }
    return true;
  };

  const next = () => {
    if (validateStep()) {
      setStepError(null);
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
    }
  };
  const back = () => {
    setStepError(null);
    setStep((s) => Math.max(s - 1, 0));
  };

  const submitBooking = async () => {
    const parsed = customerDetailsSchema.safeParse(details);
    if (!parsed.success || !draft.category || !draft.packageId || !draft.date || !draft.time) {
      setStep(4);
      return;
    }
    setSubmit({ status: "submitting" });
    try {
      const result = await getBookingService().submitBooking({
        category: draft.category,
        packageId: draft.packageId,
        date: draft.date,
        time: draft.time,
        customer: parsed.data,
      });
      setSubmit({ status: "done", result });
    } catch {
      setSubmit({
        status: "done",
        result: { ok: false, code: "network", message: "We couldn't reach the booking service." },
      });
    }
  };

  if (submit.status === "done") {
    return (
      <BookingOutcome
        result={submit.result}
        draft={draft}
        headingRef={headingRef}
        onRetry={() => {
          const slotTaken = !submit.result.ok && submit.result.code === "slot_unavailable";
          if (slotTaken) update({ time: null });
          setSubmit({ status: "idle" });
          setStep(slotTaken ? 3 : 5);
        }}
      />
    );
  }

  const pkg = draft.packageId ? getPackage(draft.packageId) : undefined;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
      <div className="min-w-0">
        <ol className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Booking progress">
          {PROGRESS_LABELS.map((label, i) => (
            <li
              key={label}
              className="flex shrink-0 items-center gap-2"
              aria-current={i === step ? "step" : undefined}
            >
              <span
                className={cn(
                  "flex size-7 items-center justify-center rounded-full border text-xs font-medium",
                  i < step && "border-primary bg-primary text-primary-foreground",
                  i === step && "border-primary text-primary",
                  i > step && "border-border text-muted-foreground",
                )}
              >
                {i < step ? <Check aria-hidden className="size-3.5" /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-sm",
                  i === step ? "font-medium" : "hidden text-muted-foreground sm:inline",
                )}
              >
                {label}
              </span>
              {i < PROGRESS_LABELS.length - 1 ? (
                <span aria-hidden className="mx-1 hidden h-px w-6 bg-border sm:block" />
              ) : null}
            </li>
          ))}
        </ol>

        <p className="text-sm text-muted-foreground">
          Step {step + 1} of {PROGRESS_LABELS.length}
        </p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 text-3xl outline-none sm:text-4xl"
          data-testid="step-title"
        >
          {STEP_TITLES[step]}
        </h2>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="mt-8"
          >
            {step === 0 ? (
              <CategoryStep
                value={draft.category}
                onChange={(category) => update({ category, packageId: null, time: null })}
              />
            ) : null}
            {step === 1 && draft.category ? (
              <PackageStep
                category={draft.category}
                value={draft.packageId}
                onChange={(packageId) => update({ packageId, time: null })}
              />
            ) : null}
            {step === 2 ? (
              <DateStep value={draft.date} onChange={(date) => update({ date, time: null })} />
            ) : null}
            {step === 3 && draft.date && draft.packageId ? (
              <TimeStep
                date={draft.date}
                packageId={draft.packageId}
                value={draft.time}
                onChange={(time) => update({ time })}
              />
            ) : null}
            {step === 4 ? (
              <DetailsStep
                values={details}
                errors={errors}
                onChange={(key, value) => {
                  setDetails((d) => ({ ...d, [key]: value }));
                  if (errors[key]) setErrors((e) => omitKey(e, key));
                }}
              />
            ) : null}
            {step === 5 ? <ReviewStep draft={draft} details={details} onEdit={setStep} /> : null}
          </motion.div>
        </AnimatePresence>

        {stepError ? (
          <p
            role="alert"
            className="mt-6 flex items-center gap-2 text-sm font-medium text-destructive"
            data-testid="step-error"
          >
            <TriangleAlert aria-hidden className="size-4" />
            {stepError}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <Button variant="ghost" onClick={back} disabled={step === 0 || submit.status === "submitting"}>
            Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button onClick={next} size="lg" data-testid="next-step">
              Continue
            </Button>
          ) : (
            <Button
              onClick={submitBooking}
              size="lg"
              disabled={submit.status === "submitting"}
              data-testid="submit-booking"
            >
              {submit.status === "submitting" ? (
                <>
                  <span
                    aria-hidden
                    className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                  />
                  Sending request…
                </>
              ) : (
                "Send booking request"
              )}
            </Button>
          )}
        </div>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Booking summary">
        <BookingSummary draft={draft} />
        {pkg ? (
          <WhatsAppEnquiryLink
            className="mt-4"
            context={{ category: categoryName(pkg.category), packageName: pkg.name, page: "Booking" }}
          >
            Questions first? Ask on WhatsApp
          </WhatsAppEnquiryLink>
        ) : null}
      </aside>
    </div>
  );
}

function ReviewStep({
  draft,
  details,
  onEdit,
}: {
  draft: BookingDraft;
  details: DetailsValues;
  onEdit: (step: number) => void;
}) {
  const pkg = draft.packageId ? getPackage(draft.packageId) : undefined;
  const rows: { label: string; value: string; step: number }[] = [
    { label: "Session", value: draft.category ? categoryName(draft.category as CategorySlug) : "", step: 0 },
    { label: "Package", value: pkg?.name ?? "", step: 1 },
    { label: "Date", value: draft.date ? formatDateKey(draft.date) : "", step: 2 },
    { label: "Time", value: draft.time ? `${formatTime(draft.time)} IST` : "", step: 3 },
    { label: "Name", value: details.fullName, step: 4 },
    { label: "Email", value: details.email, step: 4 },
    { label: "Mobile", value: details.phone, step: 4 },
    ...(details.babyAge ? [{ label: "Baby's age / due date", value: details.babyAge, step: 4 }] : []),
    ...(details.notes ? [{ label: "Notes", value: details.notes, step: 4 }] : []),
  ];
  return (
    <div className="flex flex-col gap-6" data-testid="review-step">
      <dl className="divide-y divide-border rounded-theme-lg border border-border bg-card">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
              <dt className="text-sm text-muted-foreground">{row.label}</dt>
              <dd className="mt-0.5 break-words">{row.value}</dd>
            </div>
            <button
              type="button"
              onClick={() => onEdit(row.step)}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm text-primary hover:underline"
              aria-label={`Edit ${row.label.toLowerCase()}`}
            >
              <Pencil aria-hidden className="size-3.5" /> Edit
            </button>
          </div>
        ))}
      </dl>
      <p
        className="rounded-theme border border-dashed border-foreground/30 p-4 text-sm"
        data-testid="demo-booking-note"
      >
        <strong className="font-medium">Demo booking mode:</strong> this preview does not send or store your
        request. Online booking connects to the studio&apos;s system in a later release.
      </p>
    </div>
  );
}

function BookingOutcome({
  result,
  draft,
  headingRef,
  onRetry,
}: {
  result: BookingResult;
  draft: BookingDraft;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRetry: () => void;
}) {
  const pkg = draft.packageId ? getPackage(draft.packageId) : undefined;

  if (!result.ok) {
    return (
      <div
        className="mx-auto flex max-w-xl flex-col items-center gap-5 text-center"
        role="alert"
        data-testid="booking-error"
      >
        <TriangleAlert aria-hidden className="size-12 text-destructive" />
        <h2 ref={headingRef} tabIndex={-1} className="text-4xl outline-none">
          We couldn&apos;t send your request
        </h2>
        <p className="text-muted-foreground">{result.message}</p>
        <Button onClick={onRetry}>
          {result.code === "slot_unavailable" ? "Choose another time" : "Try again"}
        </Button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center"
      data-testid="booking-success"
    >
      <p className="text-sm text-muted-foreground">Step 7 of 7: request submitted</p>
      <CircleCheckBig aria-hidden className="size-14 text-success" />
      <h2 ref={headingRef} tabIndex={-1} className="text-4xl outline-none sm:text-5xl">
        Thank you! Your request is ready
      </h2>
      <p className="text-lg text-muted-foreground">
        {pkg?.name} on {draft.date ? formatDateKey(draft.date) : ""} at{" "}
        {draft.time ? formatTime(draft.time) : ""} IST.
        <br />
        Reference <span className="font-medium text-foreground">{result.reference}</span>
      </p>
      {result.mode === "demo" ? (
        <p
          className="rounded-theme border border-dashed border-foreground/30 bg-card p-5 text-sm"
          data-testid="demo-success-note"
        >
          <strong className="font-medium">This is a demo.</strong> Your request was validated in the browser
          but was <strong className="font-medium">not sent to the studio and not stored</strong>. No
          confirmation email will be sent.
        </p>
      ) : (
        <p className="text-muted-foreground">
          The studio will review your request and confirm by email. A slot is reserved only once confirmed.
        </p>
      )}
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild variant="outline">
          <Link href="/">Back to home</Link>
        </Button>
        <Button asChild>
          <Link href="/gallery">Explore the gallery</Link>
        </Button>
      </div>
    </motion.div>
  );
}
