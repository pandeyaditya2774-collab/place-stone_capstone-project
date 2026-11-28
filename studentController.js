import asyncHandler from 'express-async-handler';
import StudentProfile from '../models/StudentProfile.js';

export const getProfile = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id }).populate('user', 'name email');
  if (!profile) { res.status(404); throw new Error('Student profile not found'); }
  res.json(profile);
});

export const updateProfile = asyncHandler(async (req, res) => {
  const allowed = ['rollNumber', 'branch', 'semester', 'cgpa', 'backlogs', 'phone', 'skills'];
  const updates = {};
  for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];
  const profile = await StudentProfile.findOneAndUpdate({ user: req.user._id }, updates, { new: true, runValidators: true }).populate('user', 'name email');
  if (!profile) { res.status(404); throw new Error('Student profile not found'); }
  res.json(profile);
});
