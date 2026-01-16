import { motion } from "framer-motion";

const blogs = [
  {
    era: "90s Streetwear",
    quote: "Where rebellion met baggy silhouettes.",
    image:
      "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80",
    styles: ["Baggy Jeans", "Graphic Tees", "Sneakers", "Hip-Hop Vibes"]
  },
  {
    era: "Y2K 2000s",
    quote: "Bold, shiny, and unapologetically futuristic.",
    image:
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=900&q=80",
    styles: ["Low-rise Jeans", "Crop Tops", "Metallic Shades", "Pop Aesthetic"]
  },
  {
    era: "Gen-Z Street",
    quote: "Comfort meets experimental self-expression.",
    image:
      "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?auto=format&fit=crop&w=900&q=80",
    styles: ["Oversized Hoodies", "Chunky Sneakers", "Cargo Pants", "Layered Fits"]
  },
  {
    era: "Luxury Aesthetic",
    quote: "Minimal, powerful, timeless.",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
    styles: ["Tailored Blazers", "Neutral Colors", "Premium Fabrics", "Clean Cuts"]
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 px-6 py-20">
      <h1 className="text-5xl font-extrabold text-center mb-6 bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
        Fashion Through Generations
      </h1>

      <p className="text-center max-w-3xl mx-auto text-gray-600 mb-20 text-lg">
        Explore how fashion evolved across decades — from rebellious streetwear
        to clean luxury. Every generation tells a story through style.
      </p>

      <div className="space-y-32 max-w-6xl mx-auto">
        {blogs.map((blog, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`flex flex-col ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            } items-center gap-12`}
          >
            {/* Image */}
            <div className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={blog.image}
                alt={blog.era}
                className="w-full h-[400px] object-cover hover:scale-105 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl font-bold mb-4">{blog.era}</h2>
              <p className="italic text-indigo-600 mb-6 text-lg">
                “{blog.quote}”
              </p>

              <div className="grid grid-cols-2 gap-4">
                {blog.styles.map((style, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-3 bg-white rounded-xl shadow text-sm font-medium text-gray-700"
                  >
                    {style}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
