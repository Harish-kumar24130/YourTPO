/* ==========================================================================
   YourTPO Eligibility Engine (FR-9 & FR-10)
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.evaluateRoleEligibility = function (role, student) {
  const reasons = [];
  let eligible = true;

  if (!role || !student) {
    return { eligible: false, reason: 'Missing role or student profile.' };
  }

  const branches = Array.isArray(role.eligibleBranches) ? role.eligibleBranches : [];
  if (!branches.includes(student.branch)) {
    eligible = false;
    reasons.push(`Branch ${student.branch} not in [${branches.join(', ')}]`);
  }

  if (Number(student.cgpa) < Number(role.minCgpa)) {
    eligible = false;
    reasons.push(`Min CGPA ${Number(role.minCgpa).toFixed(2)}, yours is ${Number(student.cgpa).toFixed(2)}`);
  }

  if (Number(student.backlogs) > Number(role.maxBacklogs)) {
    eligible = false;
    reasons.push(`Max backlogs ${role.maxBacklogs}, yours is ${student.backlogs}`);
  }

  if (eligible) {
    reasons.push(
      `${student.branch} eligible • CGPA ${Number(student.cgpa).toFixed(2)} ≥ ${Number(role.minCgpa).toFixed(2)} • ${student.backlogs} backlogs`
    );
  }

  return {
    eligible,
    reason: reasons.join(' · ')
  };
};

window.YourTPO.evaluateDriveEligibility = function (drive, student) {
  const roles = Array.isArray(drive.roles) ? drive.roles : [];
  const roleResults = roles.map((r) => ({
    role: r,
    ...window.YourTPO.evaluateRoleEligibility(r, student)
  }));
  const eligibleRoles = roleResults.filter((r) => r.eligible);
  const isEligible = eligibleRoles.length > 0;

  let summaryReason = '';
  if (isEligible) {
    summaryReason =
      eligibleRoles.length === roles.length
        ? `Eligible for all ${roles.length} role${roles.length > 1 ? 's' : ''} (${eligibleRoles[0].reason})`
        : `Eligible for ${eligibleRoles.length} of ${roles.length} roles: ${eligibleRoles
            .map((e) => e.role.title)
            .join(', ')}`;
  } else {
    summaryReason = roleResults[0] ? roleResults[0].reason : 'No roles listed';
  }

  return {
    isEligible,
    eligibleCount: eligibleRoles.length,
    totalRoles: roles.length,
    roleResults,
    summaryReason
  };
};
