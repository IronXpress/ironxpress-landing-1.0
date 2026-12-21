// The four shortlisted brand palettes and the two irons from the IronXpress brand kit.

export const PALETTES = [
  { id: "plum", name: "Plum & Saffron", main: "#4B1D52", accent: "#FFA62B", dark: "#2A0F2E" },
  { id: "bottle", name: "Bottle Green & Amber", main: "#004225", accent: "#FFB000", dark: "#00261A" },
  { id: "forest", name: "Forest · Burnt Orange · Amber", main: "#1E4A36", accent: "#E8732A", dark: "#0E2519" },
  { id: "navy", name: "Navy · Ocean · Orange", main: "#15224A", accent: "#FF6A13", dark: "#0A1228" },
] as const;

export const IRONS = [
  { id: "new", name: "New iron" },
  { id: "original", name: "Original iron" },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];
export type IronId = (typeof IRONS)[number]["id"];

export const DEFAULT_PALETTE: PaletteId = "navy";
export const DEFAULT_IRON: IronId = "new";

/** Runs in <head> before first paint: applies ?palette=&iron= from the URL, else the last choice saved in this browser. */
export const THEME_BOOT_SCRIPT = `(function(){try{var d=document.documentElement,q=new URLSearchParams(location.search),P=${JSON.stringify(
  PALETTES.map((p) => p.id),
)},I=${JSON.stringify(IRONS.map((i) => i.id))},p=q.get("palette")||localStorage.getItem("ix-palette"),i=q.get("iron")||localStorage.getItem("ix-iron");if(P.indexOf(p)>-1)d.setAttribute("data-palette",p);if(I.indexOf(i)>-1)d.setAttribute("data-iron",i)}catch(e){}})()`;
