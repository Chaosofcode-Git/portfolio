import mongoose, { Schema, model, models } from "mongoose";

const ExperienceSchema = new Schema(
  {
    companyName: String,
    role: String,
    description: String,
    proofImageUrl: String,
    skillsLearned: [String]
  },
  { timestamps: true }
);

export default models.Experience || model("Experience", ExperienceSchema);