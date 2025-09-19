// src/models/Contact.ts
import mongoose, { Model, Document } from "mongoose";

export interface IContact extends Document {
  name: string;
  id: string;
  status?: string;
  location?: string;
  verified?: boolean;
  referral?: string;
  value?: number;
  avatar?: string;
}

const ContactSchema = new mongoose.Schema<IContact>({
  name: { type: String, required: true },
  id: { type: String, required: true },
  status: { type: String, default: "Inactive" },
  location: { type: String, default: "" },
  verified: { type: Boolean, default: false },
  referral: { type: String, default: "" },
  value: { type: Number, default: 0 },
   avatar: {
    type: String,
    default:
      "https://raw.githubusercontent.com/origin-space/origin-images/refs/heads/main/exp1/avatar-40-13_fyeref.jpg", // fallback avatar
  },
});

const Contact: Model<IContact> = (mongoose.models.Contact as Model<IContact>) || mongoose.model<IContact>("Contact", ContactSchema);
export default Contact;
