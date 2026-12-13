/* ==========================================================================
   YourTPO Data Model, NIT Hamirpur Seed Data & Eligibility Engine
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.BRANCHES = ['CSE', 'MNC', 'ECE', 'EE', 'ME', 'CE', 'CHE', 'EP'];

window.YourTPO.DEFAULT_STUDENT = {
  id: 'stu-22bcs042',
  name: 'Aarav Sharma',
  email: '22bcs042@nith.ac.in',
  college: 'NIT Hamirpur',
  collegeDomain: 'nith.ac.in',
  branch: 'CSE',
  batchYear: 2027,
  cgpa: 8.24,
  backlogs: 0,
  linkedinUrl: 'https://linkedin.com/in/aarav-sharma-nith'
};

window.YourTPO.INITIAL_DRIVES = [
  {
    id: 'drv-atlassian-2026',
    collegeId: 'nith',
    company: {
      name: 'Atlassian',
      monogram: 'AT',
      monogramBg: '#E6F0EF',
      monogramColor: '#134E4A',
      website: 'https://www.atlassian.com/company/careers',
      description: 'Collaboration and productivity software company building Jira, Confluence, and Bitbucket for engineering teams worldwide.'
    },
    season: '2026–27',
    type: 'Internship',
    status: 'Upcoming',
    deadline: '2026-12-18T23:59',
    publishedAt: '2026-12-10T10:00',
    updatedAt: '2026-12-12T16:30',
    isUpdated: true,
    changeLog: [
      { at: '2026-12-12 16:30', by: 'Dr. R. K. Verma (TPO)', note: 'Extended application deadline from Dec 16 to Dec 18; added MNC branch to eligibility.' }
    ],
    applyUrl: 'https://www.atlassian.com/company/careers/students',
    attachments: [
      { name: 'Atlassian_SDE_Intern_JD_2027.pdf', size: '420 KB' }
    ],
    oaDetails: {
      platform: 'HackerRank',
      pattern: '3 DSA Coding Questions (1 Medium, 2 Medium-Hard)',
      sections: 1,
      durationMins: 90,
      negativeMarking: 'None (partial test-case scoring)',
      syllabus: 'Graphs, Dynamic Programming, Sliding Window, Hash Maps, Trees'
    },
    roles: [
      {
        id: 'rol-atl-sde',
        title: 'Software Engineer Intern (Summer 2027)',
        eligibleBranches: ['CSE', 'MNC', 'ECE'],
        minCgpa: 7.50,
        maxBacklogs: 0,
        openings: 8,
        location: 'Bengaluru',
        ctcFixed: null,
        ctcVariable: null,
        stipend: 130000,
        durationMonths: 2
      }
    ],
    rounds: [
      {
        orderNo: 1,
        type: 'Online Assessment',
        mode: 'Online',
        startAt: '2026-12-20T19:00',
        venueOrLink: 'HackerRank Invite (sent via @nith.ac.in)',
        pattern: '3 DSA problems',
        duration: '90 mins',
        topics: 'Graphs, DP, Greedy, Strings'
      },
      {
        orderNo: 2,
        type: 'Technical Interview 1',
        mode: 'Virtual',
        startAt: '2026-12-23T10:00',
        venueOrLink: 'Zoom (slots shared by TPO)',
        pattern: 'Live Coding + CS Fundamentals',
        duration: '60 mins',
        topics: 'DSA, Data Structures design, OOP'
      },
      {
        orderNo: 3,
        type: 'Values & Management Round',
        mode: 'Virtual',
        startAt: '2026-12-23T15:00',
        venueOrLink: 'Zoom',
        pattern: 'Behavioral & System Thinking',
        duration: '45 mins',
        topics: 'Teamwork, Ownership, Project deep-dive'
      }
    ],
    pastYear: {
      visitedYear: '2025–26',
      selectedCount: 5,
      medianOffer: '₹1,30,000/mo'
    },
    experiences: [
      {
        id: 'exp-1',
        authorName: 'Rohan Mehta',
        authorType: 'Alumnus',
        branch: 'CSE \'26',
        linkedinUrl: 'https://linkedin.com/in/rohan-mehta-example',
        roundsFaced: 'OA + 1 Coding + 1 Values',
        format: 'text',
        content: 'OA had a tricky topological sort + DP on DAG problem. In the coding round they focused heavily on clean, modular code and edge-case testing rather than just optimal time complexity. Values round asked real situations from college clubs.',
        verifiedOptIn: true
      }
    ]
  },
  {
    id: 'drv-deshaw-2026',
    collegeId: 'nith',
    company: {
      name: 'D. E. Shaw India',
      monogram: 'DE',
      monogramBg: '#FFF1EB',
      monogramColor: '#C2410C',
      website: 'https://www.deshawindia.com',
      description: 'Global investment and technology development firm known for quantitative engineering, distributed systems, and high-throughput platforms.'
    },
    season: '2026–27',
    type: 'Placement',
    status: 'Upcoming',
    deadline: '2026-12-16T18:00',
    publishedAt: '2026-12-08T09:30',
    updatedAt: '2026-12-08T09:30',
    isUpdated: false,
    changeLog: [],
    applyUrl: 'https://www.deshawindia.com/careers',
    attachments: [
      { name: 'DEShaw_MTS_Brochure_NITH.pdf', size: '680 KB' }
    ],
    oaDetails: {
      platform: 'HackerRank + Internal MCQ',
      pattern: '2 Coding + 15 CS Core & Aptitude MCQs',
      sections: 3,
      durationMins: 105,
      negativeMarking: '-0.25 on MCQs',
      syllabus: 'OS, DBMS, Computer Networks, C++ / Java internals, Segment Trees, DP'
    },
    roles: [
      {
        id: 'rol-des-mts',
        title: 'Member Technical Staff (MTS)',
        eligibleBranches: ['CSE', 'MNC'],
        minCgpa: 8.50,
        maxBacklogs: 0,
        openings: 3,
        location: 'Hyderabad / Bengaluru',
        ctcFixed: 24.5,
        ctcVariable: 12.0,
        stipend: null,
        durationMonths: null
      }
    ],
    rounds: [
      {
        orderNo: 1,
        type: 'Online Assessment',
        mode: 'Proctored Lab',
        startAt: '2026-12-19T10:00',
        venueOrLink: 'Computer Centre Lab 1 & 2, NITH',
        pattern: 'Coding + CS MCQs',
        duration: '105 mins',
        topics: 'OS, DBMS, Algorithms'
      },
      {
        orderNo: 2,
        type: 'Technical Interview 1',
        mode: 'In-Person',
        startAt: '2026-12-21T09:30',
        venueOrLink: 'TPO Seminar Hall, NITH',
        pattern: 'Deep CS & Problem Solving',
        duration: '60 mins',
        topics: 'Concurrency, Memory Management, Trees'
      },
      {
        orderNo: 3,
        type: 'Technical Interview 2 + HR',
        mode: 'In-Person',
        startAt: '2026-12-21T14:00',
        venueOrLink: 'TPO Seminar Hall, NITH',
        pattern: 'System Design + Culture',
        duration: '60 mins',
        topics: 'Low-level design, Projects'
      }
    ],
    pastYear: {
      visitedYear: '2025–26',
      selectedCount: 2,
      medianOffer: '36.5 LPA'
    },
    experiences: [
      {
        id: 'exp-2',
        authorName: 'Ananya Verma',
        authorType: 'Alumnus',
        branch: 'CSE \'25',
        linkedinUrl: 'https://linkedin.com/in/ananya-verma-example',
        roundsFaced: 'OA + 2 Tech + HR',
        format: 'text',
        content: 'Be thorough with OS virtual memory, mutex vs semaphore, and SQL indexing. They asked me to design a thread-safe LRU cache from scratch on paper.',
        verifiedOptIn: true
      }
    ]
  },
  {
    id: 'drv-ti-2026',
    collegeId: 'nith',
    company: {
      name: 'Texas Instruments',
      monogram: 'TI',
      monogramBg: '#FEF3C7',
      monogramColor: '#B45309',
      website: 'https://careers.ti.com',
      description: 'Global semiconductor design and manufacturing leader powering analog and embedded processing chips.'
    },
    season: '2026–27',
    type: 'Both',
    status: 'Ongoing',
    deadline: '2026-12-15T23:59',
    publishedAt: '2026-12-05T11:00',
    updatedAt: '2026-12-11T14:20',
    isUpdated: true,
    changeLog: [
      { at: '2026-12-11 14:20', by: 'TPO Coordinator (ECE)', note: 'Added Embedded Software Engineer role for CSE & ECE.' }
    ],
    applyUrl: 'https://careers.ti.com/university',
    attachments: [
      { name: 'TI_Digital_Analog_Embedded_JD.pdf', size: '510 KB' }
    ],
    oaDetails: {
      platform: 'HirePro',
      pattern: '20 Core Electronics/CS + 15 Aptitude MCQs',
      sections: 2,
      durationMins: 60,
      negativeMarking: '-0.25 per wrong MCQ',
      syllabus: 'Digital Logic, CMOS, Op-Amps, STA, C Pointers, RTOS basics'
    },
    roles: [
      {
        id: 'rol-ti-dig',
        title: 'Digital Design Engineer',
        eligibleBranches: ['ECE', 'EE'],
        minCgpa: 7.00,
        maxBacklogs: 0,
        openings: 4,
        location: 'Bengaluru',
        ctcFixed: 19.2,
        ctcVariable: 2.8,
        stipend: 55000,
        durationMonths: 6
      },
      {
        id: 'rol-ti-emb',
        title: 'Embedded Software Engineer',
        eligibleBranches: ['CSE', 'ECE', 'EE'],
        minCgpa: 7.00,
        maxBacklogs: 0,
        openings: 3,
        location: 'Bengaluru',
        ctcFixed: 18.5,
        ctcVariable: 2.5,
        stipend: 55000,
        durationMonths: 6
      }
    ],
    rounds: [
      {
        orderNo: 1,
        type: 'Online Assessment',
        mode: 'Online',
        startAt: '2026-12-17T18:00',
        venueOrLink: 'HirePro Portal',
        pattern: 'Branch-specific MCQs + Aptitude',
        duration: '60 mins',
        topics: 'Digital Design / Embedded C'
      },
      {
        orderNo: 2,
        type: 'Technical Interview',
        mode: 'Virtual',
        startAt: '2026-12-22T11:00',
        venueOrLink: 'Webex',
        pattern: 'Core Concepts + Problem Solving',
        duration: '50 mins',
        topics: 'FSMs, Setup/Hold time, Bit manipulation'
      }
    ],
    pastYear: {
      visitedYear: '2025–26',
      selectedCount: 6,
      medianOffer: '21.0 LPA'
    },
    experiences: []
  },
  {
    id: 'drv-sprinklr-2026',
    collegeId: 'nith',
    company: {
      name: 'Sprinklr',
      monogram: 'SP',
      monogramBg: '#E6F0EF',
      monogramColor: '#134E4A',
      website: 'https://www.sprinklr.com/careers',
      description: 'Unified customer experience management (Unified-CXM) platform powered by AI for global enterprises.'
    },
    season: '2026–27',
    type: 'Placement',
    status: 'Upcoming',
    deadline: '2026-12-22T20:00',
    publishedAt: '2026-12-11T17:15',
    updatedAt: '2026-12-11T17:15',
    isUpdated: false,
    changeLog: [],
    applyUrl: 'https://www.sprinklr.com/careers',
    attachments: [],
    oaDetails: {
      platform: 'HackerEarth',
      pattern: '3 Competitive Programming Questions',
      sections: 1,
      durationMins: 90,
      negativeMarking: 'None',
      syllabus: 'Trees, Graphs, Bitmask DP, String Matching'
    },
    roles: [
      {
        id: 'rol-spr-pe',
        title: 'Product Engineer',
        eligibleBranches: ['CSE', 'MNC', 'ECE'],
        minCgpa: 7.00,
        maxBacklogs: 0,
        openings: 5,
        location: 'Gurugram / Bengaluru',
        ctcFixed: 22.0,
        ctcVariable: 8.0,
        stipend: null,
        durationMonths: null
      }
    ],
    rounds: [
      {
        orderNo: 1,
        type: 'Online Assessment',
        mode: 'Online',
        startAt: '2026-12-24T20:00',
        venueOrLink: 'HackerEarth',
        pattern: '3 Coding Problems',
        duration: '90 mins',
        topics: 'CP, Graphs, DP'
      },
      {
        orderNo: 2,
        type: 'Technical + Culture Rounds',
        mode: 'Virtual',
        startAt: '2026-12-27T10:00',
        venueOrLink: 'Google Meet',
        pattern: '2 Tech + 1CTO/Culture',
        duration: '3 x 45 mins',
        topics: 'DSA, Backend Architecture, Ownership'
      }
    ],
    pastYear: {
      visitedYear: '2025–26',
      selectedCount: 3,
      medianOffer: '30.0 LPA'
    },
    experiences: [
      {
        id: 'exp-3',
        authorName: 'Kabir Malhotra',
        authorType: 'Student',
        branch: 'CSE \'26',
        linkedinUrl: 'https://linkedin.com/in/kabir-example',
        roundsFaced: 'OA + 2 Tech + Culture',
        format: 'text',
        content: 'Speed in the OA matters a lot — solving 2.5+ problems cleanly gets you shortlisted. Expect questions on Trie and Dijkstra variations.',
        verifiedOptIn: true
      }
    ]
  },
  {
    id: 'drv-zs-2026',
    collegeId: 'nith',
    company: {
      name: 'ZS Associates',
      monogram: 'ZS',
      monogramBg: '#EFECE4',
      monogramColor: '#1C1917',
      website: 'https://www.zs.com/careers',
      description: 'Management consulting and technology firm focused on transforming global healthcare and life sciences.'
    },
    season: '2026–27',
    type: 'Placement',
    status: 'Upcoming',
    deadline: '2026-12-20T17:00',
    publishedAt: '2026-12-09T12:00',
    updatedAt: '2026-12-09T12:00',
    isUpdated: false,
    changeLog: [],
    applyUrl: 'https://www.zs.com/careers/campus',
    attachments: [
      { name: 'ZS_DAA_BTSA_Role_Guide.pdf', size: '340 KB' }
    ],
    oaDetails: {
      platform: 'Talview',
      pattern: 'Aptitude + SQL + Caselet Video Response',
      sections: 3,
      durationMins: 75,
      negativeMarking: 'None',
      syllabus: 'Quantitative Aptitude, Data Interpretation, SQL Joins, Business Guesstimates'
    },
    roles: [
      {
        id: 'rol-zs-daa',
        title: 'Decision Analytics Associate (DAA)',
        eligibleBranches: ['CSE', 'MNC', 'ECE', 'EE', 'ME', 'CE', 'CHE', 'EP'],
        minCgpa: 6.50,
        maxBacklogs: 1,
        openings: 12,
        location: 'Pune / Gurugram',
        ctcFixed: 11.5,
        ctcVariable: 2.15,
        stipend: null,
        durationMonths: null
      },
      {
        id: 'rol-zs-btsa',
        title: 'Business Technology Solutions Associate',
        eligibleBranches: ['CSE', 'MNC', 'ECE', 'EE'],
        minCgpa: 7.00,
        maxBacklogs: 0,
        openings: 6,
        location: 'Pune / Bengaluru',
        ctcFixed: 12.0,
        ctcVariable: 2.15,
        stipend: null,
        durationMonths: null
      }
    ],
    rounds: [
      {
        orderNo: 1,
        type: 'Online Assessment',
        mode: 'Online',
        startAt: '2026-12-22T17:00',
        venueOrLink: 'Talview',
        pattern: 'MCQ + SQL + Video',
        duration: '75 mins',
        topics: 'DI, Quant, SQL'
      },
      {
        orderNo: 2,
        type: 'Case Study & Debrief',
        mode: 'In-Person',
        startAt: '2026-12-26T09:00',
        venueOrLink: 'Lecture Hall Complex, NITH',
        pattern: '30-min Business Case + 30-min Debrief',
        duration: '60 mins',
        topics: 'Market sizing, Guesstimates, Profitability'
      }
    ],
    pastYear: {
      visitedYear: '2025–26',
      selectedCount: 14,
      medianOffer: '13.65 LPA'
    },
    experiences: []
  },
  {
    id: 'drv-lt-2026',
    collegeId: 'nith',
    company: {
      name: 'Larsen & Toubro (L&T)',
      monogram: 'LT',
      monogramBg: '#EFECE4',
      monogramColor: '#57534E',
      website: 'https://www.larsentoubro.com/careers',
      description: 'Indian multinational engaged in EPC projects, hi-tech manufacturing, and infrastructure services.'
    },
    season: '2026–27',
    type: 'Placement',
    status: 'Upcoming',
    deadline: '2026-12-19T18:00',
    publishedAt: '2026-12-07T15:00',
    updatedAt: '2026-12-07T15:00',
    isUpdated: false,
    changeLog: [],
    applyUrl: 'https://www.larsentoubro.com/careers/campus',
    attachments: [],
    oaDetails: {
      platform: 'Mettl',
      pattern: 'Core Engineering + Aptitude',
      sections: 2,
      durationMins: 90,
      negativeMarking: 'None',
      syllabus: 'Strength of Materials, Thermodynamics, Structural Analysis, Power Systems'
    },
    roles: [
      {
        id: 'rol-lt-get',
        title: 'Graduate Engineer Trainee (GET)',
        eligibleBranches: ['CE', 'ME', 'EE', 'CHE'],
        minCgpa: 6.50,
        maxBacklogs: 0,
        openings: 18,
        location: 'Pan India Sites / Chennai',
        ctcFixed: 6.5,
        ctcVariable: 0.75,
        stipend: null,
        durationMonths: null
      }
    ],
    rounds: [
      {
        orderNo: 1,
        type: 'Online Test',
        mode: 'Online',
        startAt: '2026-12-21T16:00',
        venueOrLink: 'Mettl',
        pattern: 'Domain + Aptitude',
        duration: '90 mins',
        topics: 'Core branch fundamentals'
      },
      {
        orderNo: 2,
        type: 'Technical + HR Interview',
        mode: 'Virtual',
        startAt: '2026-12-28T10:00',
        venueOrLink: 'MS Teams',
        pattern: 'Panel Interview',
        duration: '40 mins',
        topics: 'B.Tech Project, Core subjects, Relocation'
      }
    ],
    pastYear: {
      visitedYear: '2025–26',
      selectedCount: 19,
      medianOffer: '7.25 LPA'
    },
    experiences: []
  },
  {
    id: 'drv-zomato-2026',
    collegeId: 'nith',
    company: {
      name: 'Zomato (Eternal)',
      monogram: 'ZM',
      monogramBg: '#FEE2E2',
      monogramColor: '#B91C1C',
      website: 'https://www.zomato.com/careers',
      description: 'Food delivery, quick-commerce (Blinkit), and dining-out technology platform serving millions across India.'
    },
    season: '2026–27',
    type: 'Internship',
    status: 'Closed',
    deadline: '2026-12-05T23:59',
    publishedAt: '2026-11-28T10:00',
    updatedAt: '2026-12-06T11:00',
    isUpdated: false,
    changeLog: [],
    applyUrl: 'https://www.zomato.com/careers',
    attachments: [],
    oaDetails: {
      platform: 'CodeSignal',
      pattern: '2 DSA + 1 SQL Query',
      sections: 2,
      durationMins: 75,
      negativeMarking: 'None',
      syllabus: 'Arrays, Graphs, SQL Window Functions'
    },
    roles: [
      {
        id: 'rol-zom-sde',
        title: 'SDE Intern (Backend / Mobile)',
        eligibleBranches: ['CSE', 'MNC', 'ECE'],
        minCgpa: 7.00,
        maxBacklogs: 0,
        openings: 4,
        location: 'Gurugram',
        ctcFixed: null,
        ctcVariable: null,
        stipend: 75000,
        durationMonths: 2
      }
    ],
    rounds: [
      {
        orderNo: 1,
        type: 'Online Assessment',
        mode: 'Online',
        startAt: '2026-12-07T19:00',
        venueOrLink: 'CodeSignal',
        pattern: 'Coding + SQL',
        duration: '75 mins',
        topics: 'DSA + SQL'
      }
    ],
    pastYear: {
      visitedYear: '2025–26',
      selectedCount: 3,
      medianOffer: '₹75,000/mo'
    },
    experiences: []
  }
];

window.YourTPO.INITIAL_QUERIES = [
  {
    id: 'qry-101',
    driveId: 'drv-atlassian-2026',
    companyName: 'Atlassian',
    studentName: 'Priya Thakur (22bec019@nith.ac.in)',
    category: 'Eligibility Dispute',
    message: 'Is Mathematics & Computing (MNC) eligible for the Summer Intern role? Earlier notice only listed CSE and ECE.',
    status: 'Resolved',
    reply: 'Yes — confirmed with Atlassian university team. MNC is now added and deadline extended to Dec 18.',
    createdAt: '2026-12-12 11:20'
  },
  {
    id: 'qry-102',
    driveId: 'drv-ti-2026',
    companyName: 'Texas Instruments',
    studentName: 'Siddharth Negi (22bee055@nith.ac.in)',
    category: 'Wrong Date / Venue',
    message: 'HirePro test link mentions 6:00 PM IST, while the WhatsApp message said 5:30 PM. Which one is final?',
    status: 'Open',
    reply: '',
    createdAt: '2026-12-13 08:15'
  }
];

window.YourTPO.INITIAL_COLLEGES = [
  {
    id: 'col-nith',
    name: 'National Institute of Technology, Hamirpur',
    shortName: 'NIT Hamirpur',
    city: 'Hamirpur',
    state: 'Himachal Pradesh',
    emailDomain: 'nith.ac.in',
    officialEmail: 'tpo@nith.ac.in',
    status: 'Approved',
    studentsCount: 1420,
    drivesCount: 7,
    createdAt: '2026-11-01'
  },
  {
    id: 'col-pec',
    name: 'Punjab Engineering College',
    shortName: 'PEC Chandigarh',
    city: 'Chandigarh',
    state: 'Chandigarh',
    emailDomain: 'pec.edu.in',
    officialEmail: 'cdgc@pec.edu.in',
    status: 'Pending',
    studentsCount: 0,
    drivesCount: 0,
    createdAt: '2026-12-11'
  }
];

/* ==========================================================================
   Eligibility Engine (FR-9 & FR-10)
   ========================================================================== */

window.YourTPO.evaluateRoleEligibility = function (role, student) {
  const reasons = [];
  let eligible = true;

  if (!role.eligibleBranches.includes(student.branch)) {
    eligible = false;
    reasons.push(`Branch ${student.branch} not in [${role.eligibleBranches.join(', ')}]`);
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
    reasons.push(`${student.branch} eligible • CGPA ${Number(student.cgpa).toFixed(2)} ≥ ${Number(role.minCgpa).toFixed(2)} • ${student.backlogs} backlogs`);
  }

  return {
    eligible,
    reason: reasons.join(' · ')
  };
};

window.YourTPO.evaluateDriveEligibility = function (drive, student) {
  const roleResults = drive.roles.map((r) => ({
    role: r,
    ...window.YourTPO.evaluateRoleEligibility(r, student)
  }));
  const eligibleRoles = roleResults.filter((r) => r.eligible);
  const isEligible = eligibleRoles.length > 0;

  let summaryReason = '';
  if (isEligible) {
    summaryReason = eligibleRoles.length === drive.roles.length
      ? `Eligible for all ${drive.roles.length} role${drive.roles.length > 1 ? 's' : ''} (${eligibleRoles[0].reason})`
      : `Eligible for ${eligibleRoles.length} of ${drive.roles.length} roles: ${eligibleRoles.map((e) => e.role.title).join(', ')}`;
  } else {
    summaryReason = roleResults[0] ? roleResults[0].reason : 'No roles listed';
  }

  return {
    isEligible,
    eligibleCount: eligibleRoles.length,
    totalRoles: drive.roles.length,
    roleResults,
    summaryReason
  };
};

/* ==========================================================================
   Formatting & Export Utilities
   ========================================================================== */

window.YourTPO.formatComp = function (role) {
  if (role.ctcFixed) {
    const total = (Number(role.ctcFixed) + Number(role.ctcVariable || 0)).toFixed(2).replace(/\.00$/, '');
    return `${total} LPA`;
  }
  if (role.stipend) {
    return `₹${Number(role.stipend).toLocaleString('en-IN')}/mo`;
  }
  return 'Not disclosed';
};

window.YourTPO.getDriveMaxCompLabel = function (drive) {
  const ctcRoles = drive.roles.filter((r) => r.ctcFixed);
  if (ctcRoles.length > 0) {
    const maxCtc = Math.max(...ctcRoles.map((r) => Number(r.ctcFixed) + Number(r.ctcVariable || 0)));
    return { primary: `${maxCtc.toFixed(1).replace(/\.0$/, '')} LPA`, sub: 'CTC (Fixed + Var)' };
  }
  const stipRoles = drive.roles.filter((r) => r.stipend);
  if (stipRoles.length > 0) {
    const maxStip = Math.max(...stipRoles.map((r) => Number(r.stipend)));
    return { primary: `₹${maxStip.toLocaleString('en-IN')}/mo`, sub: `${stipRoles[0].durationMonths || 2}-mo Stipend` };
  }
  return { primary: 'TBD', sub: 'Compensation' };
};

window.YourTPO.formatDateShort = function (isoStr) {
  if (!isoStr) return 'TBD';
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return isoStr;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
};

window.YourTPO.formatDateTime = function (isoStr) {
  if (!isoStr) return 'TBD';
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return isoStr;
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
};

window.YourTPO.generateICS = function (events) {
  const pad = (n) => String(n).padStart(2, '0');
  const toICSDate = (iso) => {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '20261220T100000Z';
    return (
      d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) +
      pad(d.getUTCDate()) +
      'T' +
      pad(d.getUTCHours()) +
      pad(d.getUTCMinutes()) +
      '00Z'
    );
  };

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//YourTPO//NIT Hamirpur Placement Calendar//EN',
    'CALSCALE:GREGORIAN'
  ];

  events.forEach((ev, idx) => {
    const start = toICSDate(ev.date);
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:yourtpo-${idx}-${Date.now()}@nith.ac.in`);
    lines.push(`DTSTAMP:${toICSDate(new Date().toISOString())}`);
    lines.push(`DTSTART:${start}`);
    lines.push(`DTEND:${start}`);
    lines.push(`SUMMARY:${ev.title.replace(/,/g, '\\,')}`);
    lines.push(`DESCRIPTION:${(ev.description || 'YourTPO Campus Placement Event').replace(/,/g, '\\,')}`);
    if (ev.location) lines.push(`LOCATION:${ev.location.replace(/,/g, '\\,')}`);
    lines.push('END:VEVENT');
  });

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
};

window.YourTPO.SAMPLE_CSV = `company,type,status,role_title,branches,min_cgpa,max_backlogs,ctc_lpa,stipend_inr,location,deadline
Qualcomm,Placement,Upcoming,Associate Engineer,"CSE|ECE|EE",7.5,0,21.0,,Hyderabad,2026-12-26T23:59
Cisco,Both,Upcoming,Software Engineer,"CSE|MNC|ECE",7.0,0,18.0,60000,Bengaluru,2026-12-28T18:00
BadRowMissingBranch,Placement,Upcoming,Analyst,"",9.5,0,12.0,,Mumbai,2026-12-30T18:00`;

window.YourTPO.parseDriveCSV = function (csvText) {
  const lines = csvText.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) {
    return { valid: [], errors: [{ row: 1, message: 'CSV must include a header row and at least one data row.' }] };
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

  const valid = [];
  const errors = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = splitCsvRow(lines[i]);
    const [company, type, status, roleTitle, branchesRaw, minCgpaRaw, maxBacklogsRaw, ctcRaw, stipendRaw, location, deadline] = cols;
    const rowNum = i + 1;

    if (!company) {
      errors.push({ row: rowNum, message: 'Missing company name.' });
      continue;
    }
    if (!roleTitle) {
      errors.push({ row: rowNum, message: `${company}: Missing role_title.` });
      continue;
    }
    const branches = (branchesRaw || '').split('|').map((b) => b.trim()).filter(Boolean);
    if (branches.length === 0) {
      errors.push({ row: rowNum, message: `${company}: At least one eligible branch is required (pipe-separated, e.g. CSE|ECE).` });
      continue;
    }
    const minCgpa = parseFloat(minCgpaRaw);
    if (isNaN(minCgpa) || minCgpa < 0 || minCgpa > 10) {
      errors.push({ row: rowNum, message: `${company}: Invalid min_cgpa "${minCgpaRaw}".` });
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
          maxBacklogs: parseInt(maxBacklogsRaw || '0', 10) || 0,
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
