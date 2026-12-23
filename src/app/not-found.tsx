import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { ColophonFooter } from "@/components/ColophonFooter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col justify-between">
      <Masthead />
      <main className="py-24 md:py-36">
        <div className="editorial-container space-y-6">
          <span className="font-mono-meta text-accent block">
            ERROR 404 — ARCHIVE ENTRY MISSING
          </span>
          <h1 className="text-[clamp(2.4rem,6vw,5rem)] leading-[0.98] tracking-[-0.03em] font-normal">
            Page not{" "}
            <em className="font-display-serif italic font-normal">found.</em>
          </h1>
          <p className="text-[15.5px] text-ink-secondary max-w-[46ch] leading-relaxed">
            ไม่พบหน้าที่คุณกำลังค้นหาในสารบัญผลงาน สามารถกลับไปยังหน้าแรกเพื่อเลือกชมโปรเจกต์ทั้งหมดได้
          </p>
          <div className="pt-4">
            <Link
              href="/"
              className="editorial-link font-mono-meta text-ink hover:text-accent transition-colors"
            >
              ← RETURN TO MONOGRAPH
            </Link>
          </div>
        </div>
      </main>
      <ColophonFooter />
    </div>
  );
}
