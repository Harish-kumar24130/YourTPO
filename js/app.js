/* ==========================================================================
   YourTPO Main Application Shell
   ========================================================================== */

(function () {
  const html = htm.bind(React.createElement);
  const {
    Icon,
    BRANCHES,
    DEFAULT_STUDENT,
    INITIAL_DRIVES,
    INITIAL_QUERIES,
    INITIAL_COLLEGES,
    evaluateDriveEligibility,
    getDriveMaxCompLabel,
    formatDateShort,
    storage,
    DriveDetailDrawer,
    CalendarView,
    AdminPanel,
    MultiCollegeView
  } = window.YourTPO;

  const DEFAULT_AUDIT_LOG = [
    { actor: 'Dr. R. K. Verma (TPO)', action: 'Updated Atlassian deadline to Dec 18 and added MNC branch', at: '2026-12-12 16:30' },
    { actor: 'TPO Coordinator (ECE)', action: 'Added Embedded Software Engineer role to Texas Instruments', at: '2026-12-11 14:20' }
  ];

  function App() {
    const [activeTab, setActiveTab] = React.useState('drives'); // 'drives' | 'calendar' | 'admin' | 'colleges'
    const [role, setRole] = React.useState('student'); // 'student' | 'tpo_admin' | 'super_admin'
    const [student, setStudent] = React.useState(() => storage.load('student', DEFAULT_STUDENT));
    const [drives, setDrives] = React.useState(() => storage.load('drives', INITIAL_DRIVES));
    const [queries, setQueries] = React.useState(() => storage.load('queries', INITIAL_QUERIES));
    const [colleges, setColleges] = React.useState(() => storage.load('colleges', INITIAL_COLLEGES));
    const [bookmarks, setBookmarks] = React.useState(() => storage.load('bookmarks', ['drv-atlassian-2026', 'drv-ti-2026']));
    const [auditLog, setAuditLog] = React.useState(() => storage.load('auditLog', DEFAULT_AUDIT_LOG));

    React.useEffect(() => { storage.save('student', student); }, [student]);
    React.useEffect(() => { storage.save('drives', drives); }, [drives]);
    React.useEffect(() => { storage.save('queries', queries); }, [queries]);
    React.useEffect(() => { storage.save('colleges', colleges); }, [colleges]);
    React.useEffect(() => { storage.save('bookmarks', bookmarks); }, [bookmarks]);
    React.useEffect(() => { storage.save('auditLog', auditLog); }, [auditLog]);

    // Filter state
    const [search, setSearch] = React.useState('');
    const [onlyEligible, setOnlyEligible] = React.useState(false);
    const [onlyBookmarked, setOnlyBookmarked] = React.useState(false);
    const [filterType, setFilterType] = React.useState('All');
    const [filterStatus, setFilterStatus] = React.useState('All');
    const [filterBranch, setFilterBranch] = React.useState('All');
    const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

    // Modals & Drawers
    const [selectedDriveId, setSelectedDriveId] = React.useState(null);
    const [profileModalOpen, setProfileModalOpen] = React.useState(false);
    const [toast, setToast] = React.useState(null);

    React.useEffect(() => {
      if (!profileModalOpen) return;
      const onKeyDown = (e) => {
        if (e.key === 'Escape') setProfileModalOpen(false);
      };
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }, [profileModalOpen]);

    const showToast = React.useCallback((msg) => {
      setToast(msg);
      setTimeout(() => {
        setToast((cur) => (cur === msg ? null : cur));
      }, 3200);
    }, []);

    const toggleBookmark = (driveId, e) => {
      if (e) e.stopPropagation();
      setBookmarks((prev) => {
        const exists = prev.includes(driveId);
        showToast(exists ? 'Removed from bookmarked drives' : 'Drive bookmarked for calendar reminders');
        return exists ? prev.filter((id) => id !== driveId) : [...prev, driveId];
      });
    };

    // Filtered & sorted drives (FR-5, FR-6, FR-7, FR-10)
    const filteredDrives = React.useMemo(() => {
      return drives
        .map((d) => ({
          drive: d,
          eligibility: evaluateDriveEligibility(d, student)
        }))
        .filter(({ drive, eligibility }) => {
          if (search.trim()) {
            const q = search.toLowerCase();
            const matchCompany = drive.company.name.toLowerCase().includes(q);
            const matchRole = drive.roles.some((r) => r.title.toLowerCase().includes(q));
            if (!matchCompany && !matchRole) return false;
          }
          if (onlyEligible && !eligibility.isEligible) return false;
          if (onlyBookmarked && !bookmarks.includes(drive.id)) return false;
          if (filterType !== 'All' && drive.type !== filterType && drive.type !== 'Both') return false;
          if (filterStatus !== 'All' && drive.status !== filterStatus) return false;
          if (filterBranch !== 'All' && !drive.roles.some((r) => r.eligibleBranches.includes(filterBranch))) return false;
          return true;
        })
        .sort((a, b) => new Date(a.drive.deadline) - new Date(b.drive.deadline));
    }, [drives, student, search, onlyEligible, onlyBookmarked, filterType, filterStatus, filterBranch, bookmarks]);

    const eligibleDriveCount = React.useMemo(
      () => drives.filter((d) => d.status !== 'Closed' && evaluateDriveEligibility(d, student).isEligible).length,
      [drives, student]
    );

    const openDriveCount = React.useMemo(
      () => drives.filter((d) => d.status !== 'Closed').length,
      [drives]
    );

    const selectedDrive = drives.find((d) => d.id === selectedDriveId) || null;

    // Handlers for Admin / Queries / Experiences / Colleges
    const handleSubmitQuery = ({ driveId, companyName, category, message }) => {
      const newQ = {
        id: 'qry-' + Date.now(),
        driveId,
        companyName,
        studentName: `${student.name} (${student.email})`,
        category,
        message,
        status: 'Open',
        reply: '',
        createdAt: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
      };
      setQueries((prev) => [newQ, ...prev]);
      showToast('Query sent to NIT Hamirpur TPO.');
    };

    const handleAddExperience = (driveId, exp) => {
      setDrives((prev) =>
        prev.map((d) => (d.id === driveId ? { ...d, experiences: [exp, ...d.experiences] } : d))
      );
      showToast('Thank you! Your experience is now live for juniors.');
    };

    const handleCreateDrive = (newDrive) => {
      setDrives((prev) => [newDrive, ...prev]);
      setAuditLog((prev) => [
        { actor: 'TPO Admin', action: `Published new drive: ${newDrive.company.name}`, at: 'Just now' },
        ...prev
      ]);
      showToast(`${newDrive.company.name} published live to NIT Hamirpur students.`);
    };

    const handleUpdateDrive = (driveId, patch) => {
      const stamp = new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
      setDrives((prev) =>
        prev.map((d) => {
          if (d.id !== driveId) return d;
          const updatedRoles = (d.roles || []).map((r, idx) =>
            idx === 0
              ? {
                  ...r,
                  title: patch.roleTitle || r.title,
                  eligibleBranches: patch.eligibleBranches,
                  minCgpa: patch.minCgpa,
                  ctcFixed: patch.ctcFixed,
                  stipend: patch.stipend,
                  location: patch.location
                }
              : r
          );
          return {
            ...d,
            company: {
              ...d.company,
              name: patch.companyName,
              monogram: patch.companyName.slice(0, 2).toUpperCase(),
              website: patch.website,
              description: patch.description || d.company.description
            },
            type: patch.type,
            deadline: patch.deadline,
            updatedAt: new Date().toISOString(),
            isUpdated: true,
            changeLog: [{ at: stamp, by: 'TPO Admin', note: patch.changeNote }, ...(d.changeLog || [])],
            roles: updatedRoles
          };
        })
      );
      setAuditLog((prev) => [
        { actor: 'TPO Admin', action: `Edited drive ${patch.companyName}: ${patch.changeNote}`, at: stamp },
        ...prev
      ]);
      showToast(`${patch.companyName} updated and marked with "Updated" stamp.`);
    };

    const handleResetDemoData = () => {
      storage.clearAll();
      setStudent(DEFAULT_STUDENT);
      setDrives(INITIAL_DRIVES);
      setQueries(INITIAL_QUERIES);
      setColleges(INITIAL_COLLEGES);
      setBookmarks(['drv-atlassian-2026', 'drv-ti-2026']);
      setAuditLog(DEFAULT_AUDIT_LOG);
      setProfileModalOpen(false);
      showToast('Demo data restored to initial NIT Hamirpur seed.');
    };

    const handleDuplicateDrive = (drive) => {
      const copy = {
        ...drive,
        id: 'drv-copy-' + Date.now(),
        company: { ...drive.company, name: `${drive.company.name} (Copy)` },
        status: 'Upcoming',
        isUpdated: false,
        changeLog: []
      };
      setDrives((prev) => [copy, ...prev]);
      setAuditLog((prev) => [{ actor: 'TPO Admin', action: `Duplicated drive: ${drive.company.name}`, at: 'Just now' }, ...prev]);
      showToast(`Duplicated ${drive.company.name}.`);
    };

    const handleToggleArchiveDrive = (driveId) => {
      setDrives((prev) =>
        prev.map((d) => {
          if (d.id !== driveId) return d;
          const nextStatus = d.status === 'Closed' ? 'Upcoming' : 'Closed';
          setAuditLog((a) => [{ actor: 'TPO Admin', action: `Changed ${d.company.name} status to ${nextStatus}`, at: 'Just now' }, ...a]);
          return { ...d, status: nextStatus, isUpdated: true };
        })
      );
      showToast('Drive status updated.');
    };

    const handleBulkImportDrives = (validDrives) => {
      setDrives((prev) => [...validDrives, ...prev]);
      setAuditLog((prev) => [
        { actor: 'TPO Admin', action: `Bulk imported ${validDrives.length} drive(s) via CSV`, at: 'Just now' },
        ...prev
      ]);
      showToast(`Imported ${validDrives.length} verified drive(s) from CSV.`);
    };

    const handleResolveQuery = (queryId, replyText) => {
      setQueries((prev) =>
        prev.map((q) => (q.id === queryId ? { ...q, status: 'Resolved', reply: replyText } : q))
      );
      setAuditLog((prev) => [{ actor: 'TPO Admin', action: `Resolved student query ${queryId}`, at: 'Just now' }, ...prev]);
      showToast('Query marked resolved.');
    };

    const handleRegisterCollege = (col) => {
      setColleges((prev) => [...prev, col]);
      showToast(`${col.name} submitted for Super Admin verification.`);
    };

    const handleApproveCollege = (colId) => {
      setColleges((prev) => prev.map((c) => (c.id === colId ? { ...c, status: 'Approved' } : c)));
      showToast('College approved and isolated workspace provisioned.');
    };

    const handleRejectCollege = (colId) => {
      setColleges((prev) => prev.map((c) => (c.id === colId ? { ...c, status: 'Rejected' } : c)));
      showToast('College registration rejected.');
    };

    const resetFilters = () => {
      setSearch('');
      setOnlyEligible(false);
      setOnlyBookmarked(false);
      setFilterType('All');
      setFilterStatus('All');
      setFilterBranch('All');
    };

    return html`
      <div>
        <a href="#main-content" class="skip-link">Skip to main content</a>
        <!-- Top Institutional Masthead -->
        <header class="topbar">
          <div class="topbar-inner">
            <div class="brand-lockup" onClick=${() => setActiveTab('drives')}>
              <div class="brand-mark">Y</div>
              <div class="brand-text">
                <span class="brand-name">YourTPO</span>
                <span class="brand-college">
                  <${Icon} name="shield" size=${11} /> NIT Hamirpur • @nith.ac.in
                </span>
              </div>
            </div>

            <nav class="nav-tabs" aria-label="Primary Navigation">
              <button class="nav-tab ${activeTab === 'drives' ? 'active' : ''}" onClick=${() => setActiveTab('drives')}>
                <${Icon} name="briefcase" size=${15} /> Drives Ledger
              </button>
              <button class="nav-tab ${activeTab === 'calendar' ? 'active' : ''}" onClick=${() => setActiveTab('calendar')}>
                <${Icon} name="calendar" size=${15} /> Calendar
              </button>
              <button
                class="nav-tab ${activeTab === 'admin' ? 'active' : ''}"
                onClick=${() => {
                  if (role === 'student') setRole('tpo_admin');
                  setActiveTab('admin');
                }}
              >
                <${Icon} name="shield" size=${15} /> TPO Admin
              </button>
              <button class="nav-tab ${activeTab === 'colleges' ? 'active' : ''}" onClick=${() => setActiveTab('colleges')}>
                <${Icon} name="building" size=${15} /> Colleges
              </button>
            </nav>

            <div class="topbar-actions">
              <div class="role-switcher" title="Switch persona to test Student, TPO Admin, and Super Admin workflows">
                <span style=${{ color: 'var(--text-muted)' }}>Role:</span>
                <select
                  aria-label="Switch user role"
                  value=${role}
                  onChange=${(e) => {
                    const next = e.target.value;
                    setRole(next);
                    if (next === 'tpo_admin') setActiveTab('admin');
                    if (next === 'super_admin') setActiveTab('colleges');
                    if (next === 'student' && activeTab === 'admin') setActiveTab('drives');
                  }}
                >
                  <option value="student">Student</option>
                  <option value="tpo_admin">TPO Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>

              <button class="profile-pill" onClick=${() => setProfileModalOpen(true)} title="Edit student profile to test live eligibility">
                <${Icon} name="user" size=${15} />
                <span><strong>${student.branch}</strong> • <span class="mono">${Number(student.cgpa).toFixed(2)}</span></span>
              </button>
            </div>
          </div>
        </header>

        <!-- Main Workspace -->
        <main id="main-content" class="container">
          ${activeTab === 'drives' && html`
            <div>
              <div class="editorial-banner">
                <div>
                  <div class="editorial-kicker">Placement & Internship Ledger • Season 2026–27</div>
                  <h1 class="editorial-title">NIT Hamirpur Campus Drives</h1>
                  <p class="editorial-subtitle">
                    Every visiting company, role-level eligibility rule, selection round, and senior interview note — verified by the Training & Placement Office.
                  </p>
                </div>

                <div class="kpi-strip">
                  <div class="kpi-box">
                    <div class="kpi-label">Active Drives</div>
                    <div class="kpi-value">${openDriveCount}</div>
                  </div>
                  <div class="kpi-box" style=${{ borderColor: 'var(--brand-pine-border)', background: 'var(--brand-pine-tint)' }}>
                    <div class="kpi-label" style=${{ color: 'var(--brand-pine)' }}>Eligible for You</div>
                    <div class="kpi-value" style=${{ color: 'var(--brand-pine)' }}>${eligibleDriveCount}</div>
                  </div>
                  <div class="kpi-box">
                    <div class="kpi-label">Bookmarked</div>
                    <div class="kpi-value">${bookmarks.length}</div>
                  </div>
                </div>
              </div>

              <!-- Mobile Filter Toggle -->
              <div class="mobile-filter-bar">
                <button class="btn btn-outline" style=${{ flex: 1 }} onClick=${() => setMobileFiltersOpen(!mobileFiltersOpen)}>
                  <${Icon} name="filter" size=${15} /> ${mobileFiltersOpen ? 'Hide Filters' : 'Filters & Eligibility'}
                </button>
                <button
                  class="btn ${onlyEligible ? 'btn-primary' : 'btn-outline'}"
                  onClick=${() => setOnlyEligible(!onlyEligible)}
                >
                  Eligible Only
                </button>
              </div>

              <div class="ledger-layout">
                <!-- Left Faceted Filter Rail -->
                <aside class="filter-rail ${mobileFiltersOpen ? 'mobile-open' : ''}">
                  <div class="filter-header">
                    <span class="filter-title"><${Icon} name="filter" size=${15} /> Filter Drives</span>
                    <button class="btn btn-sm btn-ghost" onClick=${resetFilters}>Reset</button>
                  </div>

                  <div
                    class="toggle-card"
                    role="switch"
                    aria-checked=${onlyEligible}
                    tabIndex="0"
                    onClick=${() => setOnlyEligible(!onlyEligible)}
                    onKeyDown=${(e) => (e.key === 'Enter' || e.key === ' ') && setOnlyEligible(!onlyEligible)}
                  >
                    <span class="toggle-card-text">Only drives I am eligible for</span>
                    <div class="switch ${onlyEligible ? 'on' : ''}"></div>
                  </div>

                  <div
                    class="toggle-card"
                    style=${{ background: 'var(--bg-paper)', borderColor: 'var(--border-hairline)' }}
                    role="switch"
                    aria-checked=${onlyBookmarked}
                    tabIndex="0"
                    onClick=${() => setOnlyBookmarked(!onlyBookmarked)}
                    onKeyDown=${(e) => (e.key === 'Enter' || e.key === ' ') && setOnlyBookmarked(!onlyBookmarked)}
                  >
                    <span class="toggle-card-text" style=${{ color: 'var(--text-primary)' }}>Bookmarked drives only</span>
                    <div class="switch ${onlyBookmarked ? 'on' : ''}"></div>
                  </div>

                  <div class="field">
                    <span class="field-label">Drive Type</span>
                    <div class="chip-group">
                      ${['All', 'Placement', 'Internship', 'Both'].map((t) => html`
                        <button key=${t} class="filter-chip ${filterType === t ? 'active' : ''}" onClick=${() => setFilterType(t)}>${t}</button>
                      `)}
                    </div>
                  </div>

                  <div class="field">
                    <span class="field-label">Status</span>
                    <div class="chip-group">
                      ${['All', 'Upcoming', 'Ongoing', 'Closed'].map((s) => html`
                        <button key=${s} class="filter-chip ${filterStatus === s ? 'active' : ''}" onClick=${() => setFilterStatus(s)}>${s}</button>
                      `)}
                    </div>
                  </div>

                  <div class="field">
                    <label class="field-label" for="filter-branch">Branch</label>
                    <select id="filter-branch" class="select" value=${filterBranch} onChange=${(e) => setFilterBranch(e.target.value)}>
                      <option value="All">All Branches</option>
                      ${BRANCHES.map((b) => html`<option key=${b} value=${b}>${b}</option>`)}
                    </select>
                  </div>

                  <div style=${{ paddingTop: '10px', borderTop: '1px solid var(--border-hairline)', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Checking against: <strong class="mono">${student.branch} • ${Number(student.cgpa).toFixed(2)} CGPA • ${student.backlogs} BL</strong>
                    <div style=${{ marginTop: '6px' }}>
                      <button class="btn btn-sm btn-outline" style=${{ width: '100%' }} onClick=${() => setProfileModalOpen(true)}>
                        Edit My Profile
                      </button>
                    </div>
                  </div>
                </aside>

                <!-- Right Drives Ledger -->
                <section>
                  <div class="ledger-toolbar">
                    <div class="search-wrap">
                      <${Icon} name="search" size=${16} />
                      <input
                        aria-label="Search company or role"
                        class="input search-input"
                        placeholder="Search company or role (e.g. Atlassian, Embedded, MTS)..."
                        value=${search}
                        onInput=${(e) => setSearch(e.target.value)}
                      />
                    </div>
                    <span class="mono" style=${{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Showing ${filteredDrives.length} of ${drives.length} drives
                    </span>
                  </div>

                  ${filteredDrives.length === 0 ? html`
                    <div class="section-card" style=${{ textAlign: 'center', padding: '44px 24px' }}>
                      <p style=${{ fontWeight: 700, fontSize: '1rem', marginBottom: '6px' }}>No drives match your filters</p>
                      <p style=${{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                        Try clearing your search query or toggling off "Only drives I am eligible for".
                      </p>
                      <button class="btn btn-secondary" onClick=${resetFilters}>Reset All Filters</button>
                    </div>
                  ` : html`
                    <div class="drives-list">
                      ${filteredDrives.map(({ drive, eligibility }) => {
                        const comp = getDriveMaxCompLabel(drive);
                        const isSaved = bookmarks.includes(drive.id);
                        return html`
                          <article
                            key=${drive.id}
                            class="drive-row"
                            onClick=${() => setSelectedDriveId(drive.id)}
                          >
                            <div
                              class="company-monogram"
                              style=${{ background: drive.company.monogramBg, color: drive.company.monogramColor }}
                            >
                              ${drive.company.monogram}
                            </div>

                            <div class="drive-main">
                              <div class="drive-top-line">
                                <span class="drive-company">${drive.company.name}</span>
                                <span class="badge badge-neutral">${drive.type}</span>
                                <span class="badge ${drive.status === 'Ongoing' ? 'badge-info' : drive.status === 'Closed' ? 'badge-neutral' : 'badge-warning'}">
                                  ${drive.status}
                                </span>
                                ${drive.isUpdated && html`<span class="badge badge-updated">Updated</span>`}
                              </div>

                              <div class="drive-roles-summary">
                                ${drive.roles.map((r) => r.title).join(' · ')}
                              </div>

                              <div class="drive-meta-row">
                                <span class="meta-item"><${Icon} name="briefcase" size=${13} /> ${drive.roles.length} role${drive.roles.length > 1 ? 's' : ''}</span>
                                <span class="meta-item"><${Icon} name="map-pin" size=${13} /> ${drive.roles[0]?.location || 'India'}</span>
                                <span class="meta-item mono"><${Icon} name="clock" size=${13} /> Cutoff ${formatDateShort(drive.deadline)}</span>
                                ${drive.experiences.length > 0 && html`
                                  <span class="meta-item" style=${{ color: 'var(--brand-pine)', fontWeight: 600 }}>
                                    ${drive.experiences.length} senior note${drive.experiences.length > 1 ? 's' : ''}
                                  </span>
                                `}
                              </div>

                              <div class="eligibility-reason">
                                <div style=${{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                  <span class="badge ${eligibility.isEligible ? 'badge-eligible' : 'badge-ineligible'}">
                                    <${Icon} name=${eligibility.isEligible ? 'check-circle' : 'x-circle'} size=${12} />
                                    ${eligibility.isEligible ? 'Eligible' : 'Not Eligible'}
                                  </span>
                                  <span style=${{ color: 'var(--text-secondary)' }}>${eligibility.summaryReason}</span>
                                </div>
                              </div>
                            </div>

                            <div class="drive-right">
                              <div>
                                <div class="comp-figure">${comp.primary}</div>
                                <div class="comp-sub">${comp.sub}</div>
                              </div>
                              <div style=${{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <button
                                  class="icon-btn ${isSaved ? 'active' : ''}"
                                  aria-label=${isSaved ? `Remove ${drive.company.name} bookmark` : `Bookmark ${drive.company.name}`}
                                  aria-pressed=${isSaved}
                                  onClick=${(e) => toggleBookmark(drive.id, e)}
                                  title=${isSaved ? 'Remove bookmark' : 'Bookmark drive'}
                                >
                                  <${Icon} name="bookmark" size=${15} className=${isSaved ? 'filled' : ''} />
                                </button>
                                <span class="btn btn-sm btn-outline">View Details</span>
                              </div>
                            </div>
                          </article>
                        `;
                      })}
                    </div>
                  `}
                </section>
              </div>
            </div>
          `}

          ${activeTab === 'calendar' && html`
            <${CalendarView}
              drives=${drives}
              bookmarks=${bookmarks}
              onSelectDrive=${(d) => setSelectedDriveId(d.id)}
              onShowToast=${showToast}
            />
          `}

          ${activeTab === 'admin' && html`
            <${AdminPanel}
              drives=${drives}
              queries=${queries}
              auditLog=${auditLog}
              onCreateDrive=${handleCreateDrive}
              onUpdateDrive=${handleUpdateDrive}
              onDuplicateDrive=${handleDuplicateDrive}
              onToggleArchiveDrive=${handleToggleArchiveDrive}
              onBulkImportDrives=${handleBulkImportDrives}
              onResolveQuery=${handleResolveQuery}
              onShowToast=${showToast}
            />
          `}

          ${activeTab === 'colleges' && html`
            <${MultiCollegeView}
              colleges=${colleges}
              role=${role}
              onRegisterCollege=${handleRegisterCollege}
              onApproveCollege=${handleApproveCollege}
              onRejectCollege=${handleRejectCollege}
              onShowToast=${showToast}
            />
          `}
        </main>

        <!-- Mobile Bottom Navigation -->
        <nav class="mobile-bottom-nav" aria-label="Mobile Navigation">
          <button class="mobile-nav-btn ${activeTab === 'drives' ? 'active' : ''}" onClick=${() => setActiveTab('drives')}>
            <${Icon} name="briefcase" size=${18} />
            <span>Drives</span>
          </button>
          <button class="mobile-nav-btn ${activeTab === 'calendar' ? 'active' : ''}" onClick=${() => setActiveTab('calendar')}>
            <${Icon} name="calendar" size=${18} />
            <span>Calendar</span>
          </button>
          <button class="mobile-nav-btn ${activeTab === 'admin' ? 'active' : ''}" onClick=${() => setActiveTab('admin')}>
            <${Icon} name="shield" size=${18} />
            <span>TPO Admin</span>
          </button>
          <button class="mobile-nav-btn ${activeTab === 'colleges' ? 'active' : ''}" onClick=${() => setActiveTab('colleges')}>
            <${Icon} name="building" size=${18} />
            <span>Colleges</span>
          </button>
        </nav>

        <!-- Drive Detail Drawer -->
        ${selectedDrive && html`
          <${DriveDetailDrawer}
            drive=${selectedDrive}
            student=${student}
            isBookmarked=${bookmarks.includes(selectedDrive.id)}
            onToggleBookmark=${toggleBookmark}
            onClose=${() => setSelectedDriveId(null)}
            onSubmitQuery=${handleSubmitQuery}
            onAddExperience=${handleAddExperience}
            onShowToast=${showToast}
          />
        `}

        <!-- Student Profile Modal (FR-2 + Live Eligibility Testing) -->
        ${profileModalOpen && html`
          <div class="modal-backdrop" onClick=${(e) => e.target === e.currentTarget && setProfileModalOpen(false)}>
            <div class="modal-card" role="dialog" aria-modal="true" aria-label="Student Profile">
              <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <div>
                  <h2 class="font-display" style=${{ fontSize: '1.25rem', fontWeight: 700 }}>Student Academic Profile</h2>
                  <p style=${{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Verified via Google OAuth (<span class="mono">${student.email}</span>). CGPA is never visible to other students.
                  </p>
                </div>
                <button class="icon-btn" onClick=${() => setProfileModalOpen(false)}><${Icon} name="x" size=${16} /></button>
              </div>

              <div style=${{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div class="field" style=${{ gridColumn: '1 / -1' }}>
                  <label class="field-label">Full Name</label>
                  <input class="input" value=${student.name} onInput=${(e) => setStudent({ ...student, name: e.target.value })} />
                </div>
                <div class="field">
                  <label class="field-label">Branch</label>
                  <select class="select" value=${student.branch} onChange=${(e) => setStudent({ ...student, branch: e.target.value })}>
                    ${BRANCHES.map((b) => html`<option key=${b} value=${b}>${b}</option>`)}
                  </select>
                </div>
                <div class="field">
                  <label class="field-label">Batch Year</label>
                  <input class="input mono" type="number" value=${student.batchYear} onInput=${(e) => setStudent({ ...student, batchYear: e.target.value })} />
                </div>
                <div class="field">
                  <label class="field-label">Current CGPA (0 - 10)</label>
                  <input class="input mono" type="number" step="0.01" min="0" max="10" value=${student.cgpa} onInput=${(e) => setStudent({ ...student, cgpa: parseFloat(e.target.value) || 0 })} />
                </div>
                <div class="field">
                  <label class="field-label">Active Backlogs</label>
                  <input class="input mono" type="number" min="0" value=${student.backlogs} onInput=${(e) => setStudent({ ...student, backlogs: parseInt(e.target.value, 10) || 0 })} />
                </div>
                <div class="field" style=${{ gridColumn: '1 / -1' }}>
                  <label class="field-label">LinkedIn URL (Optional)</label>
                  <input class="input" value=${student.linkedinUrl} onInput=${(e) => setStudent({ ...student, linkedinUrl: e.target.value })} />
                </div>
              </div>

              <div style=${{ marginTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  class="btn btn-sm btn-ghost"
                  onClick=${handleResetDemoData}
                >
                  Reset Demo Data
                </button>
                <button
                  class="btn btn-primary"
                  onClick=${() => {
                    setProfileModalOpen(false);
                    showToast(`Eligibility recalculated for ${student.branch} • ${Number(student.cgpa).toFixed(2)} CGPA`);
                  }}
                >
                  Save & Recalculate Eligibility
                </button>
              </div>
            </div>
          </div>
        `}

        <!-- Toast Feedback -->
        ${toast && html`
          <div class="toast" role="status" aria-live="polite">
            <${Icon} name="check-circle" size=${16} />
            <span>${toast}</span>
          </div>
        `}
      </div>
    `;
  }

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(React.createElement(App));
})();
