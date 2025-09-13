const Hero = () => (
  <section id="home" className="pt-28 pb-16 bg-gray-50 text-center">
    <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
      Your Partner in Growth
    </h1>
    <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
      Stress free bookkeeping & tax compliances for Australian clients.
    </p>
    <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
      <a
        href="#contact"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Book a Free Consultation
      </a>
      <a
        href="/brochure.pdf"
        className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white"
      >
        Download Brochure
      </a>
    </div>
  </section>
);

export default Hero;
