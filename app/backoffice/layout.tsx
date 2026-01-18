import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Back office"
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <>
    {children}
   </>
  );
}
