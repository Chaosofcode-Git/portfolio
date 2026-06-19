import mongoose, { Schema, model, models } from "mongoose";

const ProjectSchema = new Schema(
  {
    projectName: String,
    projectLink: String,
    features: [String],
    toolsUsed: [String]
  },
  { timestamps: true }
);

export default models.Project || model("Project", ProjectSchema);