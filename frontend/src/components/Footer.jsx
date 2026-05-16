import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <>
      <section className="w-full max-w-container-max mx-auto px-gutter py-xl">
        <div className="grid md:grid-cols-3 gap-lg border-t border-outline-variant/30 pt-xl">
          <div className="flex flex-col gap-sm">
            <span className="material-symbols-outlined text-secondary text-3xl">eco</span>
            <h4 className="font-headline-sm text-headline-sm">Ethically Sourced</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">We only use natural fibers from suppliers who treat their workers and animals with respect.</p>
          </div>
          <div className="flex flex-col gap-sm">
            <span className="material-symbols-outlined text-secondary text-3xl">history_edu</span>
            <h4 className="font-headline-sm text-headline-sm">Heritage Design</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">Patterns inspired by decades of family tradition, modernized for contemporary living.</p>
          </div>
          <div className="flex flex-col gap-sm">
            <span className="material-symbols-outlined text-secondary text-3xl">local_shipping</span>
            <h4 className="font-headline-sm text-headline-sm">Plastic-Free Shipping</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">Your order arrives in 100% recyclable, beautiful packaging that protects the earth.</p>
          </div>
        </div>
      </section>
      <footer className="w-full py-xl px-gutter max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start gap-lg bg-surface-container-high dark:bg-surface-container-lowest border-t border-outline-variant/20">
        <div className="max-w-[320px]">
          <span className="font-headline-md text-headline-md italic text-on-surface dark:text-on-background mb-md block">Rainbow Crochet</span>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md">Hand-hooked with patience and heritage. Bringing artisanal warmth to your modern lifestyle.</p>
          <p className="text-on-tertiary-fixed-variant font-label-sm text-label-sm">© 2024 Rainbow Crochet. Hand-hooked with patience and heritage.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-xl w-full md:w-auto">
          <div className="flex flex-col gap-sm">
            <h5 className="font-label-md text-label-md text-primary uppercase">Explore</h5>
            <Link to="/shop" className="text-on-surface-variant dark:text-on-tertiary-fixed-variant font-label-sm text-label-sm hover:text-secondary transition-colors duration-200">Shop All</Link>
            <Link to="/new-arrivals" className="text-on-surface-variant dark:text-on-tertiary-fixed-variant font-label-sm text-label-sm hover:text-secondary transition-colors duration-200">New Arrivals</Link>
            <Link to="/gift-cards" className="text-on-surface-variant dark:text-on-tertiary-fixed-variant font-label-sm text-label-sm hover:text-secondary transition-colors duration-200">Gift Cards</Link>
            <Link to="/wholesale" className="text-on-surface-variant dark:text-on-tertiary-fixed-variant font-label-sm text-label-sm hover:text-secondary transition-colors duration-200">Wholesale</Link>
          </div>
          <div className="flex flex-col gap-sm">
            <h5 className="font-label-md text-label-md text-primary uppercase">Support</h5>
            <Link to="/shipping-returns" className="text-on-surface-variant dark:text-on-tertiary-fixed-variant font-label-sm text-label-sm hover:text-secondary transition-colors duration-200">Shipping & Returns</Link>
            <Link to="/care-guide" className="text-on-surface-variant dark:text-on-tertiary-fixed-variant font-label-sm text-label-sm hover:text-secondary transition-colors duration-200">Care Guide</Link>
            <Link to="/sustainability" className="text-on-surface-variant dark:text-on-tertiary-fixed-variant font-label-sm text-label-sm hover:text-secondary transition-colors duration-200">Sustainability</Link>
            <Link to="/privacy" className="text-on-surface-variant dark:text-on-tertiary-fixed-variant font-label-sm text-label-sm hover:text-secondary transition-colors duration-200">Privacy</Link>
          </div>
          <div className="flex flex-col gap-sm col-span-2 md:col-span-1">
            <h5 className="font-label-md text-label-md text-primary uppercase">Connect</h5>
            <div className="flex gap-md mb-xs">
              <button className="material-symbols-outlined text-secondary hover:text-primary transition-colors">share</button>
              <button className="material-symbols-outlined text-secondary hover:text-primary transition-colors">mail</button>
              <button className="material-symbols-outlined text-secondary hover:text-primary transition-colors">camera</button>
            </div>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Join our newsletter for 10% off your first handcrafted item.</p>
            <div className="flex">
              <input className="bg-surface border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-secondary w-full py-xs px-0 text-sm" placeholder="Email address" type="email" />
              <button className="material-symbols-outlined text-secondary ml-xs">chevron_right</button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
