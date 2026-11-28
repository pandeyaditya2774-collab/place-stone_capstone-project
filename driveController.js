import asyncHandler from 'express-async-handler';
import Drive from '../models/Drive.js';

export const listDrives = asyncHandler(async (req, res) => {
  const { search, status = 'active' } = req.query;
  const filter = {};
  if (status !== 'all') filter.status = status;
  if (search) filter.$or = [
    { company: { $regex: search, $options: 'i' } },
    { role: { $regex: search, $options: 'i' } }
  ];
  const drives = await Drive.find(filter).populate('createdBy', 'name').sort({ lastDate: 1 });
  res.json(drives);
});

export const getDrive = asyncHandler(async (req, res) => {
  const drive = await Drive.findById(req.params.id).populate('createdBy', 'name');
  if (!drive) { res.status(404); throw new Error('Drive not found'); }
  res.json(drive);
});

export const createDrive = asyncHandler(async (req, res) => {
  const fields = ['company', 'role', 'description', 'location', 'packageLpa', 'minCgpa', 'allowedBranches', 'maxBacklogs', 'lastDate'];
  const data = {};
  fields.forEach(k => { if (req.body[k] !== undefined) data[k] = req.body[k]; });
  const drive = await Drive.create({ ...data, createdBy: req.user._id });
  res.status(201).json(drive);
});

export const updateDrive = asyncHandler(async (req, res) => {
  const drive = await Drive.findById(req.params.id);
  if (!drive) { res.status(404); throw new Error('Drive not found'); }
  if (req.user.role !== 'admin' && String(drive.createdBy) !== String(req.user._id)) { res.status(403); throw new Error('You can only edit drives you created'); }
  const fields = ['company', 'role', 'description', 'location', 'packageLpa', 'minCgpa', 'allowedBranches', 'maxBacklogs', 'lastDate', 'status'];
  fields.forEach(k => { if (req.body[k] !== undefined) drive[k] = req.body[k]; });
  await drive.save();
  res.json(drive);
});

export const deleteDrive = asyncHandler(async (req, res) => {
  const drive = await Drive.findById(req.params.id);
  if (!drive) { res.status(404); throw new Error('Drive not found'); }
  if (req.user.role !== 'admin' && String(drive.createdBy) !== String(req.user._id)) { res.status(403); throw new Error('You can only delete drives you created'); }
  await drive.deleteOne();
  res.json({ message: 'Drive deleted' });
});
