"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { getWixClient, WIX_ENQUIRY_FORM_ID } from "@/lib/wix-client";

type FieldModel = {
  target: string;
  label: string;
  placeholder: string;
  required: boolean;
  format?: string;
  options?: { value: string; label: string }[];
};

const fieldClass =
  "w-full rounded-md border border-white/10 bg-black/40 px-3 py-2.5 text-white outline-none transition placeholder:text-white/30 focus:border-orange";

export default function MembershipEnquiry({
  defaultPlan,
}: {
  defaultPlan?: string;
}) {
  const [fields, setFields] = useState<FieldModel[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const client = useMemo(() => getWixClient(), []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const form = await client.forms.getForm(WIX_ENQUIRY_FORM_ID);
        const raw = ((form as { fields?: Array<Record<string, unknown>> }).fields ??
          []) as Array<{
          target?: string;
          hidden?: boolean;
          view?: {
            label?: string;
            placeholder?: string;
            options?: Array<{ value?: string; label?: string }>;
          };
          validation?: { required?: boolean; string?: { format?: string } };
        }>;

        const projected: FieldModel[] = raw
          .filter((f) => f.target && !f.hidden)
          .map((f) => ({
            target: f.target as string,
            label: f.view?.label ?? (f.target as string),
            placeholder: f.view?.placeholder ?? "",
            required: Boolean(f.validation?.required),
            format: f.validation?.string?.format,
            options: f.view?.options?.map((o) => ({
              value: o.value ?? o.label ?? "",
              label: o.label ?? o.value ?? "",
            })),
          }));

        if (cancelled) return;
        setFields(projected);
        const initial: Record<string, string> = {};
        for (const f of projected) {
          initial[f.target] =
            f.target === "preferred_plan" && defaultPlan ? defaultPlan : "";
        }
        setValues(initial);
      } catch (e) {
        console.error(e);
        if (!cancelled) {
          setError("Could not load the enquiry form. Please try again later.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [client, defaultPlan]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await client.submissions.createSubmission({
        formId: WIX_ENQUIRY_FORM_ID,
        submissions: values,
      });
      setSent(true);
    } catch (err) {
      console.error(err);
      setError("Something went wrong sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-md border border-white/10 bg-black/50 px-6 py-10 text-center">
        <p className="text-2xl font-bold text-white">Thank you</p>
        <p className="mt-2 text-sm text-white/55">
          Our travel team will reach out shortly to plan your membership.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="rounded-md border border-white/10 bg-black/40 px-6 py-10 text-center text-sm text-white/55">
        Loading enquiry form…
      </div>
    );
  }

  if (error && fields.length === 0) {
    return (
      <div className="rounded-md border border-red-500/30 bg-black/40 px-6 py-10 text-center text-sm text-red-200">
        {error}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-md border border-white/10 bg-black/40 p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => {
          const fullWidth = f.target === "email" || f.target === "preferred_plan" || Boolean(f.options);
          const wrapClass = fullWidth ? "sm:col-span-2 block text-sm" : "block text-sm";

          if (f.options?.length) {
            return (
              <label key={f.target} className={wrapClass}>
                <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-white/45">
                  {f.label}
                </span>
                <select
                  name={f.target}
                  required={f.required}
                  value={values[f.target] ?? ""}
                  onChange={(ev) => setValues((v) => ({ ...v, [f.target]: ev.target.value }))}
                  className={fieldClass}
                >
                  <option value="">{f.placeholder || "Select"}</option>
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            );
          }

          const inputType =
            f.format === "EMAIL" ? "email" : f.format === "PHONE" ? "tel" : "text";

          return (
            <label key={f.target} className={wrapClass}>
              <span className="mb-1.5 block text-xs uppercase tracking-[0.12em] text-white/45">
                {f.label}
              </span>
              <input
                name={f.target}
                type={inputType}
                required={f.required}
                value={values[f.target] ?? ""}
                placeholder={f.placeholder}
                onChange={(ev) => setValues((v) => ({ ...v, [f.target]: ev.target.value }))}
                className={fieldClass}
              />
            </label>
          );
        })}
      </div>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-orange px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-orange-deep disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Submit enquiry"}
      </button>
    </form>
  );
}
