import heroImg from "../assets/banner.png";

function Hero() {
  return (
    <section className="bg-gray-100 py-20 px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <div>
          <span className="bg-purple-100 text-purple-600 px-4 py-1 rounded-full text-sm">
            🔵 New: AI-Powered Tools Available
          </span>

          <h1 className="text-5xl font-bold text-gray-800 mt-6">
            Supercharge Your <br /> Digital Workflow
          </h1>

          <p className="text-gray-500 mt-4">
            Access premium AI tools, design assets, templates, and productivity software.
          </p>
        </div>

        {/* Right */}
        <div>
          <img src={heroImg} alt="banner" className="rounded-xl" />
        </div>

      </div>
    </section>
  );
}

export default Hero;