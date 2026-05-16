export default function GiftCards() {
  return (
    <section className="w-full max-w-container-max mx-auto px-gutter py-xl">
      <h1 className="font-display-lg text-display-lg text-primary text-center mb-8">Gift Cards</h1>
      <div className="max-w-2xl mx-auto text-center">
        <p className="font-body-lg text-on-surface-variant mb-12">
          Give the gift of handcrafted warmth. Our digital gift cards are perfect for anyone who appreciates the art of crochet and slow fashion.
        </p>
        <div className="bg-surface-container-low p-12 rounded-xl warm-depth flex flex-col items-center gap-md">
          <span className="material-symbols-outlined text-primary text-6xl">featured_seasonal_and_gifts</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Rainbow Crochet Gift Card</h2>
          <p className="font-body-md text-on-surface-variant">Delivered instantly by email with instructions to redeem at checkout.</p>
          <div className="flex gap-sm mt-6">
            <button className="border-2 border-secondary text-secondary px-lg py-sm rounded-lg hover:bg-secondary-container/20 transition-all">$25</button>
            <button className="border-2 border-secondary text-secondary px-lg py-sm rounded-lg hover:bg-secondary-container/20 transition-all">$50</button>
            <button className="border-2 border-secondary text-secondary px-lg py-sm rounded-lg hover:bg-secondary-container/20 transition-all">$100</button>
          </div>
          <button className="bg-primary text-on-primary px-xl py-md rounded-lg font-label-md text-label-md warm-depth hover:translate-y-[-2px] active:scale-95 transition-all mt-4">
            Purchase
          </button>
        </div>
      </div>
    </section>
  );
}
