import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="border-t border-neutral-800 bg-black px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl rounded-3xl border border-neutral-800 bg-neutral-900/80 px-6 py-12 text-center sm:px-12">
        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Shopping on a Shopify store today?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/70">
          Check it on Saverly before you pay. It takes a few seconds and it&apos;s free.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" variant="secondary" className="rounded-full bg-white px-8 text-base hover:bg-white/90">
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
