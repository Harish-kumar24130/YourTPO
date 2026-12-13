/* ==========================================================================
   Crisp 1.75px Stroke Icon Set (Lucide-aligned)
   ========================================================================== */

window.YourTPO = window.YourTPO || {};

window.YourTPO.Icon = function Icon({ name, size = 16, className = '' }) {
  const s = size;
  const props = {
    width: s,
    height: s,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    style: { flexShrink: 0, display: 'inline-block' }
  };

  switch (name) {
    case 'search':
      return React.createElement('svg', props,
        React.createElement('circle', { cx: 11, cy: 11, r: 8 }),
        React.createElement('path', { d: 'm21 21-4.3-4.3' })
      );
    case 'filter':
      return React.createElement('svg', props,
        React.createElement('polygon', { points: '22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3' })
      );
    case 'check':
      return React.createElement('svg', props,
        React.createElement('polyline', { points: '20 6 9 17 4 12' })
      );
    case 'check-circle':
      return React.createElement('svg', props,
        React.createElement('path', { d: 'M22 11.08V12a10 10 0 1 1-5.93-9.14' }),
        React.createElement('polyline', { points: '22 4 12 14.01 9 11.01' })
      );
    case 'x-circle':
      return React.createElement('svg', props,
        React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
        React.createElement('line', { x1: 15, y1: 9, x2: 9, y2: 15 }),
        React.createElement('line', { x1: 9, y1: 9, x2: 15, y2: 15 })
      );
    case 'x':
      return React.createElement('svg', props,
        React.createElement('line', { x1: 18, y1: 6, x2: 6, y2: 18 }),
        React.createElement('line', { x1: 6, y1: 6, x2: 18, y2: 18 })
      );
    case 'bookmark':
      return React.createElement('svg', { ...props, fill: className.includes('filled') ? 'currentColor' : 'none' },
        React.createElement('path', { d: 'm19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z' })
      );
    case 'calendar':
      return React.createElement('svg', props,
        React.createElement('rect', { width: 18, height: 18, x: 3, y: 4, rx: 2, ry: 2 }),
        React.createElement('line', { x1: 16, y1: 2, x2: 16, y2: 6 }),
        React.createElement('line', { x1: 8, y1: 2, x2: 8, y2: 6 }),
        React.createElement('line', { x1: 3, y1: 10, x2: 21, y2: 10 })
      );
    case 'map-pin':
      return React.createElement('svg', props,
        React.createElement('path', { d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' }),
        React.createElement('circle', { cx: 12, cy: 10, r: 3 })
      );
    case 'clock':
      return React.createElement('svg', props,
        React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
        React.createElement('polyline', { points: '12 6 12 12 16 14' })
      );
    case 'external':
      return React.createElement('svg', props,
        React.createElement('path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }),
        React.createElement('polyline', { points: '15 3 21 3 21 9' }),
        React.createElement('line', { x1: 10, y1: 14, x2: 21, y2: 3 })
      );
    case 'shield':
      return React.createElement('svg', props,
        React.createElement('path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' })
      );
    case 'briefcase':
      return React.createElement('svg', props,
        React.createElement('rect', { width: 20, height: 14, x: 2, y: 7, rx: 2, ry: 2 }),
        React.createElement('path', { d: 'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16' })
      );
    case 'building':
      return React.createElement('svg', props,
        React.createElement('rect', { width: 16, height: 20, x: 4, y: 2, rx: 2, ry: 2 }),
        React.createElement('path', { d: 'M9 22v-4h6v4' }),
        React.createElement('path', { d: 'M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01' })
      );
    case 'upload':
      return React.createElement('svg', props,
        React.createElement('path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }),
        React.createElement('polyline', { points: '17 8 12 3 7 8' }),
        React.createElement('line', { x1: 12, y1: 3, x2: 12, y2: 15 })
      );
    case 'download':
      return React.createElement('svg', props,
        React.createElement('path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }),
        React.createElement('polyline', { points: '7 10 12 15 17 10' }),
        React.createElement('line', { x1: 12, y1: 15, x2: 12, y2: 3 })
      );
    case 'alert':
      return React.createElement('svg', props,
        React.createElement('circle', { cx: 12, cy: 12, r: 10 }),
        React.createElement('line', { x1: 12, y1: 8, x2: 12, y2: 12 }),
        React.createElement('line', { x1: 12, y1: 16, x2: 12.01, y2: 16 })
      );
    case 'message':
      return React.createElement('svg', props,
        React.createElement('path', { d: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' })
      );
    case 'plus':
      return React.createElement('svg', props,
        React.createElement('line', { x1: 12, y1: 5, x2: 12, y2: 19 }),
        React.createElement('line', { x1: 5, y1: 12, x2: 19, y2: 12 })
      );
    case 'user':
      return React.createElement('svg', props,
        React.createElement('path', { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' }),
        React.createElement('circle', { cx: 12, cy: 7, r: 4 })
      );
    case 'file':
      return React.createElement('svg', props,
        React.createElement('path', { d: 'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' }),
        React.createElement('polyline', { points: '14 2 14 8 20 8' })
      );
    default:
      return null;
  }
};
