/* ==========================================================================
   YourTPO Formatting & URL Sanitization Utilities
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.sanitizeUrl = function (url) {
  if (!url || typeof url !== 'string') return '#';
  const trimmed = url.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return '#';
  } catch (e) {
    return '#';
  }
};

window.YourTPO.formatComp = function (role) {
  if (role.ctcFixed) {
    const total = (Number(role.ctcFixed) + Number(role.ctcVariable || 0))
      .toFixed(2)
      .replace(/\.00$/, '');
    return `${total} LPA`;
  }
  if (role.stipend) {
    return `₹${Number(role.stipend).toLocaleString('en-IN')}/mo`;
  }
  return 'Not disclosed';
};

window.YourTPO.getDriveMaxCompLabel = function (drive) {
  const ctcRoles = (drive.roles || []).filter((r) => r.ctcFixed);
  if (ctcRoles.length > 0) {
    const maxCtc = Math.max(
      ...ctcRoles.map((r) => Number(r.ctcFixed) + Number(r.ctcVariable || 0))
    );
    return {
      primary: `${maxCtc.toFixed(1).replace(/\.0$/, '')} LPA`,
      sub: 'CTC (Fixed + Var)'
    };
  }
  const stipRoles = (drive.roles || []).filter((r) => r.stipend);
  if (stipRoles.length > 0) {
    const maxStip = Math.max(...stipRoles.map((r) => Number(r.stipend)));
    return {
      primary: `₹${maxStip.toLocaleString('en-IN')}/mo`,
      sub: `${stipRoles[0].durationMonths || 2}-mo Stipend`
    };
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
