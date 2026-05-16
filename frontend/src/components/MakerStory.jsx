import { motion } from 'framer-motion';

export default function MakerStory() {
  return (
    <section className="w-full bg-surface-container-low py-xl overflow-hidden">
      <div className="max-w-container-max mx-auto px-gutter grid md:grid-cols-12 gap-lg items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-5 relative"
        >
          <div className="aspect-[3/4] rounded-2xl overflow-hidden warm-depth grain-overlay">
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full object-cover" 
              alt="A candid, warm portrait of a maker in her late thirties" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsFqldXA1J4f8jTxRknXKEwR5m_yg2BDswVg_tOYOg-yF3RrnnVP1sLloZS9ZB3c5Us__pUlQsoKbFcj1vvuMplMD8m9ik-dMfHKboCznwvTJa0t5gieCIydOPfpFbd9uPI5K0c5W-mruXIVhVK3pHYwG-Ks4QWGTc8leEs7VxtVE-FW-FLtxD2rI_078gLW9O31jR2RNaznAlPaNm9nCzzLElPyxW68Q-F8LDTvJfGE3TwdPwfrue_aquRjE_FZoBb6g6PBnyF9-p" 
            />
          </div>
          {/* Stitch pattern decoration */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-md -right-md w-32 h-32 opacity-10 pointer-events-none"
          >
            <svg className="fill-primary" viewBox="0 0 100 100">
              <circle cx="10" cy="10" r="2"></circle><circle cx="30" cy="10" r="2"></circle><circle cx="50" cy="10" r="2"></circle>
              <circle cx="20" cy="30" r="2"></circle><circle cx="40" cy="30" r="2"></circle><circle cx="60" cy="30" r="2"></circle>
              <circle cx="10" cy="50" r="2"></circle><circle cx="30" cy="50" r="2"></circle><circle cx="50" cy="50" r="2"></circle>
            </svg>
          </motion.div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="md:col-span-7 md:pl-lg"
        >
          <h4 className="font-label-md text-label-md text-secondary mb-xs">The Maker's Story</h4>
          <h2 className="font-display-lg text-headline-md md:text-display-lg text-on-surface mb-md italic">Elena Vance</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-md leading-relaxed">
            "For me, crochet isn't just a hobby; it's a connection to my grandmother's porch and the rhythmic clinking of hooks that defined my childhood. Every piece I create at Rainbow Crochet is designed to bring that same sense of heritage and enduring comfort into your home."
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant mb-lg leading-relaxed">
            Working primarily with ethically sourced 100% natural fibers, Elena spends weeks on single commissions, ensuring that the tension and weight of every piece are perfect for a lifetime of use.
          </p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex items-center gap-md"
          >
            <img className="w-16 h-16 rounded-full object-cover grayscale opacity-50" alt="Close up of artisan hands holding a wooden crochet hook" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm_iwCKcj-tPVZUZZVrOUy8Sqppoj2b-mBjTQgBUEDvIY6uHBJoyqBura3UCfv-0jCZFOtUIVhp2bfovPiAbSh7OSyc7qbqcROaX50PYDTy1d87GZAWppAMZRWw_wXeq6ttKkSJbV0tlY3X1hx6llVeEY6CTjnfBgogES3z9XsrbwyZTEy8LxMKBdJuXSeX_7orOY-ntoIEha1RScEzepTOKYDNQyJ2z98MHqAckPOE7NTlkT0Q-fwN0wU7HjNHY2OK8OyAeQSLj--" />
            <div>
              <p className="font-label-md text-label-md text-primary uppercase tracking-widest">Since 2012</p>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Handcrafted in Portland, Oregon</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
