/** Where the reader's chosen theme is kept in `localStorage`; absent means the system's. */
export const themeStorageKey = "theme";

/** savedThemeScript
 *
 * Source of an inline script for the document's `<head>`. It sets the reader's saved theme as
 * `data-theme` on `<html>` before the first paint, so a prerendered page does not flash the
 * system's theme first.
 *
 * @example
 *   <script dangerouslySetInnerHTML={{ __html: savedThemeScript }} />
 */
export const savedThemeScript = `try{const t=localStorage.getItem(${JSON.stringify(themeStorageKey)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}`;
