"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Loader2, Send } from "lucide-react";
import { services } from "@/data/services";

type Variant = "contact" | "booking";

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-ice-50/60 px-4 py-3 text-navy-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/15";
const labelCls = "mb-2 block text-sm font-semibold text-navy-900";

export default function LeadForm({ variant, defaultService = "" }: { variant: Variant; defaultService?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: variant }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl bg-gradient-to-b from-emerald-50 to-white p-10 text-center ring-1 ring-emerald-200">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
          <CircleCheck className="h-8 w-8" />
        </span>
        <h3 className="mt-5 text-2xl font-extrabold text-navy-900">
          {variant === "booking" ? "Appointment request received!" : "Message sent!"}
        </h3>
        <p className="mt-2 text-slate-600">
          Thank you for reaching out. A member of our team will contact you within one business day
          {variant === "booking" ? " to confirm your appointment." : "."}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-brand-500 hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={labelCls}>
          Full name *
        </label>
        <input id="name" name="name" required className={inputCls} placeholder="John Doe" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="phone" className={labelCls}>
          Phone {variant === "booking" && "*"}
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required={variant === "booking"}
          className={inputCls}
          placeholder="(555) 000-0000"
          autoComplete="tel"
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="email" className={labelCls}>
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={inputCls}
          placeholder="you@example.com"
          autoComplete="email"
        />
      </div>
      <div className={variant === "booking" ? "" : "sm:col-span-2"}>
        <label htmlFor="service" className={labelCls}>
          Service {variant === "booking" && "*"}
        </label>
        <select
          id="service"
          name="service"
          required={variant === "booking"}
          defaultValue={defaultService}
          className={inputCls}
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
          <option value="other">Other / Not sure</option>
        </select>
      </div>

      {variant === "booking" && (
        <>
          <div>
            <label htmlFor="mode" className={labelCls}>
              Meeting type *
            </label>
            <select id="mode" name="mode" required className={inputCls} defaultValue="office">
              <option value="office">In office</option>
              <option value="phone">Phone call</option>
              <option value="video">Video call</option>
            </select>
          </div>
          <div>
            <label htmlFor="date" className={labelCls}>
              Preferred date *
            </label>
            <input id="date" name="date" type="date" required className={inputCls} />
          </div>
          <div>
            <label htmlFor="time" className={labelCls}>
              Preferred time *
            </label>
            <select id="time" name="time" required className={inputCls} defaultValue="">
              <option value="" disabled>
                Select a time
              </option>
              {["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"].map(
                (t) => (
                  <option key={t}>{t}</option>
                ),
              )}
            </select>
          </div>
        </>
      )}

      <div className="sm:col-span-2">
        <label htmlFor="message" className={labelCls}>
          {variant === "booking" ? "Anything we should know?" : "Message *"}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required={variant === "contact"}
          className={inputCls}
          placeholder={
            variant === "booking"
              ? "e.g. I’m self-employed and need to file 2 years of returns."
              : "How can we help you?"
          }
        />
      </div>

      <p className="text-xs text-slate-500 sm:col-span-2">
        Please do not include Social Security numbers or other sensitive information in this form.
      </p>

      {status === "error" && <p className="text-sm font-medium text-red-600 sm:col-span-2">{error}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
      >
        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {variant === "booking" ? "Request Appointment" : "Send Message"}
      </button>
    </form>
  );
}
