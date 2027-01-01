import { useCallback, useEffect, useRef, useState } from 'react';

// Full-screen viewer for the artwork. Tap a piece to open it big, pinch or
// double-tap to zoom, drag to pan while zoomed, arrows or swipe for the
// next piece. Turning the phone sideways fills the screen with the image.
export default function Lightbox({ pieces, index, onClose, onNavigate }) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const gesture = useRef(null);
  const frameRef = useRef(null);
  const piece = pieces[index];

  const reset = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const go = useCallback(
    (dir) => {
      reset();
      onNavigate((index + dir + pieces.length) % pieces.length);
    },
    [index, pieces.length, onNavigate, reset],
  );

  useEffect(() => {
    reset();
  }, [index, reset]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [go, onClose]);

  if (!piece) return null;

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (frameRef.current?.requestFullscreen) {
      frameRef.current.requestFullscreen().catch(() => {});
    }
  };

  const distance = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);

  const onTouchStart = (e) => {
    if (e.touches.length === 2) {
      gesture.current = {
        type: 'pinch',
        startDist: distance(e.touches[0], e.touches[1]),
        startScale: scale,
      };
    } else if (e.touches.length === 1) {
      const now = Date.now();
      const last = gesture.current?.lastTap ?? 0;
      gesture.current = {
        type: 'pan',
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        startOffset: offset,
        moved: false,
        lastTap: now - last < 300 ? 0 : now,
        doubleTap: now - last < 300,
      };
      if (gesture.current.doubleTap) {
        if (scale > 1) reset();
        else setScale(2.5);
      }
    }
  };

  const onTouchMove = (e) => {
    const g = gesture.current;
    if (!g) return;
    if (g.type === 'pinch' && e.touches.length === 2) {
      const next = (distance(e.touches[0], e.touches[1]) / g.startDist) * g.startScale;
      setScale(Math.min(5, Math.max(1, next)));
    } else if (g.type === 'pan' && e.touches.length === 1) {
      const dx = e.touches[0].clientX - g.startX;
      const dy = e.touches[0].clientY - g.startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) g.moved = true;
      if (scale > 1) {
        setOffset({ x: g.startOffset.x + dx, y: g.startOffset.y + dy });
      }
    }
  };

  const onTouchEnd = (e) => {
    const g = gesture.current;
    if (g?.type === 'pan' && scale === 1 && g.moved && e.changedTouches.length === 1) {
      const dx = e.changedTouches[0].clientX - g.startX;
      if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
    }
    if (scale <= 1.05) reset();
  };

  return (
    <div
      className="lightbox"
      ref={frameRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${piece.title} enlarged`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="lightbox-stage"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onDoubleClick={() => (scale > 1 ? reset() : setScale(2.5))}
      >
        <img
          src={piece.image}
          alt={`${piece.title} — ${piece.subject}`}
          draggable="false"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            cursor: scale > 1 ? 'grab' : 'zoom-in',
          }}
        />
      </div>
      <div className="lightbox-bar">
        <button type="button" className="lightbox-btn" onClick={() => go(-1)} aria-label="Previous piece">
          ←
        </button>
        <div className="lightbox-caption">
          <strong>{piece.title}</strong>
          <span>
            {index + 1} / {pieces.length} · pinch or double-tap to zoom
          </span>
        </div>
        <button type="button" className="lightbox-btn" onClick={() => go(1)} aria-label="Next piece">
          →
        </button>
        <button
          type="button"
          className="lightbox-btn"
          onClick={toggleFullscreen}
          aria-label="Toggle full screen"
        >
          ⛶
        </button>
        <button type="button" className="lightbox-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
    </div>
  );
}
