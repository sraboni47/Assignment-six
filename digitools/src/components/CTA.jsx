export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#4F39F6] to-[#9514FA] text-white text-center">
      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-4">
          Ready To Transform Your Workflow?
        </h2>

        <p className="text-white/80 mb-8 text-sm">
          Join thousands of professionals who are already using Digitools to work smarter.
          <br />
          Start your free trial today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">

          <button className="bg-white px-6 py-3 rounded-full font-medium">
            <span className="bg-gradient-to-r from-[#4F39F6] to-[#9514FA] bg-clip-text text-transparent">
              Explore Products
            </span>
          </button>

          <button className="border border-white px-6 py-3 rounded-full font-medium">
            View Pricing
          </button>

        </div>

        <p className="text-white/70 text-sm">
          14-day free trial • No credit card required • Cancel anytime
        </p>

      </div>
    </section>
  );
}