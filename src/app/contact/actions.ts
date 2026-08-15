"use server";

export type ConsultationFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitConsultation(
  _prevState: ConsultationFormState,
  formData: FormData,
): Promise<ConsultationFormState> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const description = formData.get("description")?.toString().trim();

  if (!name || !email || !description) {
    return {
      status: "error",
      message: "Please fill in your name, email and a short project description.",
    };
  }

  // NOTE: this only logs server-side for now. To actually deliver these
  // enquiries (email, CRM, Slack, etc.) wire up a provider — e.g. Resend
  // for email — via the Vercel Marketplace.
  console.log("New consultation request:", Object.fromEntries(formData));

  return {
    status: "success",
    message: "Thank you — we've received your enquiry and will be in touch within 2 business days.",
  };
}
