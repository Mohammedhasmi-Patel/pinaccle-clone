const Contact = () => (
  <section id="contact" className="py-16 bg-white">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <p className="text-gray-700 mb-6">
        We’d love to hear from you. Fill the form below:
      </p>
      <form className="grid gap-4 text-left">
        <input
          type="text"
          placeholder="Your Name"
          className="border rounded p-3 w-full"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border rounded p-3 w-full"
        />
        <textarea
          placeholder="Your Message"
          className="border rounded p-3 w-full"
          rows="4"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </div>
  </section>
);

export default Contact;
