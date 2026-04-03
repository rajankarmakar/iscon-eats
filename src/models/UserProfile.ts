import mongoose, { Document, Schema } from "mongoose";

export interface IUserProfileDoc extends Document {
  clerkId: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserProfileSchema = new Schema<IUserProfileDoc>(
  {
    clerkId: { type: String, required: true, unique: true },
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

export const UserProfile =
  mongoose.models.UserProfile ||
  mongoose.model<IUserProfileDoc>("UserProfile", UserProfileSchema);
