/* ==========================================================================
   TPO Admin Panel (FR-17 to FR-23: Drives, CSV Bulk Upload, Queries, Audit)
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.AdminPanel = function AdminPanel({
  drives,
  queries,
  auditLog,
  onCreateDrive,
  onUpdateDrive,
  onDuplicateDrive,
  onToggleArchiveDrive,
  onBulkImportDrives,
  onResolveQuery,
  onShowToast
}) {
  const html = htm.bind(React.createElement);
  const { Icon, BRANCHES, SAMPLE_CSV, parseDriveCSV, formatDateTime } = window.YourTPO;

  const [tab, setTab] = React.useState('drives'); // 'drives' | 'create' | 'csv' | 'queries' | 'audit'
  const [editingDriveId, setEditingDriveId] = React.useState(null);
  const [editNote, setEditNote] = React.useState('');

  // Create Drive form state
  const [companyName, setCompanyName] = React.useState('');
  const [website, setWebsite] = React.useState('https://');
  const [description, setDescription] = React.useState('');
  const [driveType, setDriveType] = React.useState('Placement');
  const [deadline, setDeadline] = React.useState('2026-12-28T23:59');
  const [roleTitle, setRoleTitle] = React.useState('Software Development Engineer');
  const [selectedBranches, setSelectedBranches] = React.useState(['CSE', 'MNC', 'ECE']);
  const [minCgpa, setMinCgpa] = React.useState('7.5');
  const [ctcFixed, setCtcFixed] = React.useState('16.0');
  const [stipend, setStipend] = React.useState('');
  const [location, setLocation] = React.useState('Bengaluru');

  // CSV Bulk Upload state
  const [csvInput, setCsvInput] = React.useState(SAMPLE_CSV);
  const [csvReport, setCsvReport] = React.useState(null);

  // Query reply state
  const [replyDrafts, setReplyDrafts] = React.useState({});

  const toggleBranch = (b) => {
    setSelectedBranches((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
    );
  };

  const startEditDrive = (drive) => {
    const primaryRole = (drive.roles && drive.roles[0]) || {};
    setEditingDriveId(drive.id);
    setCompanyName(drive.company.name);
    setWebsite(drive.company.website || 'https://');
    setDescription(drive.company.description || '');
    setDriveType(drive.type);
    setDeadline(drive.deadline || '2026-12-28T23:59');
    setRoleTitle(primaryRole.title || '');
    setSelectedBranches(primaryRole.eligibleBranches || ['CSE', 'MNC', 'ECE']);
    setMinCgpa(String(primaryRole.minCgpa ?? 7.5));
    setCtcFixed(primaryRole.ctcFixed != null ? String(primaryRole.ctcFixed) : '');
    setStipend(primaryRole.stipend != null ? String(primaryRole.stipend) : '');
    setLocation(primaryRole.location || 'Bengaluru');
    setEditNote('');
    setTab('create');
  };

  const resetForm = () => {
    setEditingDriveId(null);
    setCompanyName('');
    setWebsite('https://');
    setDescription('');
    setDriveType('Placement');
    setDeadline('2026-12-28T23:59');
    setRoleTitle('Software Development Engineer');
    setSelectedBranches(['CSE', 'MNC', 'ECE']);
    setMinCgpa('7.5');
    setCtcFixed('16.0');
    setStipend('');
    setLocation('Bengaluru');
    setEditNote('');
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!companyName.trim() || selectedBranches.length === 0) {
      onShowToast('Please enter company name and select at least one branch.');
      return;
    }

    if (editingDriveId && onUpdateDrive) {
      onUpdateDrive(editingDriveId, {
        companyName: companyName.trim(),
        website: website || 'https://yourtpo.campus',
        description: description.trim(),
        type: driveType,
        deadline,
        roleTitle: roleTitle.trim(),
        eligibleBranches: selectedBranches,
        minCgpa: parseFloat(minCgpa) || 7.0,
        ctcFixed: ctcFixed ? parseFloat(ctcFixed) : null,
        stipend: stipend ? parseInt(stipend, 10) : null,
        location: location || 'Bengaluru',
        changeNote: editNote.trim() || 'Updated drive details via TPO Admin'
      });
      resetForm();
      setTab('drives');
      return;
    }
    const newDrive = {
      id: 'drv-admin-' + Date.now(),
      collegeId: 'nith',
      company: {
        name: companyName.trim(),
        monogram: companyName.trim().slice(0, 2).toUpperCase(),
        monogramBg: '#E6F0EF',
        monogramColor: '#134E4A',
        website: website || 'https://yourtpo.campus',
        description: description.trim() || `${companyName.trim()} campus recruitment drive.`
      },
      season: '2026–27',
      type: driveType,
      status: 'Upcoming',
      deadline,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isUpdated: false,
      changeLog: [],
      applyUrl: website || 'https://yourtpo.campus',
      attachments: [],
      oaDetails: {
        platform: 'To be announced',
        pattern: 'Coding + Aptitude',
        sections: 2,
        durationMins: 90,
        negativeMarking: 'None',
        syllabus: 'DSA, CS Fundamentals'
      },
      roles: [
        {
          id: 'rol-' + Date.now(),
          title: roleTitle.trim(),
          eligibleBranches: selectedBranches,
          minCgpa: parseFloat(minCgpa) || 7.0,
          maxBacklogs: 0,
          openings: 5,
          location: location || 'Bengaluru',
          ctcFixed: ctcFixed ? parseFloat(ctcFixed) : null,
          ctcVariable: 0,
          stipend: stipend ? parseInt(stipend, 10) : null,
          durationMonths: stipend ? 2 : null
        }
      ],
      rounds: [
        {
          orderNo: 1,
          type: 'Online Assessment',
          mode: 'Online',
          startAt: deadline,
          venueOrLink: 'Invite via @nith.ac.in',
          pattern: 'Screening test',
          duration: '90 mins',
          topics: 'DSA & Core'
        }
      ],
      pastYear: null,
      experiences: []
    };

    onCreateDrive(newDrive);
    setCompanyName('');
    setDescription('');
    setTab('drives');
  };

  const handleValidateCSV = () => {
    const res = parseDriveCSV(csvInput);
    setCsvReport(res);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      onShowToast('CSV file exceeds 1 MB size limit.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target.result;
      setCsvInput(text);
      setCsvReport(parseDriveCSV(text));
    };
    reader.readAsText(file);
  };

  const openQueriesCount = queries.filter((q) => q.status === 'Open').length;

  return html`
    <div>
      <div class="editorial-banner">
        <div>
          <div class="editorial-kicker">TPO Coordinator Workspace • NIT Hamirpur</div>
          <h1 class="editorial-title">Drive Publishing & Verification</h1>
          <p class="editorial-subtitle">
            Publish verified drives, bulk-import via CSV with validation, resolve student queries, and maintain an immutable audit trail.
          </p>
        </div>
        <button class="btn btn-primary" onClick=${() => { resetForm(); setTab('create'); }}>
          <${Icon} name="plus" size=${16} /> Publish New Drive
        </button>
      </div>

      <!-- Admin Sub-navigation -->
      <div style=${{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <button class="btn btn-sm ${tab === 'drives' ? 'btn-primary' : 'btn-outline'}" onClick=${() => setTab('drives')}>
          Manage Drives (${drives.length})
        </button>
        <button class="btn btn-sm ${tab === 'create' ? 'btn-primary' : 'btn-outline'}" onClick=${() => { resetForm(); setTab('create'); }}>
          + Create Drive
        </button>
        <button class="btn btn-sm ${tab === 'csv' ? 'btn-primary' : 'btn-outline'}" onClick=${() => setTab('csv')}>
          <${Icon} name="upload" size=${14} /> CSV Bulk Upload
        </button>
        <button class="btn btn-sm ${tab === 'queries' ? 'btn-primary' : 'btn-outline'}" onClick=${() => setTab('queries')}>
          Student Queries ${openQueriesCount > 0 ? `(${openQueriesCount} Open)` : ''}
        </button>
        <button class="btn btn-sm ${tab === 'audit' ? 'btn-primary' : 'btn-outline'}" onClick=${() => setTab('audit')}>
          Audit Log (${auditLog.length})
        </button>
      </div>

      ${tab === 'drives' && html`
        <div class="section-card">
          <div class="table-wrap">
            <table class="ledger-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Roles</th>
                  <th>Deadline</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${drives.map((d) => html`
                  <tr key=${d.id}>
                    <td>
                      <strong>${d.company.name}</strong>
                      ${d.isUpdated && html` <span class="badge badge-updated" style=${{ marginLeft: '6px' }}>Updated</span>`}
                    </td>
                    <td>${d.type}</td>
                    <td>
                      <span class="badge ${d.status === 'Closed' ? 'badge-neutral' : d.status === 'Ongoing' ? 'badge-info' : 'badge-warning'}">${d.status}</span>
                    </td>
                    <td class="mono">${d.roles.length}</td>
                    <td class="mono">${formatDateTime(d.deadline)}</td>
                    <td>
                      <div style=${{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        <button class="btn btn-sm btn-outline" onClick=${() => startEditDrive(d)}>Edit</button>
                        <button class="btn btn-sm btn-outline" onClick=${() => onDuplicateDrive(d)}>Duplicate</button>
                        <button class="btn btn-sm btn-secondary" onClick=${() => onToggleArchiveDrive(d.id)}>
                          ${d.status === 'Closed' ? 'Reopen' : 'Archive'}
                        </button>
                      </div>
                    </td>
                  </tr>
                `)}
              </tbody>
            </table>
          </div>
        </div>
      `}

      ${tab === 'create' && html`
        <div class="section-card" style=${{ maxWidth: '760px' }}>
          <div class="section-heading"><span>${editingDriveId ? 'Edit Live Campus Drive' : 'Publish Verified Campus Drive'}</span></div>
          <form onSubmit=${handleCreateSubmit} style=${{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
            <div class="field">
              <label class="field-label">Company Name *</label>
              <input class="input" placeholder="e.g. Microsoft" value=${companyName} onInput=${(e) => setCompanyName(e.target.value)} required />
            </div>
            <div class="field">
              <label class="field-label">Drive Type</label>
              <select class="select" value=${driveType} onChange=${(e) => setDriveType(e.target.value)}>
                <option value="Placement">Placement</option>
                <option value="Internship">Internship</option>
                <option value="Both">Both (Intern + FTE)</option>
              </select>
            </div>
            <div class="field">
              <label class="field-label">Role Title *</label>
              <input class="input" value=${roleTitle} onInput=${(e) => setRoleTitle(e.target.value)} required />
            </div>
            <div class="field">
              <label class="field-label">Application Deadline</label>
              <input class="input mono" type="datetime-local" value=${deadline} onInput=${(e) => setDeadline(e.target.value)} required />
            </div>
            <div class="field">
              <label class="field-label">Minimum CGPA</label>
              <input class="input mono" type="number" step="0.1" min="0" max="10" value=${minCgpa} onInput=${(e) => setMinCgpa(e.target.value)} />
            </div>
            <div class="field">
              <label class="field-label">Location</label>
              <input class="input" value=${location} onInput=${(e) => setLocation(e.target.value)} />
            </div>
            <div class="field">
              <label class="field-label">CTC Fixed (LPA, optional)</label>
              <input class="input mono" type="number" step="0.5" placeholder="16.0" value=${ctcFixed} onInput=${(e) => setCtcFixed(e.target.value)} />
            </div>
            <div class="field">
              <label class="field-label">Monthly Stipend (INR, optional)</label>
              <input class="input mono" type="number" placeholder="75000" value=${stipend} onInput=${(e) => setStipend(e.target.value)} />
            </div>
            <div class="field" style=${{ gridColumn: '1 / -1' }}>
              <label class="field-label">Eligible Branches *</label>
              <div class="chip-group">
                ${BRANCHES.map((b) => html`
                  <button
                    type="button"
                    key=${b}
                    class="filter-chip ${selectedBranches.includes(b) ? 'active' : ''}"
                    onClick=${() => toggleBranch(b)}
                  >
                    ${b}
                  </button>
                `)}
              </div>
            </div>
            <div class="field" style=${{ gridColumn: '1 / -1' }}>
              <label class="field-label">Company & Role Notes</label>
              <textarea class="textarea" placeholder="Brief summary, bond details, or special instructions..." value=${description} onInput=${(e) => setDescription(e.target.value)}></textarea>
            </div>
            ${editingDriveId && html`
              <div class="field" style=${{ gridColumn: '1 / -1' }}>
                <label class="field-label">Change Log Note (Shown to students as "Updated")</label>
                <input class="input" placeholder="e.g. Extended deadline or updated CGPA cutoff" value=${editNote} onInput=${(e) => setEditNote(e.target.value)} />
              </div>
            `}
            <div style=${{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" class="btn btn-ghost" onClick=${() => { resetForm(); setTab('drives'); }}>Cancel</button>
              <button type="submit" class="btn btn-primary">${editingDriveId ? 'Save Changes & Log Update' : 'Verify & Publish Live'}</button>
            </div>
          </form>
        </div>
      `}

      ${tab === 'csv' && html`
        <div class="section-card">
          <div class="section-heading">
            <span>CSV Bulk Upload with Row Validation (FR-21)</span>
            <label class="btn btn-sm btn-outline" style=${{ cursor: 'pointer' }}>
              <${Icon} name="upload" size=${14} /> Upload .csv File
              <input type="file" accept=".csv" style=${{ display: 'none' }} onChange=${handleFileUpload} />
            </label>
          </div>
          <p style=${{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Paste or upload a CSV matching the TPO template. Notice the sample includes an intentional error on row 4 so you can inspect the validation report.
          </p>
          <textarea
            class="textarea mono"
            style=${{ minHeight: '140px', fontSize: '0.78rem' }}
            value=${csvInput}
            onInput=${(e) => setCsvInput(e.target.value)}
          ></textarea>
          <div style=${{ marginTop: '12px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button class="btn btn-secondary" onClick=${handleValidateCSV}>Validate CSV</button>
            ${csvReport && csvReport.valid.length > 0 && html`
              <button
                class="btn btn-primary"
                onClick=${() => {
                  onBulkImportDrives(csvReport.valid);
                  setCsvReport(null);
                  setTab('drives');
                }}
              >
                Import ${csvReport.valid.length} Valid Drive(s)
              </button>
            `}
          </div>

          ${csvReport && html`
            <div style=${{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div class="badge badge-eligible" style=${{ alignSelf: 'flex-start' }}>
                ${csvReport.valid.length} valid row(s) ready to import
              </div>
              ${csvReport.errors.length > 0 && html`
                <div style=${{ background: 'var(--status-error-bg)', border: '1px solid var(--status-error-border)', borderRadius: 'var(--radius-sm)', padding: '12px' }}>
                  <div style=${{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--status-error-text)', marginBottom: '4px' }}>
                    Validation Errors (${csvReport.errors.length} skipped)
                  </div>
                  ${csvReport.errors.map((err, i) => html`
                    <div key=${i} class="mono" style=${{ fontSize: '0.78rem', color: 'var(--status-error-text)' }}>
                      Row ${err.row}: ${err.message}
                    </div>
                  `)}
                </div>
              `}
            </div>
          `}
        </div>
      `}

      ${tab === 'queries' && html`
        <div style=${{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          ${queries.map((q) => html`
            <div key=${q.id} class="section-card">
              <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                <div style=${{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <strong>${q.companyName}</strong>
                  <span class="badge badge-neutral">${q.category}</span>
                  <span class="badge ${q.status === 'Resolved' ? 'badge-eligible' : 'badge-warning'}">${q.status}</span>
                </div>
                <span class="mono" style=${{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>${q.createdAt}</span>
              </div>
              <div style=${{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '6px' }}>From: ${q.studentName}</div>
              <p style=${{ fontSize: '0.875rem', marginBottom: '12px' }}>${q.message}</p>

              ${q.status === 'Resolved' ? html`
                <div style=${{ background: 'var(--bg-paper)', padding: '10px 12px', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--brand-pine)', fontSize: '0.84rem' }}>
                  <strong>TPO Reply:</strong> ${q.reply}
                </div>
              ` : html`
                <div style=${{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <input
                    class="input"
                    style=${{ flex: 1, minWidth: '220px' }}
                    placeholder="Write official TPO response..."
                    value=${replyDrafts[q.id] || ''}
                    onInput=${(e) => setReplyDrafts({ ...replyDrafts, [q.id]: e.target.value })}
                  />
                  <button
                    class="btn btn-primary"
                    onClick=${() => {
                      const txt = (replyDrafts[q.id] || '').trim();
                      if (!txt) return onShowToast('Please enter a reply first.');
                      onResolveQuery(q.id, txt);
                    }}
                  >
                    Reply & Resolve
                  </button>
                </div>
              `}
            </div>
          `)}
        </div>
      `}

      ${tab === 'audit' && html`
        <div class="section-card">
          <div class="section-heading"><span>Immutable Audit Log (NFR: Auditability)</span></div>
          <div style=${{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            ${auditLog.map((item, idx) => html`
              <div key=${idx} style=${{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '10px 12px', background: 'var(--bg-paper)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-hairline)', fontSize: '0.82rem' }}>
                <span><strong>${item.actor}</strong> — ${item.action}</span>
                <span class="mono" style=${{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>${item.at}</span>
              </div>
            `)}
          </div>
        </div>
      `}
    </div>
  `;
};
