export default function CareGuide() {
  return (
    <section className="w-full max-w-3xl mx-auto px-gutter py-xl">
      <h1 className="font-display-lg text-display-lg text-primary mb-8">Care Guide</h1>
      <div className="font-body-lg text-on-surface-variant space-y-6">
        <p>
          Handcrafted crochet items require special care to maintain their shape, texture, and longevity. Follow these guidelines to keep your Rainbow Crochet pieces looking beautiful for years to come.
        </p>
        
        <div className="bg-surface-container-low p-6 rounded-xl mt-8">
          <h2 className="font-headline-sm text-primary mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined">water_drop</span> Washing
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Always hand wash</strong> your items in cold or lukewarm water using a mild, bleach-free detergent.</li>
            <li>Gently squeeze the suds through the fabric. <strong>Do not scrub, twist, or wring</strong> the item, as this will distort the stitches.</li>
            <li>Rinse thoroughly in cool water until the water runs clear.</li>
          </ul>
        </div>

        <div className="bg-surface-container-low p-6 rounded-xl mt-6">
          <h2 className="font-headline-sm text-primary mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined">dry</span> Drying
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Never hang a wet crochet piece, as the weight of the water will stretch the yarn.</li>
            <li>Lay the item flat on a clean, dry towel. Roll the towel up with the item inside and press gently to remove excess water.</li>
            <li>Unroll and transfer to a fresh, dry towel. Shape the item to its original dimensions (this is called "blocking") and allow it to air dry completely away from direct sunlight.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
