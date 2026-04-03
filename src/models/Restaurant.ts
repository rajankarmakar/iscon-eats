import mongoose, { Document, Schema } from "mongoose";

export interface IRestaurantDoc extends Document {
  name: string;
  address: string;
  division: string;
  district: string;
  upazila?: string;
  phone?: string;
  imageUrl?: string;
  mapUrl?: string;
  addedBy: string;
  addedByName?: string;
  createdAt: Date;
  updatedAt: Date;
}

const RestaurantSchema = new Schema<IRestaurantDoc>(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    division: { type: String, required: true },
    district: { type: String, required: true },
    upazila: { type: String },
    phone: { type: String, trim: true },
    imageUrl: { type: String },
    mapUrl: { type: String },
    addedBy: { type: String, required: true }, // Clerk userId
    addedByName: { type: String },
  },
  { timestamps: true }
);

RestaurantSchema.index({ name: "text", address: "text" });
RestaurantSchema.index({ division: 1, district: 1, upazila: 1 });

export const Restaurant =
  mongoose.models.Restaurant ||
  mongoose.model<IRestaurantDoc>("Restaurant", RestaurantSchema);
