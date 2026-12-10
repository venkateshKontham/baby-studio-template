"use client";

import { useEffect, useState } from "react";
import { AlertCircle, Info } from "lucide-react";

import { Spinner } from "@/components/feedback/feedback";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import { categories } from "@/content/categories";
import { packagesForCategory, PRICES_ARE_DEMO } from "@/content/packages";
import type { CategorySlug } from "@/content/types";
import { formatDuration, formatPrice, formatTime } from "@/lib/format";
import { bookingConfig } from "@/config/booking";
import { bookingWindow, isBookableDate } from "@/services/booking/availability";
import { getBookingService, type TimeSlot } from "@/services/booking";
import Link from "next/link";

import { Calendar } from "./calendar";
import { ChoiceCard } from "./choice-card";

/* ---------- Step 1: category ---------- */
export function CategoryStep({
  value,
  onChange,
}: {
  value: CategorySlug | null;
  onChange: (v: CategorySlug) => void;
}) {
  return (
    <fieldset className="grid gap-4 sm:grid-cols-2">
      <legend className="sr-only">Photography category</legend>
      {categories.map((c) => (
        <ChoiceCard
          key={c.slug}
          name="category"
          value={c.slug}
          checked={value === c.slug}
          onChange={() => onChange(c.slug)}
          testId={`choice-category-${c.slug}`}
        >
          <span className="block font-display text-2xl">{c.shortName}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{c.summary}</span>
          <span className="mt-3 block text-xs font-medium text-primary">{c.idealAge}</span>
        </ChoiceCard>
      ))}
    </fieldset>
  );
}

/* ---------- Step 2: package ---------- */
export function PackageStep({
  category,
  value,
  onChange,
}: {
  category: CategorySlug;
  value: string | null;
  onChange: (v: string) => void;
}) {
  const options = packagesForCategory(category);
  return (
    <fieldset className="grid gap-4">
      <legend className="sr-only">Package</legend>
      {options.map((p) => (
        <ChoiceCard
          key={p.id}
          name="package"
          value={p.id}
          checked={value === p.id}
          onChange={onChange}
          testId={`choice-package-${p.id}`}
        >
          <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <span className="font-display text-2xl">{p.name}</span>
            <span className="font-display text-xl">
              {formatPrice(p.price)}
              {PRICES_ARE_DEMO ? (
                <span className="ml-2 font-sans text-xs text-muted-foreground">Demo price</span>
              ) : null}
            </span>
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">{p.description}</span>
          <span className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <span>{formatDuration(p.durationMinutes)}</span>
            <span>{p.editedPhotos} edited photos</span>
            {p.popular ? <span className="text-primary">Most loved</span> : null}
          </span>
        </ChoiceCard>
      ))}
    </fieldset>
  );
}

/* ---------- Step 3: date ---------- */
export function DateStep({ value, onChange }: { value: string | null; onChange: (v: string) => void }) {
  const { min, max } = bookingWindow();
  return (
    <div className="flex flex-col gap-4">
      <Calendar
        value={value}
        onChange={onChange}
        isDateEnabled={(d) => isBookableDate(d)}
        min={min}
        max={max}
      />
      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
        Sessions run Monday to Saturday. Requests can be made from {bookingConfig.minLeadDays} to{" "}
        {bookingConfig.maxAdvanceDays} days ahead.
      </p>
    </div>
  );
}

/* ---------- Step 4: time ---------- */
type SlotsState = { status: "loading" } | { status: "ready"; slots: TimeSlot[] } | { status: "error" };

export function TimeStep({
  date,
  packageId,
  value,
  onChange,
}: {
  date: string;
  packageId: string;
  value: string | null;
  onChange: (v: string) => void;
}) {
  const [state, setState] = useState<SlotsState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    getBookingService()
      .getAvailableSlots(date, packageId)
      .then((slots) => active && setState({ status: "ready", slots }))
      .catch(() => active && setState({ status: "error" }));
    return () => {
      active = false;
    };
  }, [date, packageId, attempt]);

  if (state.status === "loading") return <Spinner label="Loading available times" className="py-6" />;
  if (state.status === "error") {
    return (
      <p role="alert" className="flex items-center gap-2 text-destructive">
        <AlertCircle aria-hidden className="size-4" /> Couldn&apos;t load times.
        <button
          type="button"
          className="underline"
          onClick={() => {
            setState({ status: "loading" });
            setAttempt((a) => a + 1);
          }}
        >
          Try again
        </button>
      </p>
    );
  }

  const available = state.slots.filter((s) => s.available);
  return (
    <div className="flex flex-col gap-4">
      <p
        className="inline-flex w-fit items-center gap-2 rounded-pill border border-dashed border-foreground/30 px-3 py-1 text-xs"
        data-testid="demo-slots-note"
      >
        Demo availability: sample time slots, not live studio bookings
      </p>
      {available.length === 0 ? (
        <p role="status">No times are available on this date. Please choose another date.</p>
      ) : null}
      <fieldset className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <legend className="sr-only">Start time ({bookingConfig.timeZoneLabel})</legend>
        {state.slots.map((slot) => (
          <ChoiceCard
            key={slot.time}
            name="time"
            value={slot.time}
            checked={value === slot.time}
            onChange={onChange}
            disabled={!slot.available}
            className="p-4"
            testId={`choice-time-${slot.time}`}
          >
            <span className="block font-medium">{formatTime(slot.time)}</span>
            <span className="block text-xs text-muted-foreground">
              {slot.available ? "Available" : "Booked"}
            </span>
          </ChoiceCard>
        ))}
      </fieldset>
      <p className="text-sm text-muted-foreground">All times are {bookingConfig.timeZoneLabel}.</p>
    </div>
  );
}

/* ---------- Step 5: details ---------- */
export interface DetailsValues {
  fullName: string;
  email: string;
  phone: string;
  babyAge: string;
  notes: string;
  consent: boolean;
}

export function DetailsStep({
  values,
  errors,
  onChange,
}: {
  values: DetailsValues;
  errors: Record<string, string>;
  onChange: <K extends keyof DetailsValues>(key: K, value: DetailsValues[K]) => void;
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field id="fullName" label="Full name" required error={errors.fullName} className="sm:col-span-2">
        {(a) => (
          <Input
            {...a}
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
          />
        )}
      </Field>
      <Field id="email" label="Email" required error={errors.email}>
        {(a) => (
          <Input
            {...a}
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
          />
        )}
      </Field>
      <Field
        id="phone"
        label="Mobile number"
        required
        error={errors.phone}
        hint="10-digit Indian mobile, e.g. 98xxxxxxxx or +91 98xxxxxxxx"
      >
        {(a) => (
          <Input
            {...a}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(e) => onChange("phone", e.target.value)}
          />
        )}
      </Field>
      <Field
        id="babyAge"
        label="Baby's age or due date"
        error={errors.babyAge}
        className="sm:col-span-2"
        hint="Helps us plan the session (e.g. born 2 Jan, or due 15 March)"
      >
        {(a) => <Input {...a} value={values.babyAge} onChange={(e) => onChange("babyAge", e.target.value)} />}
      </Field>
      <Field
        id="notes"
        label="Anything we should know?"
        error={errors.notes}
        className="sm:col-span-2"
        hint="Ideas, colours, siblings joining, allergies (for cake smash)"
      >
        {(a) => <Textarea {...a} value={values.notes} onChange={(e) => onChange("notes", e.target.value)} />}
      </Field>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => onChange("consent", e.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-5 shrink-0 accent-[var(--primary)]"
            data-testid="consent-checkbox"
          />
          <span>
            I have read the{" "}
            <Link
              href="/privacy-policy"
              className="text-primary underline underline-offset-4"
              target="_blank"
            >
              privacy policy
            </Link>{" "}
            and agree to be contacted about this booking. Photos are never published without separate written
            consent.
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" role="alert" className="mt-2 text-sm font-medium text-destructive">
            {errors.consent}
          </p>
        ) : null}
      </div>
    </div>
  );
}
