/* ==========================================================================
   YourTPO CSV Bulk Upload Parser & Validator (FR-21)
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.parseDriveCSV = function (csvText) {
  if (!csvText || typeof csvText !== 'string') {
    return { valid: [], errors: [{ row: 1, message: 'CSV input is empty.' }] };
  }

  const lines = csvText.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) {
    return {
      valid: [],
      errors: [{ row: 1, message: 'CSV must include a header row and at least one data row.' }]
    };
  }
  if (lines.length > 501) {
    return {
      valid: [],
      errors: [{ row: 1, message: 'CSV exceeds maximum limit of 500 rows per batch.' }]
    };
  }

  const splitCsvRow = (line) => {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };

  const validBranches = window.YourTPO.BRANCHES || ['CSE', 'MNC', 'ECE', 'EE', 'ME', 'CE', 'CHE', 'EP'];
  const valid = [];
  const errors = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = splitCsvRow(lines[i]);
    const [
      company,
      type,
      status,
      roleTitle,
      branchesRaw,
      minCgpaRaw,
      maxBacklogsRaw,
      ctcRaw,
      stipendRaw,
      location,
      deadline
    ] = cols;
    const rowNum = i + 1;

    if (!company) {
      errors.push({ row: rowNum, message: 'Missing company name.' });
      continue;
    }
    if (!roleTitle) {
      errors.push({ row: rowNum, message: `${company}: Missing role_title.` });
      continue;
    }

    const branches = (branchesRaw || '')
      .split('|')
      .map((b) => b.trim().toUpperCase())
      .filter(Boolean);

    if (branches.length === 0) {
      errors.push({
        row: rowNum,
        message: `${company}: At least one eligible branch is required (pipe-separated, e.g. CSE|ECE).`
      });
      continue;
    }

    const unknownBranches = branches.filter((b) => !validBranches.includes(b));
    if (unknownBranches.length > 0) {
      errors.push({
        row: rowNum,
        message: `${company}: Unknown branch code(s): ${unknownBranches.join(', ')}.`
      });
      continue;
    }

    const minCgpa = parseFloat(minCgpaRaw);
    if (isNaN(minCgpa) || minCgpa < 0 || minCgpa > 10) {
      errors.push({ row: rowNum, message: `${company}: Invalid min_cgpa "${minCgpaRaw}".` });
      continue;
    }

    const maxBacklogs = maxBacklogsRaw ? parseInt(maxBacklogsRaw, 10) : 0;
    if (isNaN(maxBacklogs) || maxBacklogs < 0) {
      errors.push({ row: rowNum, message: `${company}: Invalid max_backlogs "${maxBacklogsRaw}".` });
      continue;
    }

    const monogram = company.slice(0, 2).toUpperCase();
    valid.push({
      id: `drv-csv-${Date.now()}-${i}`,
      collegeId: 'nith',
      company: {
        name: company,
        monogram,
        monogramBg: '#E6F0EF',
        monogramColor: '#134E4A',
        website: 'https://yourtpo.campus',
        description: `${company} campus recruitment drive uploaded via TPO CSV bulk import.`
      },
      season: '2026–27',
      type: ['Internship', 'Placement', 'Both'].includes(type) ? type : 'Placement',
      status: ['Upcoming', 'Ongoing', 'Closed'].includes(status) ? status : 'Upcoming',
      deadline: deadline || '2026-12-28T23:59',
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isUpdated: false,
      changeLog: [],
      applyUrl: 'https://yourtpo.campus/apply',
      attachments: [],
      oaDetails: {
        platform: 'TBD',
        pattern: 'To be announced by TPO',
        sections: 1,
        durationMins: 60,
        negativeMarking: 'TBD',
        syllabus: 'Aptitude & Core Domain'
      },
      roles: [
        {
          id: `rol-csv-${Date.now()}-${i}`,
          title: roleTitle,
          eligibleBranches: branches,
          minCgpa,
          maxBacklogs,
          openings: 5,
          location: location || 'India',
          ctcFixed: ctcRaw ? parseFloat(ctcRaw) : null,
          ctcVariable: 0,
          stipend: stipendRaw ? parseInt(stipendRaw, 10) : null,
          durationMonths: stipendRaw ? 2 : null
        }
      ],
      rounds: [
        {
          orderNo: 1,
          type: 'Online Assessment',
          mode: 'Online',
          startAt: deadline || '2026-12-29T18:00',
          venueOrLink: 'Shared via college email',
          pattern: 'Screening test',
          duration: '60 mins',
          topics: 'Core & Aptitude'
        }
      ],
      pastYear: null,
      experiences: []
    });
  }

  return { valid, errors };
};
