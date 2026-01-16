export const getStyleRecommendation = async (req, res) => {
  try {
    const { category } = req.body;

    const outfitMap = {
      Party: ["black blazer with white shirt", "luxury watch", "leather shoes"],
      Casual: ["oversized t-shirt", "ripped jeans", "sneakers"],
      Office: ["formal shirt", "tailored blazer", "oxford shoes"],
      Vacation: ["hoodie", "cargo pants", "high top sneakers"]
    };

    const selected = outfitMap[category] || outfitMap.Casual;

    const result = selected.map(item => ({
      title: item,
      image: `https://image.pollinations.ai/prompt/${encodeURIComponent(
        item + " fashion model studio lighting full body high quality"
      )}`
    }));

    res.json({ result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Stylist recommendation failed" });
  }
};
