import { Archivo, Geist_Mono, Instrument_Serif } from "next/font/google";

// Archivo ships a width axis, so one family covers the condensed display
// voice (font-stretch: 62%) and normal-width body copy.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/** Goes on <html> in every root layout. */
export const fontClasses = `${archivo.variable} ${instrument.variable} ${geistMono.variable} antialiased`;
