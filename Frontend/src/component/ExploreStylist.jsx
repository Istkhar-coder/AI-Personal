import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaTshirt, FaUserTie, FaUmbrellaBeach, FaGlassCheers } from "react-icons/fa";

const ExploreStylist = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const outfits = [
    { title: "Casual", icon: <FaTshirt /> },
    { title: "Office", icon: <FaUserTie /> },
    { title: "Vacation", icon: <FaUmbrellaBeach /> },
    { title: "Party", icon: <FaGlassCheers /> },
  ];
  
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
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ category })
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
    <div className="p-10">
      <h1 className="text-4xl mb-6">Personal Stylist</h1>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {outfits.map((item, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-purple-600 text-white rounded"
            onClick={() => handleCategoryClick(item.title)}
          >
            {item.title}
          </motion.button>
        ))}
      </div>

      {loading && <p>Loading suggestions...</p>}

      {recommendations.length > 0 && (
        <div className="bg-gray-100 p-5 rounded">
          <h2 className="font-bold mb-2">Recommendations:</h2>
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

export default ExploreStylist;
