export default function Contact() {
  return (
    <section className="w-full max-w-2xl mx-auto px-gutter py-xl">
      <h1 className="font-display-lg text-display-lg text-primary text-center mb-8">Contact Us</h1>
      <p className="font-body-lg text-on-surface-variant text-center mb-12">
        Have a question or a custom commission in mind? We'd love to hear from you.
      </p>
      <form className="flex flex-col gap-md bg-surface-container-low p-lg rounded-xl warm-depth">
        <div className="flex flex-col gap-xs">
          <label className="font-label-md text-on-surface" htmlFor="name">Name</label>
          <input 
            type="text" 
            id="name" 
            className="bg-surface border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-secondary w-full py-sm px-xs text-body-md bg-transparent" 
            placeholder="Jane Doe"
          />
        </div>
        <div className="flex flex-col gap-xs">
          <label className="font-label-md text-on-surface" htmlFor="email">Email Address</label>
          <input 
            type="email" 
            id="email" 
            className="bg-surface border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-secondary w-full py-sm px-xs text-body-md bg-transparent" 
            placeholder="jane@example.com"
          />
        </div>
        <div className="flex flex-col gap-xs">
          <label className="font-label-md text-on-surface" htmlFor="message">Message</label>
          <textarea 
            id="message" 
            rows="5"
            className="bg-surface border-2 border-outline-variant focus:ring-0 focus:border-secondary w-full py-sm px-md text-body-md rounded-md bg-transparent resize-none" 
            placeholder="How can we help you?"
          ></textarea>
        </div>
        <button type="button" className="bg-primary text-on-primary px-lg py-md rounded-lg font-label-md text-label-md warm-depth hover:translate-y-[-2px] active:scale-95 transition-all mt-4">
          Send Message
        </button>
      </form>
    </section>
  );
}
