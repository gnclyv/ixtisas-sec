import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSession } from "@/lib/auth";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  title: "İxtisas Seçimi Portalı",
  description:
    "Topladığınız bal və ixtisas qrupuna uyğun ali təhsil proqramlarını tapın.",
};

// Sessiya cookie-si server tərəfdə oxunur ki, Header heç bir "loading"
// anı olmadan, ilk render-dən doğru vəziyyətdə görünsün.
export default async function RootLayout({ children }) {
  const user = await getSession();

  return (
    <html lang="az">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-canvas text-ink`}
      >
        <Header user={user} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
