import mongoose from 'mongoose';

const driveSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, default: '', maxlength: 3000 },
  location: { type: String, default: 'Not specified' },
  packageLpa: { type: Number, min: 0, default: 0 },
  minCgpa: { type: Number, required: true, min: 0, max: 10 },
  allowedBranches: { type: [String], default: [] }, // [] means all branches
  maxBacklogs: { type: Number, required: true, min: 0, default: 0 },
  lastDate: { type: Date, required: true, index: true },
  status: { type: String, enum: ['active', 'closed'], default: 'active', index: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

driveSchema.index({ company: 'text', role: 'text', description: 'text' });
export default mongoose.model('Drive', driveSchema);
