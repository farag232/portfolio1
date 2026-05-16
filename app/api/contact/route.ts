import { NextResponse } from "next/server";
import type { Locale } from "@/app/i18n/types";

const LOCALES: Locale[] = ["he", "ar", "en", "ru"];

type ContactPayload = {
  fullName: string;
  phone: string;
  email: string;
  language: Locale;
};

type GoogleScriptResult = {
  ok?: boolean;
  error?: string;
  message?: string;
  received?: Record<string, string>;
};

function parseGoogleResponse(text: string): GoogleScriptResult | null {
  const trimmed = text.trim();
  if (!trimmed.startsWith("{")) return null;
  try {
    return JSON.parse(trimmed) as GoogleScriptResult;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const scriptUrl = process.env.GOOGLE_SHEETS_WEB_APP_URL?.trim();
  const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID?.trim();

  if (!scriptUrl) {
    return NextResponse.json(
      { ok: false, error: "Google Sheets integration is not configured." },
      { status: 503 },
    );
  }

  if (!scriptUrl.endsWith("/exec")) {
    return NextResponse.json(
      { ok: false, error: "Invalid Google Sheets Web App URL." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const { fullName, phone, email, language } = body as Partial<ContactPayload>;

  if (!fullName?.trim() || !phone?.trim() || !email?.trim()) {
    return NextResponse.json({ ok: false, error: "Missing required fields." }, { status: 400 });
  }

  if (!language || !LOCALES.includes(language)) {
    return NextResponse.json({ ok: false, error: "Invalid language." }, { status: 400 });
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  if (!emailOk) {
    return NextResponse.json({ ok: false, error: "Invalid email." }, { status: 400 });
  }

  // Flat field names match Apps Script keys exactly: fullName, phone, email, language
  const googleFields: Record<string, string> = {
    fullName: fullName.trim(),
    phone: phone.trim(),
    email: email.trim(),
    language,
  };
  if (spreadsheetId) {
    googleFields.spreadsheetId = spreadsheetId;
  }

  const formBody = new URLSearchParams(googleFields);

  console.log("[contact] POST to Google Sheets Web App");
  console.log("[contact] fields:", googleFields);

  try {
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formBody.toString(),
      cache: "no-store",
      redirect: "follow",
    });

    const text = await response.text();

    // Exact Google Apps Script response (for debugging)
    console.log("[contact] Google raw response:", text);
    console.log("[contact] Google HTTP status:", response.status);

    const result = parseGoogleResponse(text);

    if (!result?.ok) {
      const needsRedeploy =
        text.includes("fullName=") ||
        text.includes("getActiveSheet") ||
        text.includes("Unexpected token");
      const error =
        result?.error ??
        (needsRedeploy
          ? "Apps Script needs update: paste scripts/google-sheets-contact.gs and Deploy → New version."
          : "Google Sheets request failed.");

      return NextResponse.json(
        {
          ok: false,
          error,
          googleResponse: text,
          googleReceived: result?.received,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, message: result.message });
  } catch (err) {
    console.error("[contact] Fetch error:", err);
    return NextResponse.json({ ok: false, error: "Could not reach Google Sheets." }, { status: 502 });
  }
}
