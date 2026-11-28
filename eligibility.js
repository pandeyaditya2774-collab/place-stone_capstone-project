export function checkEligibility(profile, drive) {
  const reasons = [];
  if (!profile) return { eligible: false, reasons: ['Complete your student profile first'] };
  if (Number(profile.cgpa) < Number(drive.minCgpa)) reasons.push(`Minimum CGPA is ${drive.minCgpa}`);
  if (drive.allowedBranches?.length && !drive.allowedBranches.includes(profile.branch)) reasons.push('Your branch is not allowed for this drive');
  if (Number(profile.backlogs) > Number(drive.maxBacklogs)) reasons.push(`Maximum allowed backlogs: ${drive.maxBacklogs}`);
  if (new Date(drive.lastDate) < new Date()) reasons.push('Application deadline has passed');
  if (drive.status !== 'active') reasons.push('This drive is closed');
  return { eligible: reasons.length === 0, reasons };
}
