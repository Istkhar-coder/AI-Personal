import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaTshirt, FaUserTie, FaCrown, FaLock } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

const categories = [
  {
    title: "Casual Vibes",
    key: "Casual",
    desc: "Everyday comfort meets modern style.",
    icon: <FaTshirt className="text-4xl text-indigo-700" />,
    color: "from-indigo-50 to-white",
  },
  {
    title: "Formal Fits",
    key: "Office",
    desc: "Dress to impress with tailored elegance.",
    icon: <FaUserTie className="text-4xl text-purple-700" />,
    color: "from-purple-50 to-white",
  },
  {
    title: "Party Glam",
    key: "Party",
    desc: "Sparkle and shine for your next big night.",
    icon: <FaCrown className="text-4xl text-pink-700" />,
    color: "from-pink-50 to-white",
  },
  {
    title: "Streetwear Edge",
    key: "Vacation",
    desc: "Bold, trendy, and effortlessly cool.",
    icon: <FaLock className="text-4xl text-blue-700" />,
    color: "from-blue-50 to-white",
  },
];

const ExplorePage = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCategoryClick = async (category) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      return;
    }

    setLoading(true);
    setRecommendations([]);

    try {
      const res = await fetch("http://localhost:5000/api/stylist/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ category }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Request failed");
        return;
      }

      setRecommendations(data.result);
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 px-6 py-20">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="text-center"
      >
        <h2 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Explore Your Style
        </h2>
        <p className="text-lg text-gray-600 mt-3">
          Scroll down to discover outfit ideas for different occasions.
        </p>
      </motion.div>

      {/* Categories */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
        {categories.map((item, index) => (
          <motion.div
            key={index}
            onClick={() => handleCategoryClick(item.key)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.12 }}
            whileHover={{
              scale: 1.03,
              y: -4,
              boxShadow: "0 12px 30px rgba(120, 80, 200, 0.18)",
            }}
            className={`bg-gradient-to-br ${item.color} border border-gray-200 rounded-2xl p-6 flex items-center justify-between cursor-pointer hover:border-indigo-300`}
          >
            <div className="flex items-center gap-4">
              {item.icon}
              <div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-600 mt-1">{item.desc}</p>
              </div>
            </div>
            <FiArrowRight className="text-2xl text-gray-700" />
          </motion.div>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <p className="mt-8 text-center text-gray-600">
          Loading recommendations...
        </p>
      )}

      {/* Results */}
      {recommendations.length > 0 && (
        <div className="bg-gray-100 p-5 rounded mt-8 max-w-xl mx-auto">
          <h2 className="font-bold mb-2 text-lg">Recommendations:</h2>
          <ul className="list-disc ml-5">
            {recommendations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ExplorePage;
