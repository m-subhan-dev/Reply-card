import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";
import { requireUser } from "@/lib/auth";
import { logOut } from "@/app/actions/auth";
import { btnGhost } from "@/app/_components/ui";
import { BrandMark } from "@/app/_components/brand-mark";

async function Shell({ children }: { children: React.ReactNode }) {
  await io();
  const user = await requireUser();
  return (
    <>
      <header className="border-b border-ink/15 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-lg font-bold">
            <BrandMark size={24} />
            Replycard
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-muted sm:inline">{user.email}</span>
            <form action={logOut}><button className={`${btnGhost} !px-4 !py-1.5`}>Log out</button></form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl px-6 py-10">{children}</main>
    </>
  );
}

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return <Suspense fallback={<p className="p-10 text-muted">Loading…</p>}><Shell>{children}</Shell></Suspense>;
}
