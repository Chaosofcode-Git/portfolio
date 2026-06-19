import mongoose, { Schema, model, models } from "mongoose";

const CertificateSchema = new Schema(
  {
    organizationName: String,
    certificateName: String,
    credentialLink: String,
    journalNote: String,
    proofImageUrl: String
  },
  { timestamps: true }
);

export default models.Certificate || model("Certificate", CertificateSchema);