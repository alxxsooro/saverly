import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";

const features = [
  {
    title: "Built for Shopify",
    description:
      "Saverly checks each store's Shopify cart endpoint and page structure to confirm it runs on Shopify before looking for codes, so results are store-specific instead of generic coupon lists.",
  },
  {
    title: "Any URL works",
    description:
      "Paste a product link, a homepage or just the domain. Saverly cleans it up and finds the right store for you.",
  },
  {
    title: "Grows with demand",
    description:
      "Can't find your store? Request it in one click. New stores are added based on what people actually want to buy from.",
  },
  {
    title: "Your codes in one place",
    description:
      "Save the codes you want to use later and keep track of the stores you've requested from your profile.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-t border-neutral-800 bg-black px-4 pt-10 pb-10 sm:px-6 sm:pt-12"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Why <span className="animate-gradient-text">Saverly</span>
          </h2>
          <p className="mt-3 max-w-lg mx-auto text-sm text-white/70">
            Coupon sites are full of expired codes for every store on the internet. Saverly focuses on one platform and does it properly.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {features.map((f) => (
            <Card key={f.title} variant="default" padding="md" className="card-glow border-neutral-800 bg-neutral-900/80">
              <span className="badge-green inline-flex h-8 w-8 items-center justify-center rounded-lg">
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
                  <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                </svg>
              </span>
              <CardHeader className="mt-4 mb-0">
                <CardTitle className="text-base text-white">{f.title}</CardTitle>
                <CardDescription className="mt-1.5 text-sm text-white/70">{f.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
