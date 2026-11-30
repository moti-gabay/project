
import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import LogoutButton from "@/components/forms/LogoutButton";
import { Suspense } from "react";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Tasks",
  description: "Our tasks app, on top of our Express server"
}

export default function RootLayout({ children }: LayoutProps<"/">) {

  return (
    <html
      lang="en"
      className={` h-full antialiased`}
    >
      <body className="min-h-full flex flex-col ">
        <Suspense>
          <Header />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
