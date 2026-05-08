import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LuxuryPopup from "@/components/LuxuryPopup";
import MobileNav from "@/components/MobileNav";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <Footer />
      <MobileNav />
      <LuxuryPopup />
    </div>
  );
}
