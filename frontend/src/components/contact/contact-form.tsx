"use client";

import { useState } from "react";
import { CircleCheckBig, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input, NativeSelect, Textarea } from "@/components/ui/input";
import { contactFormSchema, fieldErrors, type ContactFormInput } from "@/lib/validation";
import { omitKey } from "@/lib/utils";
import { getEnquiryService } from "@/services/enquiry";

const EMPTY: ContactFormInput = { fullName: "", email: "", phone: "", subject: "booking", message: "" };

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; mode: "demo" | "live" }
  | { kind: "error"; message: string };

export function ContactForm() {
  const [values, setValues] = useState<ContactFormInput>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = <K extends keyof ContactFormInput>(key: K, value: ContactFormInput[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => omitKey(e, key));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setStatus({ kind: "submitting" });
    try {
      const result = await getEnquiryService().submit(values);
      setStatus(
        result.ok ? { kind: "success", mode: result.mode } : { kind: "error", message: result.message },
      );
    } catch {
      setStatus({ kind: "error", message: "We couldn't send your message. Please try again." });
    }
  };

  if (status.kind === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-theme-lg border border-border bg-card p-8"
        data-testid="contact-success"
      >
        <CircleCheckBig aria-hidden className="size-10 text-success" />
        <h2 className="text-3xl">Thank you for your message</h2>
        {status.mode === "demo" ? (
          <p className="text-muted-foreground">
            <strong className="font-medium text-foreground">Demo mode:</strong> your message was validated but
            not sent or stored. Enquiries connect to the studio in a later release.
          </p>
        ) : (
          <p className="text-muted-foreground">We&apos;ll reply within two working days.</p>
        )}
        <Button
          variant="outline"
          onClick={() => {
            setValues(EMPTY);
            setStatus({ kind: "idle" });
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="grid gap-6 sm:grid-cols-2"
      aria-label="Contact form"
      data-testid="contact-form"
    >
      <Field id="contact-fullName" label="Full name" required error={errors.fullName}>
        {(a) => (
          <Input
            {...a}
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)}
          />
        )}
      </Field>
      <Field id="contact-email" label="Email" required error={errors.email}>
        {(a) => (
          <Input
            {...a}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
          />
        )}
      </Field>
      <Field id="contact-phone" label="Mobile number" error={errors.phone} hint="Indian mobile, 10 digits">
        {(a) => (
          <Input
            {...a}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        )}
      </Field>
      <Field id="contact-subject" label="Subject" required error={errors.subject}>
        {(a) => (
          <NativeSelect
            {...a}
            value={values.subject}
            onChange={(e) => set("subject", e.target.value as ContactFormInput["subject"])}
          >
            <option value="booking">Booking a session</option>
            <option value="pricing">Packages & pricing</option>
            <option value="gift">Gift vouchers</option>
            <option value="other">Something else</option>
          </NativeSelect>
        )}
      </Field>
      <Field id="contact-message" label="Message" required error={errors.message} className="sm:col-span-2">
        {(a) => <Textarea {...a} value={values.message} onChange={(e) => set("message", e.target.value)} />}
      </Field>
      {status.kind === "error" ? (
        <p
          role="alert"
          className="flex items-center gap-2 text-sm font-medium text-destructive sm:col-span-2"
        >
          <TriangleAlert aria-hidden className="size-4" /> {status.message}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" size="lg" disabled={status.kind === "submitting"} data-testid="contact-submit">
          {status.kind === "submitting" ? (
            <>
              <span
                aria-hidden
                className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
              />
              Sending…
            </>
          ) : (
            "Send message"
          )}
        </Button>
        <p className="text-xs text-muted-foreground">Demo form: messages are not sent in this preview.</p>
      </div>
    </form>
  );
}
