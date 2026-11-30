import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="border-t border-neutral-800 bg-black px-4 py-16 sm:px-6 sm:py-20">
      <div className="cta-gradient mx-auto max-w-3xl overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12">
        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Shopping on a <span className="animate-gradient-text">Shopify store</span> today?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/70">
          Check it on Saverly before you pay. It takes a few seconds and it&apos;s free.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" variant="secondary" className="btn-shopify rounded-full px-8 text-base">
            <Link href="/signup">Get Started</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full border-white/40 px-8 text-base text-white hover:bg-white/10">
            <Link href="/login">Log in</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
