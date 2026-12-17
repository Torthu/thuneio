"use client";

import { useSyncExternalStore } from "react";
import { A, TabNav, type TabNavProps } from "@torthu/jacketui-components";
import type { Lang } from "@/data/cvdata";

const root = () => document.documentElement;

const readCvLang = (): Lang => (root().dataset.cvLang === "en" ? "en" : "no");

const onCvLangChange = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  observer.observe(root(), { attributeFilter: ["data-cv-lang"] });
  return () => observer.disconnect();
};

const chooseCvLang = (lang: Lang) => {
  root().dataset.cvLang = lang;
};

export type CvLanguageSwitchProps = Omit<TabNavProps, "as" | "variant" | "children">;

/** CvLanguageSwitch
 *
 * Use for the CV's switch between Norwegian and English. The choice is kept as `data-cv-lang` on
 * `<html>`, which shows one of the CV's two bodies, and lasts for this page. Pair it with
 * `cvLangScript` so the CV opens in the reader's language.
 *
 * @returns ReactNode
 *
 * @example
 *   <CvLanguageSwitch className="absolute top-4 right-4" />
 */
export function CvLanguageSwitch(props: CvLanguageSwitchProps) {
  const lang = useSyncExternalStore(onCvLangChange, readCvLang, () => "no" as const);

  return (
    <TabNav
      as="div"
      variant="segmented"
      role="group"
      lang={lang}
      aria-label={lang === "no" ? "Språk" : "Language"}
      {...props}
    >
      <A
        as="button"
        variant="segment"
        aria-current={lang === "no" || undefined}
        title="Bytt språk til norsk"
        onClick={() => chooseCvLang("no")}
      >
        Norsk
      </A>
      <A
        as="button"
        variant="segment"
        aria-current={lang === "en" || undefined}
        title="Switch language to English"
        onClick={() => chooseCvLang("en")}
      >
        English
      </A>
    </TabNav>
  );
}
