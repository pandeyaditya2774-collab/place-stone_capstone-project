import jwt from 'jsonwebtoken';
import crypto from 'crypto';

export function createAccessToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_ACCESS_SECRET,
    { expiresIn: `${process.env.ACCESS_TOKEN_MINUTES || 15}m` });
}
export function createRefreshToken(user) {
  return jwt.sign({ id: user._id, nonce: crypto.randomUUID() }, process.env.JWT_REFRESH_SECRET,
    { expiresIn: `${process.env.REFRESH_TOKEN_DAYS || 7}d` });
}
export function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}
export function setRefreshCookie(res, token) {
  res.cookie('refreshToken', token, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax', path: '/api/auth', maxAge: 7 * 24 * 60 * 60 * 1000
  });
}
