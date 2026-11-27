import { Plus_Jakarta_Sans, Sora } from "next/font/google";

export const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
export const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
export const fontVars = `${jakarta.variable} ${sora.variable}`;
