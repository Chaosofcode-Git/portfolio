import mongoose, { Schema, model, models } from "mongoose";

const CareerSchema = new Schema(
  {
    institutionName: String,
    courseName: String,
    from: String,
    to: String,
    description: String
  },
  { timestamps: true }
);

export default models.Career || model("Career", CareerSchema);