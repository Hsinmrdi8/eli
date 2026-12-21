import { WaxSeal } from "@/components/WaxSeal";

export default function HomePage() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6 py-12">
      <div className="text-center space-y-5">
        <WaxSeal size="lg" variant="monogram" className="mx-auto" />

        <div className="space-y-2 pt-1">
          <p className="font-[family-name:var(--font-amiri)] text-lg text-[#FAF3E6]/95">
            فضای خصوصی دونفره
          </p>
          <p
            dir="ltr"
            className="font-[family-name:var(--font-cormorant)] italic text-xs tracking-[0.22em] text-[#FAF3E6]/55 uppercase"
          >
            h · e
          </p>
        </div>
      </div>
    </main>
  );
}
