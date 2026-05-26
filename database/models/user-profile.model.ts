import { Schema, model, models, type Document, type Model } from 'mongoose';

export interface UserProfileDocument extends Document {
  userId?: string;
  email: string;
  fullName: string;
  country: string;
  investmentGoals: string;
  riskTolerance: string;
  preferredIndustry: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserProfileSchema = new Schema<UserProfileDocument>(
  {
    userId: { type: String, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    investmentGoals: { type: String, required: true, trim: true },
    riskTolerance: { type: String, required: true, trim: true },
    preferredIndustry: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

UserProfileSchema.index({ email: 1 }, { unique: true });
UserProfileSchema.index({ userId: 1 }, { unique: true, sparse: true });

export const UserProfile: Model<UserProfileDocument> =
  (models?.UserProfile as Model<UserProfileDocument>) ||
  model<UserProfileDocument>('UserProfile', UserProfileSchema);
