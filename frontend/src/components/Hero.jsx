import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full max-w-container-max mx-auto px-gutter py-xl md:py-24 overflow-hidden">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-xl items-center"
      >
        <div className="z-10 order-2 md:order-1">
          <motion.span 
            variants={itemVariants}
            className="inline-block px-md py-xs rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md mb-md"
          >
            Artisan Crafted
          </motion.span>
          <motion.h1 
            variants={itemVariants}
            className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-md"
          >
            Hand-hooked with Love
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="font-body-lg text-body-lg text-on-surface-variant mb-lg max-w-[448px]"
          >
            Discover a curated collection of handmade treasures, where every stitch tells a story of heritage, patience, and the warmth of a home studio.
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-wrap gap-md">
            <button className="bg-primary text-on-primary px-lg py-md rounded-lg font-label-md text-label-md warm-depth hover:translate-y-[-2px] active:scale-95 transition-all shadow-md hover:shadow-lg">
              Explore Collection
            </button>
            <button className="border-2 border-secondary text-secondary px-lg py-md rounded-lg font-label-md text-label-md hover:bg-secondary-container/20 transition-all active:scale-95">
              Our Process
            </button>
          </motion.div>
        </div>
        <div className="relative order-1 md:order-2">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grain-overlay rounded-2xl overflow-hidden aspect-[4/5] md:aspect-square warm-depth"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
              alt="A close-up high-resolution photograph of a hand-knitted textured blanket" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwIL4c7sUeMxXga3HjuZyAlj6f7bITn3sq8xMD8X-LzjKEgKut8uvy0rbJBAHBYN2w91qMoWCmrTZ-UIp3NVfWlrELRCp1LY-xkSWRDy5asGXfT_GvMqYUIWr4tlUhlZLqieKRVMD8lBKZg6-iYiVk7zw6V1niaZFEZ5ko8A08SXHcBWnaBir1w-iiai8eTyEgb8UYPQCgJwqISEACZEGDHPyx29toIqTaIcxhW4rfaoJfHp6mMd50_oCvAM72Ciun840r0kVUDUYY" 
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute -bottom-base -left-base md:-left-lg bg-surface-container-high p-md rounded-xl warm-depth max-w-[180px] hidden sm:block"
          >
            <p className="font-label-sm text-label-sm text-secondary italic">"The texture is incredible, you can really feel the care in every row."</p>
          </motion.div>
        </div>
      </motion.div>
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 1 }}
        className="stitched-line h-[2px] w-full mt-xl opacity-20 origin-left"
      ></motion.div>
    </section>
  );
}
