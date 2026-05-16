export default function Gallery() {
  const images = [
    "/products/keychains.jpeg",
    "/products/babybaby bags.webp",
    "/products/bag charms.jpeg",
    "/products/carrybags.webp",
    "/products/grannybag.jpeg",
    "/products/sunflower.png",
    "/products/tulip.png",
    "/products/daisy.png",
    "/products/bouquet.png",
    "/products/phonecase.webp",
    "/products/totebag.webp"
  ];

  return (
    <section className="w-full max-w-container-max mx-auto px-gutter py-xl">
      <h1 className="font-display-lg text-display-lg text-primary text-center mb-12">Gallery</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-md">
        {images.map((src, idx) => (
          <div key={idx} className="grain-overlay rounded-xl overflow-hidden warm-depth aspect-square group">
            <img
              src={src}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Gallery Item"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
