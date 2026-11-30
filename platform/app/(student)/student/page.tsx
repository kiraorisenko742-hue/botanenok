import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { landingUrl } from "@/lib/landing";

async function StudentHomeContent() {
  await connection();
  const session = await auth();
  if (session?.user?.role === "STUDENT") {
    redirect("/courses");
  }

  redirect(landingUrl());
  return null;
}

export default function StudentHomePage() {
  return (
    <Suspense
      fallback={
        <p className="px-6 py-12 text-center text-sm text-zinc-500">Загрузка…</p>
      }
    >
      <StudentHomeContent />
    </Suspense>
  );
}