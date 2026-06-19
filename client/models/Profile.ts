import mongoose, { Schema, model, models } from "mongoose";

const ProfileSchema = new Schema(
  {
    fullName: String,
    title: String,
    about: String,
    phone: String,
    gmail: String,
    linkedin: String,
    github: String,
    imageUrl: String
  },
  { timestamps: true }
);

export default models.Profile || model("Profile", ProfileSchema);