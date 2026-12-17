import type { Lang, Localized } from "@/data/cvdata";

const showDetails: Localized<string> = { no: "Vis detaljer", en: "Show details" };

/** detailsLabel
 *
 * Use for the accessible name of a CV entry's details toggle. It names the entry, so each toggle
 * on the page reads differently.
 *
 * @param lang the label's language
 * @param name what the entry is called, such as a project's title
 * @returns string
 *
 * @example
 *   detailsLabel("en", "Netlin") // => "Show details: Netlin"
 */
export const detailsLabel = (lang: Lang, name: string) => `${showDetails[lang]}: ${name}`;
