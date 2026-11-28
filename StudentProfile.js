import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  rollNumber: { type: String, trim: true, default: '' },
  branch: { type: String, required: true, trim: true },
  semester: { type: Number, min: 1, max: 12, default: 1 },
  cgpa: { type: Number, required: true, min: 0, max: 10 },
  backlogs: { type: Number, required: true, min: 0, default: 0 },
  phone: { type: String, trim: true, default: '' },
  skills: [{ type: String, trim: true }]
}, { timestamps: true });

export default mongoose.model('StudentProfile', profileSchema);
