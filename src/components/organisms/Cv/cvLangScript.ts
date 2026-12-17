const norwegianReaders = ["da", "nb", "nn", "no", "sv"];

/** cvLangScript
 *
 * Source of an inline script for the CV page. It sets `data-cv-lang` on `<html>` to "no" for a
 * Scandinavian browser and to "en" otherwise, before the CV paints, so a prerendered CV opens in
 * the reader's language without waiting for React.
 *
 * @example
 *   <script dangerouslySetInnerHTML={{ __html: cvLangScript }} />
 */
export const cvLangScript = `try{const l=navigator.language.split("-")[0].toLowerCase();document.documentElement.dataset.cvLang=${JSON.stringify(norwegianReaders)}.includes(l)?"no":"en"}catch{}`;
