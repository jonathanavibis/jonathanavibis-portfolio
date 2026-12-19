import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProject extends Document {
  title: string;
  desc: string;
  longDesc: string;
  img: string;
  link: string;
  isLatest: boolean;
  category: string;
  tags: string[];
  order?: number;
  createdAt: Date;
}

const ProjectSchema: Schema = new Schema({
  title: { type: String, required: true, trim: true },
  desc: { type: String, required: true, trim: true },
  longDesc: { type: String, required: true, trim: true },
  img: { type: String, required: true, trim: true },
  link: { type: String, default: '#', trim: true },
  isLatest: { type: Boolean, default: false },
  category: { type: String, required: true, trim: true },
  tags: { type: [String], default: [] },
  order: { type: Number, required: false },
  createdAt: { type: Date, default: Date.now },
});

const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);

export default Project;
