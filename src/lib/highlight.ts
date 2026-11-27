import "server-only";
import { codeToHtml, createCssVariablesTheme } from "shiki";

const theme = createCssVariablesTheme({
  name: "css-variables",
  variablePrefix: "--shiki-",
  fontStyle: true,
});

/**
 * Server-only syntax highlighting. Colours come from CSS variables in
 * globals.css, so one render works in both themes. Cached so it runs at
 * build time, not per request.
 */
export async function highlightTypeScript(source: string): Promise<string> {
  "use cache";
  // No tabindex: the code is decorative (aria-hidden) and wraps instead
  // of scrolling, so it shouldn't take keyboard focus.
  return codeToHtml(source, { lang: "ts", theme, tabindex: false });
}
