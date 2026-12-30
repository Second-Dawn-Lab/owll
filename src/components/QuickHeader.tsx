import { IconButton } from "@seconddawn/ui";
import { useT } from "../i18n";
import type { LanguageInfo } from "../ipc";
import { LanguagePicker } from "./LanguagePicker";
import { TonePicker } from "./TonePicker";

interface Props {
  /** The chosen source: a language code or "auto". */
  from: string;
  /** The language guessed for the text, shown in the source picker while it is on "auto". */
  detected: string | null;
  to: string;
  languages: LanguageInfo[];
  pinned: boolean;
  onFrom: (code: string) => void;
  onTo: (code: string) => void;
  onTogglePin: () => void;
  onClose: () => void;
}

/** The quick popup's top bar: source, target, tone, pin and close. It is also what the window is dragged by. */
export function QuickHeader({ from, detected, to, languages, pinned, onFrom, onTo, onTogglePin, onClose }: Props) {
  const { t } = useT();
  return (
    <header className="quick__bar" data-tauri-drag-region>
      <div className="quick__langs" data-tauri-drag-region>
        <LanguagePicker label={t("lang.source")} value={from} detected={detected} languages={languages} allowAuto onChange={onFrom} />
        <span className="quick__arrow" aria-hidden="true">
          →
        </span>
        <LanguagePicker label={t("lang.target")} value={to} languages={languages} onChange={onTo} />
        <TonePicker language={to} />
      </div>
      <IconButton
        icon="pin"
        label={pinned ? t("quick.unpin") : t("quick.pin")}
        aria-pressed={pinned}
        className={pinned ? "dw-iconbtn--on" : undefined}
        onClick={onTogglePin}
      />
      <IconButton icon="close" label={t("common.close")} onClick={onClose} />
    </header>
  );
}
