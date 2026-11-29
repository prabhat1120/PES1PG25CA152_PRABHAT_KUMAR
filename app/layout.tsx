import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Everyday Store | E-Commerce Demo",
  description: "A simple Next.js e-commerce store project."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="footer-inner">
              <span>© 2026 Everyday Store</span>
              <span>Student project · Demo store · No real payments</span>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
