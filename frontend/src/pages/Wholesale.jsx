export default function Wholesale() {
  return (
    <section className="w-full max-w-3xl mx-auto px-gutter py-xl">
      <h1 className="font-display-lg text-display-lg text-primary text-center mb-8">Wholesale Partnerships</h1>
      <div className="font-body-lg text-on-surface-variant space-y-6">
        <p>
          We are always looking to partner with boutiques and lifestyle stores that share our values of craftsmanship and slow fashion. Our handcrafted crochet pieces bring a touch of artisanal warmth to any retail environment.
        </p>
        <h3 className="font-headline-sm text-primary mt-8">Requirements</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>Minimum opening order: $500</li>
          <li>Reorder minimum: $250</li>
          <li>Lead time: 4-6 weeks (all items are handmade to order)</li>
        </ul>
        <div className="bg-surface-container-low p-8 rounded-xl warm-depth mt-8 text-center">
          <h4 className="font-headline-sm mb-4">Interested in carrying Rainbow Crochet?</h4>
          <p className="mb-6">Please email us with your store details and we will get back to you with our line sheet.</p>
          <a href="mailto:wholesale@rainbowcrochet.com" className="bg-primary text-on-primary px-lg py-md rounded-lg font-label-md text-label-md warm-depth hover:translate-y-[-2px] transition-all inline-block">
            Contact Wholesale Team
          </a>
        </div>
      </div>
    </section>
  );
}
