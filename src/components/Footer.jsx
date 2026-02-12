import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="text-gray-100"
      style={{
        background: "linear-gradient(90deg, #2563eb, #7c3aed)", // same as header
      }}
    >
      <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Left - Brand */}
        <p className="text-sm text-center md:text-left">
          © {new Date().getFullYear()} <span className="font-semibold ">ReactPro</span>. All rights reserved.
        </p>

        {/* Center - Links */}
<div className="flex gap-4 text-sm">
  <a
    href="#"
    className="text-white hover:text-teal-400 hover:!text-teal-400 transition-colors"
  >
    Privacy
  </a>
  <a
    href="#"
    className="text-white hover:text-teal-400 hover:!text-teal-400 transition-colors"
  >
    Terms
  </a>
  <a
    href="#"
    className="text-white hover:text-teal-400 hover:!text-teal-400 transition-colors"
  >
    Contact
  </a>
</div>
        {/* Right - Social Icons */}
        <div className="flex gap-3">
          <a href="#" className="text-white hover:text-cyan-300 transition-colors">
            <FaFacebookF size={16} />
          </a>
          <a href="#" className="text-white hover:text-sky-300 transition-colors">
            <FaTwitter size={16} />
          </a>
          <a href="#" className="text-white hover:text-blue-300 transition-colors">
            <FaLinkedinIn size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
