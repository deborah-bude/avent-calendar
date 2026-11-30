import type { Metadata } from "next";
import { Cinzel_Decorative, Nunito } from "next/font/google";
import "./globals.css";

const cinzel_decorative = Cinzel_Decorative({
  weight: "700",
  variable: "--font-cinzel-decorative",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Calendrier de l'avent",
  description: "Calendrier de l'avent pour le mois de décembre 2026 par la vtubeuse Skirona",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${cinzel_decorative.variable} ${nunito.variable} h-full antialiased`}
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        {/* Applique le thème avant le premier affichage pour éviter un flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="m-0 min-h-full">
        {children}
      </body>
    </html>
  );
}
