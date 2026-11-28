import asyncHandler from 'express-async-handler';
import Application from '../models/Application.js';

export const branchStats = asyncHandler(async (_req, res) => {
  const stats = await Application.aggregate([
    { $lookup: { from: 'studentprofiles', localField: 'student', foreignField: 'user', as: 'profile' } },
    { $unwind: { path: '$profile', preserveNullAndEmptyArrays: false } },
    { $group: {
      _id: '$profile.branch',
      totalApplications: { $sum: 1 },
      selected: { $sum: { $cond: [{ $eq: ['$status', 'selected'] }, 1, 0] } },
      interview: { $sum: { $cond: [{ $eq: ['$status', 'interview'] }, 1, 0] } }
    }},
    { $project: { _id: 0, branch: '$_id', totalApplications: 1, selected: 1, interview: 1 } },
    { $sort: { branch: 1 } }
  ]);
  res.json(stats);
});
