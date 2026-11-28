import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, required: true, minlength: 8, select: false },
  role: { type: String, enum: ['student', 'officer', 'admin'], default: 'student', index: true },
  refreshTokenHash: { type: String, select: false, default: null }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
