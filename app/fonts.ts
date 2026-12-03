import localFont from "next/font/local";

/**
 * Self-hosted variable fonts.
 *
 * These were previously loaded from `next/font/google`, which fetches the
 * stylesheet at build time. Google Fonts intermittently answers that request
 * with an extensionless `/l/font?kit=...` URL, which crashes the loader with
 * `TypeError: Cannot read properties of null (reading '1')` (vercel/next.js#99114).
 * Vendoring the woff2 files removes the build-time network dependency entirely.
 *
 * Files: latin subset, variable weight axis, Google Fonts v20/v22/v24.
 * Unicode range matches the Google `latin` subset so glyph fallback is unchanged.
 * The range must stay an inline literal: the font loader only accepts literals.
 */

export const sans = localFont({
  src: "./fonts/inter-latin-var.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-sans",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const display = localFont({
  src: "./fonts/space-grotesk-latin-var.woff2",
  weight: "300 700",
  style: "normal",
  display: "swap",
  variable: "--font-display",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const mono = localFont({
  src: "./fonts/jetbrains-mono-latin-var.woff2",
  weight: "100 800",
  style: "normal",
  display: "swap",
  variable: "--font-mono",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});
