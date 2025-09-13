const Footer = () => (
  <footer className="bg-gray-900 text-white py-6 mt-10">
    <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
      <p>
        © {new Date().getFullYear()} Pinnacle Advisors. All rights reserved.
      </p>
      <div className="flex space-x-4 mt-4 md:mt-0">
        <a href="#privacy" className="hover:underline">
          Privacy Policy
        </a>
        <a href="#terms" className="hover:underline">
          Terms of Service
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
