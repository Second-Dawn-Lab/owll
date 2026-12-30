import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// There is no DOM here: the header is rendered to markup, and the pickers report what they were given.
const pickers: { label: string; value: string; allowAuto?: boolean; detected?: string | null; onChange: (code: string) => void }[] = [];
vi.mock("./LanguagePicker", () => ({
  LanguagePicker: (props: (typeof pickers)[number]) => {
    pickers.push(props);
    return createElement("button", { "data-picker": props.label }, props.value);
  },
}));
vi.mock("./TonePicker", () => ({ TonePicker: () => null }));
vi.mock("../i18n", () => ({ useT: () => ({ t: (key: string) => key, locale: "en" }) }));

const { QuickHeader } = await import("./QuickHeader");

describe("the quick popup's header", () => {
  const onFrom = vi.fn();
  const onTo = vi.fn();
  const render = () => {
    pickers.length = 0;
    return renderToStaticMarkup(createElement(QuickHeader, { from: "auto", detected: "de", to: "fr", languages: [], pinned: true, onFrom, onTo, onTogglePin: () => {}, onClose: () => {} }));
  };

  it("has a source picker on Detect language, with the detected language, before the target picker", () => {
    const html = render();
    expect(pickers.map((p) => p.label)).toEqual(["lang.source", "lang.target"]);
    expect(pickers[0]).toMatchObject({ value: "auto", allowAuto: true, detected: "de" });
    expect(pickers[1]).toMatchObject({ value: "fr" });
    expect(pickers[1]!.allowAuto).toBeFalsy();
    expect(html.indexOf('data-picker="lang.source"')).toBeLessThan(html.indexOf('data-picker="lang.target"'));
  });

  it("a choice in either picker reaches the popup, which translates again", () => {
    render();
    pickers[0]!.onChange("es");
    pickers[1]!.onChange("it");
    expect(onFrom).toHaveBeenCalledWith("es");
    expect(onTo).toHaveBeenCalledWith("it");
  });
});
