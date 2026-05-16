export default function ShippingReturns() {
  return (
    <section className="w-full max-w-3xl mx-auto px-gutter py-xl">
      <h1 className="font-display-lg text-display-lg text-primary mb-8">Shipping & Returns</h1>
      <div className="font-body-lg text-on-surface-variant space-y-8">
        <div>
          <h2 className="font-headline-sm text-on-surface mb-4">Shipping Policy</h2>
          <p className="mb-4">
            All our items are handmade with care. Please allow 1-2 weeks for production on most orders. We ship worldwide using plastic-free, sustainable packaging.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Domestic (US):</strong> 3-5 business days via standard shipping.</li>
            <li><strong>International:</strong> 7-14 business days depending on the destination.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-headline-sm text-on-surface mb-4">Returns & Exchanges</h2>
          <p className="mb-4">
            We want you to love your Rainbow Crochet piece. If you are not entirely satisfied, we accept returns within 14 days of delivery.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Items must be in original, unused condition.</li>
            <li>Custom commissions are final sale and cannot be returned.</li>
            <li>Customers are responsible for return shipping costs.</li>
          </ul>
          <p className="mt-4 text-sm text-secondary">
            To initiate a return, please contact our support team.
          </p>
        </div>
      </div>
    </section>
  );
}
