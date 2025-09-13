const faqs = [
  {
    q: "Do you handle Australian clients only?",
    a: "Yes, our services are tailored for Australian taxation and bookkeeping.",
  },
  {
    q: "What tools do you use?",
    a: "We use Xero, MYOB, QuickBooks, and more.",
  },
  {
    q: "Can I book a free consultation?",
    a: "Yes, use the 'Book Consultation' button anytime.",
  },
];

const FAQs = () => (
  <section id="faqs" className="py-16 bg-gray-50">
    <h2 className="text-3xl font-bold text-center mb-10">FAQs</h2>
    <div className="max-w-3xl mx-auto px-6 space-y-6">
      {faqs.map((f) => (
        <div key={f.q} className="border-b pb-4">
          <h3 className="font-semibold text-lg">{f.q}</h3>
          <p className="text-gray-700 mt-2">{f.a}</p>
        </div>
      ))}
    </div>
  </section>
);

export default FAQs;
