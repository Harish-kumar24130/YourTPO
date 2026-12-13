/* ==========================================================================
   Multi-College Onboarding & Verification (Phase 2: FR-24 to FR-29)
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.MultiCollegeView = function MultiCollegeView({
  colleges,
  role,
  onRegisterCollege,
  onApproveCollege,
  onRejectCollege,
  onShowToast
}) {
  const html = htm.bind(React.createElement);
  const { Icon } = window.YourTPO;

  const [name, setName] = React.useState('');
  const [city, setCity] = React.useState('');
  const [state, setState] = React.useState('');
  const [officialEmail, setOfficialEmail] = React.useState('');
  const [docName, setDocName] = React.useState('TPO_Authorization_Letterhead.pdf');
  const [otpSent, setOtpSent] = React.useState(false);
  const [otpCode, setOtpCode] = React.useState('');

  const handleSendOtp = () => {
    const domain = (officialEmail.split('@')[1] || '').toLowerCase();
    if (!domain.endsWith('.ac.in') && !domain.endsWith('.edu.in') && !domain.endsWith('.edu')) {
      onShowToast('Please use an institutional email domain (.ac.in or .edu.in).');
      return;
    }
    setOtpSent(true);
    onShowToast(`Verification OTP sent to ${officialEmail} (use 482910 for demo).`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!otpSent || otpCode.trim().length < 4) {
      onShowToast('Verify your institutional email OTP first.');
      return;
    }
    const domain = officialEmail.split('@')[1].toLowerCase();
    onRegisterCollege({
      id: 'col-' + Date.now(),
      name: name.trim(),
      shortName: name.trim().split(' ').slice(0, 2).join(' '),
      city: city.trim(),
      state: state.trim(),
      emailDomain: domain,
      officialEmail: officialEmail.trim(),
      status: 'Pending',
      studentsCount: 0,
      drivesCount: 0,
      createdAt: '2026-12-13'
    });
    setName('');
    setCity('');
    setState('');
    setOfficialEmail('');
    setOtpSent(false);
    setOtpCode('');
  };

  return html`
    <div>
      <div class="editorial-banner">
        <div>
          <div class="editorial-kicker">Multi-Tenant Architecture • Phase 2</div>
          <h1 class="editorial-title">Verified Campus Registry</h1>
          <p class="editorial-subtitle">
            YourTPO launches with NIT Hamirpur and isolates every college's drives, students, and RLS policies by verified institutional domain.
          </p>
        </div>
      </div>

      <div style=${{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px', alignItems: 'start' }}>
        <!-- College Directory & Super Admin Queue -->
        <div class="section-card">
          <div class="section-heading">
            <span>Registered Institutions</span>
            <span class="badge badge-info"><${Icon} name="shield" size=${12} /> RLS Isolated</span>
          </div>
          <div style=${{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            ${colleges.map((c) => html`
              <div key=${c.id} style=${{ padding: '14px', background: 'var(--bg-paper)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-sm)' }}>
                <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <strong style=${{ fontSize: '0.95rem' }}>${c.name}</strong>
                  <span class="badge ${c.status === 'Approved' ? 'badge-eligible' : c.status === 'Rejected' ? 'badge-ineligible' : 'badge-warning'}">
                    ${c.status}
                  </span>
                </div>
                <div style=${{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  ${c.city}, ${c.state} • Domain: <span class="mono">@${c.emailDomain}</span>
                </div>
                <div style=${{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Contact: <span class="mono">${c.officialEmail}</span>
                </div>
                ${role === 'super_admin' && c.status === 'Pending' && html`
                  <div style=${{ marginTop: '10px', display: 'flex', gap: '8px' }}>
                    <button class="btn btn-sm btn-primary" onClick=${() => onApproveCollege(c.id)}>Approve College</button>
                    <button class="btn btn-sm btn-danger-outline" onClick=${() => onRejectCollege(c.id)}>Reject</button>
                  </div>
                `}
              </div>
            `)}
          </div>
          ${role !== 'super_admin' && html`
            <p style=${{ marginTop: '12px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Tip: Switch role to <strong>Super Admin</strong> in the top bar to approve or reject pending colleges.
            </p>
          `}
        </div>

        <!-- Register a New College (FR-24 to FR-27) -->
        <div class="section-card">
          <div class="section-heading"><span>Onboard Your College</span></div>
          <form onSubmit=${handleSubmit} style=${{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div class="field">
              <label class="field-label">Full Institution Name *</label>
              <input class="input" placeholder="e.g. NIT Kurukshetra" value=${name} onInput=${(e) => setName(e.target.value)} required />
            </div>
            <div style=${{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div class="field">
                <label class="field-label">City *</label>
                <input class="input" placeholder="Kurukshetra" value=${city} onInput=${(e) => setCity(e.target.value)} required />
              </div>
              <div class="field">
                <label class="field-label">State *</label>
                <input class="input" placeholder="Haryana" value=${state} onInput=${(e) => setState(e.target.value)} required />
              </div>
            </div>
            <div class="field">
              <label class="field-label">Official TPO Email (.ac.in / .edu.in) *</label>
              <div style=${{ display: 'flex', gap: '8px' }}>
                <input class="input" type="email" placeholder="tpo@nitkkr.ac.in" value=${officialEmail} onInput=${(e) => setOfficialEmail(e.target.value)} required />
                <button type="button" class="btn btn-secondary" onClick=${handleSendOtp}>Send OTP</button>
              </div>
            </div>
            ${otpSent && html`
              <div class="field">
                <label class="field-label">Email OTP *</label>
                <input class="input mono" placeholder="Enter 6-digit OTP (e.g. 482910)" value=${otpCode} onInput=${(e) => setOtpCode(e.target.value)} required />
              </div>
            `}
            <div class="field">
              <label class="field-label">Verification Document (TPO Letterhead / Institute ID)</label>
              <input class="input" value=${docName} onInput=${(e) => setDocName(e.target.value)} />
            </div>
            <button type="submit" class="btn btn-primary" style=${{ marginTop: '4px' }}>Submit for Super Admin Review</button>
          </form>
        </div>
      </div>
    </div>
  `;
};
