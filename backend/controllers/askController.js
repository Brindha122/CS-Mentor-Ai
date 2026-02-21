const handleAsk = async (req, res) => {
  const { question, subject } = req.body;

  if (!question || !subject) {
    return res.status(400).json({
      error: "Question and subject are required"
    });
  }

  res.json({
    answer: `You asked about ${subject}: ${question}`
  });
};

module.exports = { handleAsk };