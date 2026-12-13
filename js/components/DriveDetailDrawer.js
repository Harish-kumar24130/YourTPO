/* ==========================================================================
   Drive Detail Drawer (FR-8, FR-9, Section 7.3, 7.6, 7.7)
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.DriveDetailDrawer = function DriveDetailDrawer({
  drive,
  student,
  isBookmarked,
  onToggleBookmark,
  onClose,
  onSubmitQuery,
  onAddExperience,
  onShowToast
}) {
  const html = htm.bind(React.createElement);
  const { Icon, evaluateDriveEligibility, formatComp, formatDateTime, sanitizeUrl } = window.YourTPO;

  React.useEffect(() => {
    if (!drive) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drive, onClose]);

  const [queryCat, setQueryCat] = React.useState('Wrong Date / Venue');
  const [queryMsg, setQueryMsg] = React.useState('');
  const [expOpen, setExpOpen] = React.useState(false);
  const [expContent, setExpContent] = React.useState('');
  const [expRounds, setExpRounds] = React.useState('OA + 2 Tech + HR');

  if (!drive) return null;

  const eligibility = evaluateDriveEligibility(drive, student);

  const handleQuerySubmit = (e) => {
    e.preventDefault();
    if (!queryMsg.trim()) return;
    onSubmitQuery({
      driveId: drive.id,
      companyName: drive.company.name,
      category: queryCat,
      message: queryMsg.trim()
    });
    setQueryMsg('');
  };

  const handleExpSubmit = (e) => {
    e.preventDefault();
    if (!expContent.trim()) return;
    onAddExperience(drive.id, {
      id: 'exp-' + Date.now(),
      authorName: student.name,
      authorType: 'Student',
      branch: `${student.branch} '${String(student.batchYear).slice(-2)}`,
      linkedinUrl: student.linkedinUrl,
      roundsFaced: expRounds,
      format: 'text',
      content: expContent.trim(),
      verifiedOptIn: true
    });
    setExpContent('');
    setExpOpen(false);
  };

  return html`
    <div class="detail-overlay" onClick=${(e) => e.target === e.currentTarget && onClose()}>
      <div class="detail-drawer" role="dialog" aria-modal="true" aria-label="${drive.company.name} Drive Details">
        <div class="drawer-header">
          <div style=${{ display: 'flex', gap: '14px', alignItems: 'center', minWidth: 0 }}>
            <div
              class="company-monogram"
              style=${{ background: drive.company.monogramBg, color: drive.company.monogramColor }}
            >
              ${drive.company.monogram}
            </div>
            <div style=${{ minWidth: 0 }}>
              <div style=${{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h2 class="font-display" style=${{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                  ${drive.company.name}
                </h2>
                <span class="badge badge-neutral">${drive.type}</span>
                <span class="badge ${drive.status === 'Ongoing' ? 'badge-info' : drive.status === 'Closed' ? 'badge-neutral' : 'badge-warning'}">
                  ${drive.status}
                </span>
                ${drive.isUpdated && html`<span class="badge badge-updated">Updated by TPO</span>`}
              </div>
              <div style=${{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <span>Season ${drive.season}</span>
                <span>•</span>
                <a href=${sanitizeUrl(drive.company.website)} target="_blank" rel="noopener noreferrer" style=${{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Company Website <${Icon} name="external" size=${12} />
                </a>
                <span>•</span>
                <span class="mono">Deadline: ${formatDateTime(drive.deadline)}</span>
              </div>
            </div>
          </div>

          <div style=${{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              class="icon-btn ${isBookmarked ? 'active' : ''}"
              onClick=${() => onToggleBookmark(drive.id)}
              title=${isBookmarked ? 'Remove bookmark' : 'Bookmark drive'}
            >
              <${Icon} name="bookmark" size=${16} className=${isBookmarked ? 'filled' : ''} />
            </button>
            <button class="icon-btn" onClick=${onClose} aria-label="Close details">
              <${Icon} name="x" size=${18} />
            </button>
          </div>
        </div>

        <div class="drawer-body">
          <!-- Eligibility Banner + Apply CTA -->
          <div
            class="section-card"
            style=${{
              background: eligibility.isEligible ? 'var(--status-success-bg)' : 'var(--status-error-bg)',
              borderColor: eligibility.isEligible ? 'var(--status-success-border)' : 'var(--status-error-border)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px'
            }}
          >
            <div style=${{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: '1 1 300px' }}>
              <div style=${{ color: eligibility.isEligible ? 'var(--status-success-text)' : 'var(--status-error-text)', marginTop: '2px' }}>
                <${Icon} name=${eligibility.isEligible ? 'check-circle' : 'x-circle'} size=${20} />
              </div>
              <div>
                <div style=${{ fontWeight: 700, fontSize: '0.9375rem', color: eligibility.isEligible ? 'var(--status-success-text)' : 'var(--status-error-text)' }}>
                  ${eligibility.isEligible ? `You are eligible for ${eligibility.eligibleCount} of ${eligibility.totalRoles} role(s)` : 'Not Eligible based on your current profile'}
                </div>
                <div style=${{ fontSize: '0.8125rem', color: 'var(--text-primary)', marginTop: '2px' }}>
                  ${eligibility.summaryReason}
                </div>
              </div>
            </div>

            <a
              href=${sanitizeUrl(drive.applyUrl)}
              target="_blank"
              rel="noopener noreferrer"
              class="btn ${eligibility.isEligible ? 'btn-primary' : 'btn-secondary'}"
              onClick=${(e) => {
                if (!eligibility.isEligible) {
                  e.preventDefault();
                  onShowToast('You do not meet the minimum eligibility criteria for this drive.');
                }
              }}
            >
              Apply on Portal <${Icon} name="external" size=${15} />
            </a>
          </div>

          <!-- TPO Change Log (FR-22) -->
          ${drive.changeLog && drive.changeLog.length > 0 && html`
            <div class="section-card" style=${{ background: 'var(--accent-terracotta-tint)', borderColor: 'var(--accent-terracotta-border)', padding: '14px 18px' }}>
              <div style=${{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-terracotta)', marginBottom: '4px' }}>
                Recent TPO Update Log
              </div>
              ${drive.changeLog.map((log, i) => html`
                <div key=${i} style=${{ fontSize: '0.8125rem', color: 'var(--text-primary)' }}>
                  <span class="mono" style=${{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>[${log.at}]</span> ${log.note} — <strong>${log.by}</strong>
                </div>
              `)}
            </div>
          `}

          <!-- About Company -->
          <div class="section-card">
            <div class="section-heading">
              <span>About ${drive.company.name}</span>
              <span class="badge badge-info"><${Icon} name="shield" size=${12} /> Verified by NITH TPO</span>
            </div>
            <p style=${{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>${drive.company.description}</p>
            ${drive.attachments && drive.attachments.length > 0 && html`
              <div style=${{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                ${drive.attachments.map((att, idx) => html`
                  <button
                    key=${idx}
                    class="btn btn-sm btn-outline attachment-btn"
                    onClick=${() => onShowToast(`Opening ${att.name} (${att.size})`)}
                  >
                    <${Icon} name="file" size=${14} /> ${att.name} <span class="mono" style=${{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>(${att.size})</span>
                  </button>
                `)}
              </div>
            `}
          </div>

          <!-- Roles & Compensation Table -->
          <div class="section-card">
            <div class="section-heading">
              <span>Roles & Eligibility Breakdown</span>
              <span class="mono" style=${{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>${drive.roles.length} role(s)</span>
            </div>
            <div class="table-wrap">
              <table class="ledger-table">
                <thead>
                  <tr>
                    <th>Role & Location</th>
                    <th>Branches</th>
                    <th>Min CGPA</th>
                    <th>Backlogs</th>
                    <th>Compensation</th>
                    <th>Your Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${eligibility.roleResults.map(({ role, eligible, reason }) => html`
                    <tr key=${role.id}>
                      <td>
                        <div style=${{ fontWeight: 700 }}>${role.title}</div>
                        <div style=${{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          ${role.location} • ${role.openings} openings
                        </div>
                      </td>
                      <td class="mono" style=${{ fontSize: '0.75rem' }}>${role.eligibleBranches.join(', ')}</td>
                      <td class="mono">${Number(role.minCgpa).toFixed(2)}</td>
                      <td class="mono">≤ ${role.maxBacklogs}</td>
                      <td>
                        <div class="mono" style=${{ fontWeight: 700 }}>${formatComp(role)}</div>
                        ${role.ctcFixed && role.ctcVariable ? html`
                          <div style=${{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            ${role.ctcFixed}L fixed + ${role.ctcVariable}L var
                          </div>
                        ` : null}
                      </td>
                      <td>
                        <span class="badge ${eligible ? 'badge-eligible' : 'badge-ineligible'}">
                          ${eligible ? 'Eligible' : 'Not Eligible'}
                        </span>
                        <div style=${{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '4px', maxWidth: '190px' }}>
                          ${reason}
                        </div>
                      </td>
                    </tr>
                  `)}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Selection Process & OA Syllabus -->
          <div class="section-card">
            <div class="section-heading">
              <span>Selection Process & OA Pattern</span>
              <span class="mono" style=${{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>${drive.rounds.length} rounds</span>
            </div>

            ${drive.oaDetails && html`
              <div style=${{ background: 'var(--bg-stone)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-sm)', padding: '14px', marginBottom: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}>
                <div>
                  <div style=${{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>OA Platform</div>
                  <div style=${{ fontSize: '0.875rem', fontWeight: 700 }}>${drive.oaDetails.platform}</div>
                </div>
                <div>
                  <div style=${{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Pattern & Duration</div>
                  <div style=${{ fontSize: '0.875rem', fontWeight: 600 }}>${drive.oaDetails.pattern} (${drive.oaDetails.durationMins}m)</div>
                </div>
                <div>
                  <div style=${{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Negative Marking</div>
                  <div style=${{ fontSize: '0.875rem', fontWeight: 600 }}>${drive.oaDetails.negativeMarking}</div>
                </div>
                <div style=${{ gridColumn: '1 / -1' }}>
                  <div style=${{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Syllabus / Topics</div>
                  <div style=${{ fontSize: '0.84rem', color: 'var(--text-primary)' }}>${drive.oaDetails.syllabus}</div>
                </div>
              </div>
            `}

            <div class="rounds-timeline">
              ${drive.rounds.map((round) => html`
                <div key=${round.orderNo} class="round-step">
                  <div class="round-num">${round.orderNo}</div>
                  <div>
                    <div style=${{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                      <strong style=${{ fontSize: '0.9rem' }}>${round.type}</strong>
                      <span class="badge badge-neutral">${round.mode} • ${round.duration}</span>
                    </div>
                    <div style=${{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                      <span class="mono"><${Icon} name="calendar" size=${13} /> ${formatDateTime(round.startAt)}</span>
                      <span><${Icon} name="map-pin" size=${13} /> ${round.venueOrLink}</span>
                    </div>
                    <div style=${{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      Focus: ${round.topics}
                    </div>
                  </div>
                </div>
              `)}
            </div>
          </div>

          <!-- Past-Year Archive & Student Experiences (Section 7.6) -->
          <div class="section-card">
            <div class="section-heading">
              <span>Past-Year Archive & Experiences</span>
              <button class="btn btn-sm btn-outline" onClick=${() => setExpOpen(!expOpen)}>
                <${Icon} name="plus" size=${14} /> Share Experience
              </button>
            </div>

            ${drive.pastYear && html`
              <div style=${{ display: 'flex', gap: '16px', flexWrap: 'wrap', padding: '10px 14px', background: 'var(--bg-paper)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-sm)', marginBottom: '14px', fontSize: '0.82rem' }}>
                <span>Last visited: <strong class="mono">${drive.pastYear.visitedYear}</strong></span>
                <span>•</span>
                <span>Selected from NITH: <strong class="mono">${drive.pastYear.selectedCount} students</strong></span>
                <span>•</span>
                <span>Historical Offer: <strong class="mono">${drive.pastYear.medianOffer}</strong></span>
              </div>
            `}

            ${expOpen && html`
              <form onSubmit=${handleExpSubmit} style=${{ marginBottom: '16px', padding: '14px', background: 'var(--bg-stone)', borderRadius: 'var(--radius-sm)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div class="field">
                  <label class="field-label">Rounds Faced</label>
                  <input class="input" value=${expRounds} onInput=${(e) => setExpRounds(e.target.value)} required />
                </div>
                <div class="field">
                  <label class="field-label">Your Interview Feedback (Opt-in attribution: ${student.name})</label>
                  <textarea class="textarea" placeholder="Share topics asked, difficulty level, and tips for juniors..." value=${expContent} onInput=${(e) => setExpContent(e.target.value)} required></textarea>
                </div>
                <div style=${{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button type="button" class="btn btn-sm btn-ghost" onClick=${() => setExpOpen(false)}>Cancel</button>
                  <button type="submit" class="btn btn-sm btn-primary">Publish Experience</button>
                </div>
              </form>
            `}

            ${drive.experiences.length === 0 ? html`
              <p style=${{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>No student-contributed experiences recorded yet for this company.</p>
            ` : html`
              <div style=${{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                ${drive.experiences.map((exp) => html`
                  <div key=${exp.id} class="experience-card">
                    <div style=${{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                      <div style=${{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <strong style=${{ fontSize: '0.875rem' }}>${exp.authorName}</strong>
                        <span class="mono" style=${{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>${exp.branch}</span>
                        <span class="badge badge-neutral">Student-contributed</span>
                      </div>
                      <div style=${{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        ${exp.linkedinUrl && sanitizeUrl(exp.linkedinUrl) !== '#' && html`
                          <a href=${sanitizeUrl(exp.linkedinUrl)} target="_blank" rel="noopener noreferrer" style=${{ fontSize: '0.78rem', fontWeight: 600 }}>LinkedIn</a>
                        `}
                        <button
                          class="btn btn-sm btn-ghost"
                          style=${{ height: '26px', padding: '0 8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}
                          onClick=${() => onShowToast('Report submitted to TPO moderators for review.')}
                        >
                          Report
                        </button>
                      </div>
                    </div>
                    <div style=${{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--brand-pine)' }}>Rounds: ${exp.roundsFaced}</div>
                    <p style=${{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>${exp.content}</p>
                  </div>
                `)}
              </div>
            `}
          </div>

          <!-- Issue / Query Form (Section 7.7) -->
          <div class="section-card">
            <div class="section-heading">
              <span><${Icon} name="message" size=${16} /> Raise a Drive Query or Correction</span>
            </div>
            <form onSubmit=${handleQuerySubmit} style=${{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div class="field">
                <label class="field-label">Issue Type</label>
                <select class="select" value=${queryCat} onChange=${(e) => setQueryCat(e.target.value)}>
                  <option>Wrong Date / Venue</option>
                  <option>Eligibility Dispute</option>
                  <option>Missing JD / Compensation</option>
                  <option>Broken Application Link</option>
                </select>
              </div>
              <div class="field">
                <label class="field-label">Message to TPO</label>
                <textarea
                  class="textarea"
                  placeholder="Describe the discrepancy or question clearly..."
                  value=${queryMsg}
                  onInput=${(e) => setQueryMsg(e.target.value)}
                  required
                ></textarea>
              </div>
              <div style=${{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="submit" class="btn btn-secondary">Submit Query to TPO</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;
};
