import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider, useTranslations } from "next-intl";
import { describe, expect, it } from "vitest";

import { FormattingPreview } from "@/components/formatting-preview";
import { NegotiationSimulator } from "@/components/negotiation-simulator";
import { RequestSummary } from "@/components/request-summary";
import ar from "../messages/ar.json";
import en from "../messages/en.json";
import es from "../messages/es.json";
import fr from "../messages/fr.json";
import he from "../messages/he.json";
import zhHans from "../messages/zh-Hans.json";

function renderWithMessages(
  ui: React.ReactNode,
  locale = "en",
  messages: Record<string, unknown> = en,
) {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="UTC">
      {ui}
    </NextIntlClientProvider>,
  );
}

function CompatibilityText() {
  const t = useTranslations("home");
  return <p>{t("compatibilityText")}</p>;
}

describe("FormattingPreview", () => {
  it("updates ICU plural output", async () => {
    const user = userEvent.setup();
    renderWithMessages(<FormattingPreview />);

    expect(screen.getByText("3 items")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Increase" }));
    expect(screen.getByText("4 items")).toBeInTheDocument();
  });

  it.each([
    ["es", es],
    ["ar", ar],
  ])("renders valid plural messages for %s", (locale, messages) => {
    const { container } = renderWithMessages(<FormattingPreview />, locale, messages);
    expect(container.textContent).not.toContain("home.items");
  });
});

describe("RequestSummary", () => {
  it("shows an honest empty state when no country is detected", () => {
    renderWithMessages(<RequestSummary country={{ code: null, source: "none" }} />);
    expect(screen.getByText("Not detected")).toBeInTheDocument();
    expect(screen.getByText("Unavailable")).toBeInTheDocument();
  });
});

describe("CompatibilityText", () => {
  it.each([
    ["en", en],
    ["es", es],
    ["fr", fr],
    ["zh-Hans", zhHans],
    ["ar", ar],
    ["he", he],
  ])("renders compatibility text without ICU variables for %s", (locale, messages) => {
    const { container } = renderWithMessages(<CompatibilityText />, locale, messages);
    expect(container.textContent).not.toContain("{locale}");
    expect(container.textContent).not.toContain("home.compatibilityText");
  });
});

describe("NegotiationSimulator", () => {
  it("applies path, cookie and header precedence", async () => {
    const user = userEvent.setup();
    renderWithMessages(<NegotiationSimulator />);

    await user.selectOptions(screen.getByLabelText("URL locale"), "ar");
    await user.selectOptions(screen.getByLabelText("NEXT_LOCALE cookie"), "es");
    expect(screen.getByText("العربية", { selector: "p[aria-live='polite']" })).toBeInTheDocument();
    expect(screen.getByText("URL")).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("URL locale"), "");
    expect(screen.getByText("Español", { selector: "p[aria-live='polite']" })).toBeInTheDocument();
    expect(screen.getByText("Cookie")).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("NEXT_LOCALE cookie"), "");
    expect(screen.getByText("Español", { selector: "p[aria-live='polite']" })).toBeInTheDocument();
    expect(screen.getByText("Accept-Language", { selector: "p" })).toBeInTheDocument();
  });
});
