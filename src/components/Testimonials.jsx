const testimonials = [
  { name: "John Smith", text: "They transformed our bookkeeping experience." },
  { name: "Sarah Lee", text: "Professional, reliable, and efficient team." },
  { name: "Michael Brown", text: "Best accounting partner we could ask for!" },
];

const Testimonials = () => (
  <section id="testimonials" className="py-16 bg-white">
    <h2 className="text-3xl font-bold text-center mb-10">Testimonials</h2>
    <div className="max-w-4xl mx-auto grid gap-8 px-6 md:grid-cols-3">
      {testimonials.map((t) => (
        <div key={t.name} className="bg-gray-100 p-6 rounded-lg shadow">
          <p className="italic text-gray-700 mb-4">“{t.text}”</p>
          <h4 className="font-semibold">{t.name}</h4>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
