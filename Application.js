import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  drive: { type: mongoose.Schema.Types.ObjectId, ref: 'Drive', required: true, index: true },
  status: { type: String, enum: ['applied', 'test', 'interview', 'selected', 'rejected'], default: 'applied' },
  history: [{ status: { type: String, enum: ['applied', 'test', 'interview', 'selected', 'rejected'] }, note: String, changedAt: { type: Date, default: Date.now } }]
}, { timestamps: true });

applicationSchema.index({ student: 1, drive: 1 }, { unique: true });
applicationSchema.index({ drive: 1, status: 1 });
export default mongoose.model('Application', applicationSchema);
