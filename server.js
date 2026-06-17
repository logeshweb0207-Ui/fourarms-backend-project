const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb://127.0.0.1:27017/fourarms_feedback"
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const FeedbackSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Feedback = mongoose.model("Feedback", FeedbackSchema);

app.post("/api/feedback", async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();

    res.status(201).json({
      success: true,
      message: "Feedback Saved Successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to Save Feedback"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});