const services = [
  {
    title: "Taxation Compliance",
    desc: "Navigate Australian tax complexities with ease.",
    img: "/images/tax.jpg",
  },
  {
    title: "Financial Accounting",
    desc: "Turning complex data into actionable insights.",
    img: "/images/accounting.jpg",
  },
  {
    title: "Bookkeeping",
    desc: "Accurate and streamlined record-keeping.",
    img: "/images/bookkeeping.jpg",
  },
  {
    title: "Software Training",
    desc: "Proficiency in modern accounting tools.",
    img: "/images/training.jpg",
  },
];

const Services = () => (
  <section id="services" className="py-16 bg-white">
    <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
      {services.map((s) => (
        <div
          key={s.title}
          className="bg-gray-100 rounded-lg shadow hover:shadow-lg transition"
        >
          <img
            src={s.img}
            alt={s.title}
            className="h-40 w-full object-cover rounded-t-lg"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-700">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Services;
