import React, { useMemo } from 'react';

export default function DimensionPreview({ cfg, product, shelf, pxPerCm, ariaLabel }) {
  const gapCm = cfg.gapPx / Math.max(0.0001, pxPerCm);
  const box = useMemo(() => ({
    wPx: shelf.width * pxPerCm,
    hPx: shelf.height * pxPerCm,
  }), [shelf.width, shelf.height, pxPerCm]);

  const unit = useMemo(() => ({
    wPx: product.w * pxPerCm,
    hPx: product.h * pxPerCm,
  }), [product.w, product.h, pxPerCm]);

  const gapPx = gapCm * pxPerCm; // equals cfg.gapPx

  const rects = useMemo(() => {
    const r = [];
    for (let f = 0; f < cfg.facing; f++) {
      const baseX = f * (unit.wPx + (f > 0 ? gapPx : 0));
      for (let s = 0; s < cfg.stack; s++) {
        const x = baseX;
        const y = box.hPx - (s + 1) * unit.hPx;
        r.push({ x, y, w: unit.wPx, h: unit.hPx, key: `${f}-${s}` });
      }
    }
    return r;
  }, [box.hPx, cfg.facing, cfg.stack, gapPx, unit.hPx, unit.wPx]);

  return (
    <div aria-label={ariaLabel} role="img" style={{
      border: '1px solid #22304a',
      background: '#0f141f',
      borderRadius: 10,
      padding: 8,
    }}>
      <div style={{ position: 'relative', width: Math.max(220, box.wPx), height: Math.max(120, box.hPx), background: '#131a28', border: '1px solid #22304a', borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0.03) 1px, transparent 1px, transparent 16px)' }} />
        {rects.map(r => (
          <div key={r.key} style={{ position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, background: 'linear-gradient(180deg, rgba(255,255,255,.18), rgba(255,255,255,0)), #6aa8ff', border: '1px solid rgba(0,0,0,.35)', borderRadius: 4 }} />
        ))}
        <div style={{ position: 'absolute', right: 8, top: 8, background: '#0b0f17', border: '1px solid #22304a', color: '#9aacbf', fontSize: 11, borderRadius: 8, padding: '3px 6px' }} aria-label={`Stack count ${cfg.stack}`}>
          Stack × {cfg.stack}
        </div>
      </div>
    </div>
  );
}
