import asyncHandler from 'express-async-handler';
import Application from '../models/Application.js';
import Drive from '../models/Drive.js';
import StudentProfile from '../models/StudentProfile.js';
import { checkEligibility } from '../utils/eligibility.js';

export const applyToDrive = asyncHandler(async (req, res) => {
  const drive = await Drive.findById(req.params.driveId);
  if (!drive) { res.status(404); throw new Error('Drive not found'); }
  const profile = await StudentProfile.findOne({ user: req.user._id });
  const result = checkEligibility(profile, drive);
  if (!result.eligible) { res.status(400); throw new Error(`Not eligible: ${result.reasons.join('; ')}`); }
  const application = await Application.create({
    student: req.user._id, drive: drive._id, status: 'applied',
    history: [{ status: 'applied', note: 'Application submitted' }]
  });
  res.status(201).json(application);
});

export const myApplications = asyncHandler(async (req, res) => {
  const apps = await Application.find({ student: req.user._id }).populate('drive').sort({ createdAt: -1 });
  res.json(apps);
});

export const eligibleNotApplied = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });
  const drives = await Drive.find({ status: 'active', lastDate: { $gte: new Date() } }).sort({ lastDate: 1 });
  const applied = await Application.find({ student: req.user._id }).distinct('drive');
  const appliedSet = new Set(applied.map(String));
  const result = drives.filter(d => !appliedSet.has(String(d._id)) && checkEligibility(profile, d).eligible);
  res.json(result);
});

export const driveApplicants = asyncHandler(async (req, res) => {
  const drive = await Drive.findById(req.params.driveId);
  if (!drive) { res.status(404); throw new Error('Drive not found'); }
  if (req.user.role !== 'admin' && String(drive.createdBy) !== String(req.user._id)) { res.status(403); throw new Error('Not allowed to view these applicants'); }
  const apps = await Application.find({ drive: drive._id }).populate('student', 'name email').sort({ createdAt: -1 });
  res.json(apps);
});

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status, note = '' } = req.body;
  const allowed = ['applied', 'test', 'interview', 'selected', 'rejected'];
  if (!allowed.includes(status)) { res.status(400); throw new Error('Invalid application status'); }
  const application = await Application.findById(req.params.id).populate('drive');
  if (!application) { res.status(404); throw new Error('Application not found'); }
  if (req.user.role !== 'admin' && String(application.drive.createdBy) !== String(req.user._id)) { res.status(403); throw new Error('Not allowed to update this application'); }
  application.status = status;
  application.history.push({ status, note, changedAt: new Date() });
  await application.save();
  res.json(application);
});
