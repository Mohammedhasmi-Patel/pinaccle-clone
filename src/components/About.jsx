const About = () => (
  <section id="about" className="py-16 bg-gray-50">
    <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
      <img
        src="/images/founder.jpg"
        alt="Founder"
        className="rounded-lg shadow-md"
      />
      <div>
        <h2 className="text-3xl font-bold mb-4">About the Founder</h2>
        <p className="text-gray-700 leading-relaxed">
          Our founder brings years of expertise in accounting, taxation, and
          business consulting. We aim to empower businesses by simplifying
          compliance and enabling financial clarity.
        </p>
      </div>
    </div>
  </section>
);

export default About;
