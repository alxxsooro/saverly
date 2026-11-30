"use client";

import { useEffect, useState } from "react";

type Store = { id: string; domain: string; is_shopify: boolean };

export function StoresStrip() {
  const [stores, setStores] = useState<Store[] | null>(null);
  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    if (!apiBase) return;
    let cancelled = false;
    fetch(`${apiBase}/api/stores`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data?.stores) {
          setStores((data.stores as Store[]).filter((s) => s.is_shopify));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [apiBase]);

  if (!stores || stores.length === 0) return null;

  const loop = [...stores, ...stores];

  return (
    <section
      id="stores"
      className="scroll-mt-20 border-t border-neutral-800 bg-black px-4 pt-10 pb-10 sm:px-6 sm:pt-12"
    >
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Stores already on Saverly
        </h2>
        <p className="mt-3 text-sm text-white/70">
          <span className="font-semibold text-[#b5d77a]">{stores.length} Shopify {stores.length === 1 ? "store" : "stores"}</span> and growing with every request.
        </p>
      </div>
      <div className="relative mx-auto mt-8 max-w-5xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee-left gap-3">
          {loop.map((s, i) => (
            <span
              key={`${s.id}-${i}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-neutral-800 bg-neutral-900/80 py-2 pl-2 pr-4 text-sm text-white/80 transition-colors hover:border-[#96bf48]/60 hover:text-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(s.domain)}&sz=64`}
                alt=""
                width={20}
                height={20}
                loading="lazy"
                className="h-5 w-5 rounded-full bg-white object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              {s.domain}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
