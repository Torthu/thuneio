"use client";

import { useState, useSyncExternalStore } from "react";
import { A, FlexCol, TabNav, type FlexColProps } from "@torthu/jacketui-components";
import type { Lang } from "@/data/cvdata";
import { CvDetails } from "./CvDetails";
import { CvProfile } from "./CvProfile";

const norwegianReaders = ["da", "nb", "nn", "no", "sv"];

const browserLang = (): Lang =>
  norwegianReaders.includes(navigator.language.split("-")[0].toLowerCase()) ? "no" : "en";

const onLanguageChange = (callback: () => void) => {
  window.addEventListener("languagechange", callback);
  return () => window.removeEventListener("languagechange", callback);
};

/** Cv
 *
 * Torstein's CV in Norwegian or English, with a switch between them. It starts in Norwegian for a
 * Scandinavian browser and in English otherwise; prerendered pages start in Norwegian.
 *
 * @returns ReactNode
 */
export function Cv({ className = "", ...rest }: FlexColProps) {
  const detectedLang = useSyncExternalStore(onLanguageChange, browserLang, () => "no" as const);
  const [chosenLang, setChosenLang] = useState<Lang>();
  const lang = chosenLang ?? detectedLang;

  return (
    <FlexCol lang={lang} className={`print:text-xs ${className}`} {...rest}>
      <TabNav
        as="div"
        variant="segmented"
        role="group"
        aria-label={lang === "no" ? "Språk" : "Language"}
        className="absolute top-4 right-4 print:hidden"
      >
        <A
          as="button"
          variant="segment"
          aria-current={lang === "no" || undefined}
          title="Bytt språk til norsk"
          onClick={() => setChosenLang("no")}
        >
          Norsk
        </A>
        <A
          as="button"
          variant="segment"
          aria-current={lang === "en" || undefined}
          title="Switch language to English"
          onClick={() => setChosenLang("en")}
        >
          English
        </A>
      </TabNav>

      <FlexCol className="mx-auto my-12 max-w-5xl items-start justify-center gap-12 p-6 lg:flex-row lg:p-12 print:my-2 print:p-2">
        <CvProfile lang={lang} />
        <CvDetails lang={lang} />
      </FlexCol>
    </FlexCol>
  );
}
