import { About } from "@/wiews/about";
import { Suspense } from "react";

export default async function PageAbout({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <About params={params} />
    </Suspense>
  );
}
