import asyncHandler from 'express-async-handler';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import StudentProfile from '../models/StudentProfile.js';
import { createAccessToken, createRefreshToken, hashToken, setRefreshCookie } from '../utils/tokens.js';

const issueTokens = async (user, res) => {
  const refresh = createRefreshToken(user);
  user.refreshTokenHash = hashToken(refresh);
  await user.save();
  setRefreshCookie(res, refresh);
  return createAccessToken(user);
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, branch, cgpa, backlogs } = req.body;
  if (!name || !email || !password || !branch || cgpa === undefined) {
    res.status(400); throw new Error('Name, email, password, branch and CGPA are required');
  }
  if (password.length < 8) { res.status(400); throw new Error('Password must be at least 8 characters'); }
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) { res.status(409); throw new Error('Email is already registered'); }
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role: 'student' });
  await StudentProfile.create({ user: user._id, branch, cgpa, backlogs: backlogs ?? 0 });
  const accessToken = await issueTokens(user, res);
  res.status(201).json({ accessToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password || '', user.password))) {
    res.status(401); throw new Error('Invalid email or password');
  }
  const accessToken = await issueTokens(user, res);
  res.json({ accessToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) { res.status(401); throw new Error('Refresh token missing'); }
  let decoded;
  try { decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET); }
  catch { res.status(401); throw new Error('Refresh token expired or invalid'); }
  const user = await User.findById(decoded.id).select('+refreshTokenHash');
  if (!user || !user.refreshTokenHash || user.refreshTokenHash !== hashToken(token)) {
    if (user) { user.refreshTokenHash = null; await user.save(); }
    res.status(401); throw new Error('Refresh token is no longer valid');
  }
  const accessToken = await issueTokens(user, res);
  res.json({ accessToken });
});

export const logout = asyncHandler(async (req, res) => {
  req.user.refreshTokenHash = null;
  await req.user.save();
  res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'lax', path: '/api/auth' });
  res.json({ message: 'Logged out successfully' });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } });
});
