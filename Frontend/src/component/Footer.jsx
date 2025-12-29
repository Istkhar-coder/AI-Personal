import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full bg-black/40 backdrop-blur-xl text-white py-14 mt-32"
    >
      <div className="max-w-6xl mx-auto px-6 text-center space-y-7">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-4xl md:text-5xl font-semibold tracking-wide"
        >
          SnapStyle
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed"
        >
          SnapStyle is an AI styling platform built to help you upgrade your fits,
          discover aesthetic looks, and own your personal vibe.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="w-full h-px bg-white/20"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="flex items-center justify-center gap-6 md:gap-10 text-sm md:text-base font-light"
        >
          <a className="hover:text-gray-300 transition-all duration-300 hover:tracking-wide cursor-pointer">
            About
          </a>
          <a className="hover:text-gray-300 transition-all duration-300 hover:tracking-wide cursor-pointer">
            Features
          </a>
          <a className="hover:text-gray-300 transition-all duration-300 hover:tracking-wide cursor-pointer">
            Contact
          </a>
          <a className="hover:text-gray-300 transition-all duration-300 hover:tracking-wide cursor-pointer">
            Privacy
          </a>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="text-xs text-gray-300 mt-6"
        >
          © {new Date().getFullYear()} SnapStyle — All Rights Reserved
        </motion.p>
      </div>
    </motion.footer>
  );
};

export default Footer;
