import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Container from "@/components/container";
import { Toaster } from "sonner";
import { ClerkProvider } from "@clerk/nextjs";
import { fetchCartItems } from "@/actions/cart.actions";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Conard",
  description: "Shop the best products at unbeatable prices.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const itemsInCart = await fetchCartItems();
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <ClerkProvider>
          <Navbar cartItems={itemsInCart!} />
          {children}
          <Toaster />
        </ClerkProvider>
      </body>
    </html>
  );
}
