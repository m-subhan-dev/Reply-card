import Link from "next/link";
import { BrandMark } from "./brand-mark";

export function AuthShell({ title, children, footer }: { title: string; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <main className="liner grid min-h-screen place-items-center px-6 py-12">
      <div className="w-full max-w-sm rounded-sm bg-paper p-8 shadow-2xl">
        <Link href="/" className="mb-6 flex items-center gap-2 text-lg font-bold">
          <BrandMark size={24} />
          Replycard
        </Link>
        <h1 className="mb-6 text-3xl font-bold tracking-tight">{title}</h1>
        {children}
        {footer && <div className="mt-6 grid gap-1 text-sm text-muted">{footer}</div>}
      </div>
    </main>
  );
}
