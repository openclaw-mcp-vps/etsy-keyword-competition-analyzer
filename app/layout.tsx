import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etsy Keyword Competition Analyzer — Find Low-Competition Keywords That Convert",
  description: "Analyze Etsy search data to find profitable keywords with low competition. Get ranked lists of low-competition alternatives with profitability metrics."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f477cf12-5baf-4f2e-ba35-af1af55a526b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
