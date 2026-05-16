import ProductGrid from '../components/ProductGrid';

export default function Shop() {
  return (
    <div className="pt-8">
      <div className="max-w-container-max mx-auto px-gutter mb-8">
        <h1 className="font-display-lg text-display-lg text-primary text-center">Shop Our Collection</h1>
        <p className="font-body-lg text-on-surface-variant text-center mt-4 max-w-2xl mx-auto">
          Browse all of our meticulously handcrafted items.
        </p>
      </div>
      <ProductGrid />
    </div>
  );
}
