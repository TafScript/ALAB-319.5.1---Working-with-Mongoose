import mongoose from "mongoose";

const gradesSchema = new mongoose.Schema({
  learner_id: {
    type: Number,
    required: true,
  },
  class_id: {
    type: Number,
    required: true,
  },
  scores: [
    {
      type: {
        type: String,
      },
    },
    {
      score: {
        type: Number,
      },
    },
  ],
});

const Grades = mongoose.model("grades", gradesSchema, "grades");

export default Grades;
