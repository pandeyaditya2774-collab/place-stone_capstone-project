import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

export const listUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().select('name email role createdAt').sort({ createdAt: -1 });
  res.json(users);
});
export const changeRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!['student', 'officer', 'admin'].includes(role)) { res.status(400); throw new Error('Invalid role'); }
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('name email role');
  if (!user) { res.status(404); throw new Error('User not found'); }
  res.json(user);
});
