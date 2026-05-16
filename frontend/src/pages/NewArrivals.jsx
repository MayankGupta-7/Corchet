import ProductGrid from '../components/ProductGrid';

export default function NewArrivals() {
  return (
    <div className="pt-8">
      <div className="max-w-container-max mx-auto px-gutter mb-8 text-center">
        <h1 className="font-display-lg text-display-lg text-primary">New Arrivals</h1>
        <p className="font-body-lg text-on-surface-variant mt-4 max-w-2xl mx-auto">
          Discover our latest handcrafted crochet items. Fresh designs, timeless comfort.
        </p>
      </div>
      <ProductGrid />
    </div>
  );
}
