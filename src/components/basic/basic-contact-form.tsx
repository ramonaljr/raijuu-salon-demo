"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function BasicContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Signature Tailored Cut — $115");
  const [studio, setStudio] = useState("Williamsburg, Brooklyn");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-[6px] border border-line bg-stone p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-espresso text-bronze-light">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-espresso">
          Booking inquiry received (Demo Mode)
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-ink">
          Thank you, {name}. In a live studio build, our front desk would text
          you the earliest {studio} chair block for {service} within minutes.
          No real message was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
          }}
          className="mt-6 rounded-[4px] border border-line-strong bg-pure px-5 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-espresso hover:text-parchment"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[6px] border border-line bg-stone p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-salon-name"
            className="mb-1.5 block font-mono text-[12px] uppercase tracking-[0.12em] text-espresso"
          >
            Full name
          </label>
          <input
            id="basic-salon-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Elena Vance"
            className="w-full rounded-[4px] border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-bronze"
          />
        </div>
        <div>
          <label
            htmlFor="basic-salon-phone"
            className="mb-1.5 block font-mono text-[12px] uppercase tracking-[0.12em] text-espresso"
          >
            Phone number
          </label>
          <input
            id="basic-salon-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(718) 555-0164"
            className="w-full rounded-[4px] border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-bronze"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-salon-service"
            className="mb-1.5 block font-mono text-[12px] uppercase tracking-[0.12em] text-espresso"
          >
            Service interest
          </label>
          <select
            id="basic-salon-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-[4px] border border-line bg-pure px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-bronze"
          >
            <option>Signature Tailored Cut — $115</option>
            <option>Curly &amp; Coily Dry Sculpt — $140</option>
            <option>Balayage &amp; Gloss — $240</option>
            <option>Full Custom Colour — $295</option>
            <option>Textured Crop &amp; Skin Fade — $78</option>
            <option>Warm Scalp &amp; Bond Reset — $135</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="basic-salon-studio"
            className="mb-1.5 block font-mono text-[12px] uppercase tracking-[0.12em] text-espresso"
          >
            Preferred studio
          </label>
          <select
            id="basic-salon-studio"
            value={studio}
            onChange={(e) => setStudio(e.target.value)}
            className="w-full rounded-[4px] border border-line bg-pure px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-bronze"
          >
            <option>Williamsburg, Brooklyn</option>
            <option>East Austin, TX</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-espresso px-6 py-3.5 text-sm font-semibold text-parchment transition-colors hover:bg-espresso-elevated sm:w-auto"
      >
        Request a chair
        <ArrowRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
      </button>

      <p className="font-mono text-[12px] text-muted-ink">
        Static brochure demo form · No real appointment is booked.
      </p>
    </form>
  );
}
