"use client";

import { useActionState } from "react";
import { services } from "@/lib/site-data";
import { submitConsultation, type ConsultationFormState } from "./actions";

const initialState: ConsultationFormState = { status: "idle" };

const inputClasses =
  "w-full border-b border-line bg-transparent py-3 text-charcoal placeholder:text-charcoal-soft/60 focus:border-bronze focus:outline-none";

const labelClasses = "text-xs uppercase tracking-widest-plus text-charcoal-soft";

export function ConsultationForm() {
  const [state, formAction, pending] = useActionState(
    submitConsultation,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div className="border border-line bg-ivory-dim px-8 py-12 text-center">
        <p className="font-serif text-2xl text-charcoal">Thank you.</p>
        <p className="mt-3 text-sm text-charcoal-soft">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <label className="block">
          <span className={labelClasses}>Name *</span>
          <input name="name" type="text" required className={`mt-2 ${inputClasses}`} />
        </label>
        <label className="block">
          <span className={labelClasses}>Phone / WhatsApp</span>
          <input name="phone" type="tel" className={`mt-2 ${inputClasses}`} />
        </label>
        <label className="block">
          <span className={labelClasses}>Email *</span>
          <input name="email" type="email" required className={`mt-2 ${inputClasses}`} />
        </label>
        <label className="block">
          <span className={labelClasses}>Project Type</span>
          <select name="projectType" className={`mt-2 ${inputClasses}`} defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="block">
          <span className={labelClasses}>Location</span>
          <input
            name="location"
            type="text"
            placeholder="e.g. Borrowdale, Harare"
            className={`mt-2 ${inputClasses}`}
          />
        </label>
        <label className="block">
          <span className={labelClasses}>Service Required</span>
          <select name="service" className={`mt-2 ${inputClasses}`} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className={labelClasses}>Approx. Budget (USD)</span>
          <select name="budget" className={`mt-2 ${inputClasses}`} defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            <option value="<5k">Under $5,000</option>
            <option value="5k-15k">$5,000 – $15,000</option>
            <option value="15k-40k">$15,000 – $40,000</option>
            <option value="40k+">$40,000+</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className={labelClasses}>Tell us about your project *</span>
        <textarea
          name="description"
          required
          rows={5}
          className={`mt-2 ${inputClasses} resize-none`}
        />
      </label>

      {state.status === "error" && (
        <p className="text-sm text-red-700">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-charcoal px-8 py-3.5 text-sm uppercase tracking-widest-plus text-ivory transition-colors hover:bg-bronze disabled:opacity-60"
      >
        {pending ? "Sending..." : "Request Consultation"}
      </button>
    </form>
  );
}
