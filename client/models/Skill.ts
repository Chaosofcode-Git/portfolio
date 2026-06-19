import mongoose, { Schema, model, models } from "mongoose";

const SkillSchema = new Schema(
  {
    name: String,
    category: { type: String, enum: ["technical", "soft"] }
  },
  { timestamps: true }
);

export default models.Skill || model("Skill", SkillSchema);