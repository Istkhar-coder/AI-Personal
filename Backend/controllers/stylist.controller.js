export const getStyleRecommendation = async (req, res) => {
  try {
    const { category, mood } = req.body;
    res.json({
      result: `Dummy outfit suggestion for Category: ${category}, Mood: ${mood || "Neutral"}`
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Stylist recommendation failed" });
  }
};
