"use server";

import { headers } from "next/headers";

import type { ContactActionState } from "@/lib/contact-action-state";
import { readContactFrequencyKey } from "@/lib/contact-frequency";
import { getContactProvider } from "@/lib/contact-provider";
import { submitContactLead } from "@/lib/contact-submit";

async function readRequestFrequencyKey(): Promise<string | undefined> {
  try {
    return readContactFrequencyKey(await headers());
  } catch {
    return undefined;
  }
}

async function submitWithIntent(
  formData: FormData,
  intent: "full" | "brief",
): Promise<ContactActionState> {
  try {
    return await submitContactLead({
      formData,
      provider: getContactProvider(),
      frequencyKey: await readRequestFrequencyKey(),
      intent,
    });
  } catch {
    return { status: "unavailable" };
  }
}

export async function submitContactAction(
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  return submitWithIntent(formData, "full");
}

export async function submitSolutionsBriefAction(
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  return submitWithIntent(formData, "brief");
}
