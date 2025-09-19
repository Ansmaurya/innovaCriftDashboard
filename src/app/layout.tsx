
import "./globals.css";
import React from "react";
import Layout from "@/components/Layout";

export const metadata = {
  title: "InnovaCraft Dashboard",
  description: "Contacts dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}

