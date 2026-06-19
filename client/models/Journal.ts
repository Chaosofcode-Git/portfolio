import mongoose, { Schema, model, models } from "mongoose";

const JournalSchema = new Schema(
  {
    title: String,
    entry: String,
    type: { type: String, enum: ["certificate", "career", "project", "experience", "skill"] }
  },
  { timestamps: true }
);

export default models.Journal || model("Journal", JournalSchema);