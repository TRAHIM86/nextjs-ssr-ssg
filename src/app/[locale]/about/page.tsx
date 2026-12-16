import { About } from "@/wiews/about";
import { setRequestLocale } from "next-intl/server";

export default async function PageAbout({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <About />;
}
