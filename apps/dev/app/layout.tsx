import localFont from "next/font/local";
import { Fira_Code } from "next/font/google";

import "@kyoungah/ui/build/styles/global.css";
import "@kyoungah/ui/build/styles/typography.css";
import "@kyoungah/ui/build/styles/color-palette.css";
import "../src/app/styles/global.css.ts";

import { Header } from "../src/widgets/header/header.ui";
import { Footer } from "../src/widgets/footer/footer.ui";
import { QueryClientProvider } from "@/app/providers/query-client-provider";

const pretendard = localFont({
  src: "../public/fonts/pretendard-variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-pretendard",
  display: "swap",
});

const firaCode = Fira_Code({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} ${firaCode.variable}`}>
      <body>
        <QueryClientProvider>
          <Header />
          <div className="container">{children}</div>
          <Footer />
        </QueryClientProvider>
      </body>
    </html>
  );
}
