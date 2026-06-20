import type { ReactNode } from "react";
import Navbar from "@/components/navbar/navbar";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}