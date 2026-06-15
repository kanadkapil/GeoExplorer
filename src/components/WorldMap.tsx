import { useEffect, useState, useRef } from 'react';
import type { Country } from '../types';

interface WorldMapProps {
  countries: Country[];
  selectedCountry: Country | null;
  onCountrySelect: (country: Country) => void;
}

export default function WorldMap({ countries, selectedCountry, onCountrySelect }: WorldMapProps) {
  const [svgContent, setSvgContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [hoveredCountry, setHoveredCountry] = useState<Country | null>(null);
  
  // Zoom and Pan state
  const [zoom, setZoom] = useState({ scale: 1, x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  // Use refs to track drag vs click — avoids race condition with React state batching
  const dragStartPos  = useRef({ x: 0, y: 0 });   // cursor position at mousedown
  const dragStartZoom = useRef({ x: 0, y: 0 });   // zoom offset at mousedown
  const didDrag       = useRef(false);              // true only when moved > threshold
  const DRAG_THRESHOLD = 5;                         // px — below this = a click, not a pan

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/world-map.svg')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load map file');
        return res.text();
      })
      .then((data) => {
        // Strip hardcoded dimensions to make it responsive
        const cleaned = data
          .replace(/width="[^"]+"/, 'width="100%"')
          .replace(/height="[^"]+"/, 'height="100%"');
        setSvgContent(cleaned);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Helper to translate SVG click target to a Country.
  // Walks up the full ancestor chain collecting every element ID, then resolves
  // the first ID that matches a known country — skipping non-country IDs like
  // "world-map" (the SVG root) or other wrapper elements.
  const getCountryFromSvgTarget = (target: Element): Country | null => {
    let el: Element | null = target;

    while (el && el.tagName.toLowerCase() !== 'body') {
      const id = el.id;
      if (id && id !== 'world-map') {
        const upper = id.toUpperCase();

        // Try cca2 (2-letter) match first
        let found = countries.find(c => c.cca2 === upper);
        // Try cca3 (3-letter) match
        if (!found) found = countries.find(c => c.cca3 === upper);
        // Try name match for non-standard IDs like "_somaliland"
        if (!found) {
          const name = id.replace(/^_/, '').replace(/_/g, ' ').toLowerCase();
          found = countries.find(c => c.name.common.toLowerCase() === name);
        }

        if (found) return found;
      }
      el = el.parentElement;
    }

    return null;
  };

  const handleSvgClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Ignore click if user was actually panning (dragged beyond threshold)
    if (didDrag.current) return;
    const target = e.target as Element;
    const country = getCountryFromSvgTarget(target);
    if (country) {
      onCountrySelect(country);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      const dx = e.clientX - dragStartPos.current.x;
      const dy = e.clientY - dragStartPos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Only start panning once the threshold is exceeded
      if (dist > DRAG_THRESHOLD) {
        didDrag.current = true;
        setZoom((prev) => ({
          ...prev,
          x: e.clientX - dragStartZoom.current.x,
          y: e.clientY - dragStartZoom.current.y,
        }));
      }
    } else {
      const target = e.target as Element;
      const country = getCountryFromSvgTarget(target);
      setHoveredCountry(country);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return; // Left click only
    setIsDragging(true);
    didDrag.current = false;  // reset drag flag on every new press
    dragStartPos.current  = { x: e.clientX, y: e.clientY };
    dragStartZoom.current = { x: e.clientX - zoom.x, y: e.clientY - zoom.y };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    // Note: don't reset didDrag here — onClick fires after mouseup and still needs it.
    // It is reset on the next mousedown instead.
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    didDrag.current = false;
    setHoveredCountry(null);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const zoomFactor = 1.15;
    const newScale = e.deltaY < 0 ? zoom.scale * zoomFactor : zoom.scale / zoomFactor;
    const boundedScale = Math.max(1, Math.min(10, newScale));
    
    // Zoom centered on container
    setZoom((prev) => ({
      ...prev,
      scale: boundedScale,
    }));
  };

  const resetZoom = () => {
    setZoom({ scale: 1, x: 0, y: 0 });
  };

  // Generate dynamic styles for coloring countries
  const renderStyles = () => {
    let rules = `
      #world-map path, #world-map g {
        fill: #1d2021 !important;
        stroke: #323536 !important;
        stroke-width: 0.5px !important;
        transition: fill 0.2s ease, stroke 0.2s ease;
      }
    `;

    countries.forEach((c) => {
      const id = c.cca2.toLowerCase();
      let fill = 'rgba(40, 42, 43, 0.6)'; // default surface container color

      // Color code by continent for a cinematic look
      if (c.region === 'Asia') fill = 'rgba(168, 202, 239, 0.15)'; // Primary blue-tint
      else if (c.region === 'Europe') fill = 'rgba(113, 217, 205, 0.15)'; // Tertiary teal-tint
      else if (c.region === 'Americas') fill = 'rgba(235, 192, 120, 0.15)'; // Secondary gold-tint
      else if (c.region === 'Africa') fill = 'rgba(255, 180, 171, 0.15)'; // Error coral-tint
      else if (c.region === 'Oceania') fill = 'rgba(207, 229, 255, 0.18)'; // Bright blue-tint

      rules += `
        #world-map #${id}, #world-map [id="${id}"] path, #world-map #${id} path {
          fill: ${fill} !important;
        }
      `;
    });

    if (hoveredCountry) {
      const id = hoveredCountry.cca2.toLowerCase();
      rules += `
        #world-map #${id}, #world-map [id="${id}"] path, #world-map #${id} path {
          fill: rgba(168, 202, 239, 0.5) !important;
          stroke: #cfe5ff !important;
          stroke-width: 1px !important;
        }
      `;
    }

    if (selectedCountry) {
      const id = selectedCountry.cca2.toLowerCase();
      rules += `
        #world-map #${id}, #world-map [id="${id}"] path, #world-map #${id} path {
          fill: #ebc078 !important;
          stroke: #ffffff !important;
          stroke-width: 1.2px !important;
        }
      `;
    }

    return <style dangerouslySetInnerHTML={{ __html: rules }} />;
  };

  return (
    <div className="relative w-full h-[500px] md:h-[600px] bg-surface-container-lowest border border-outline-variant/30 rounded-xl overflow-hidden group select-none">
      {/* Zoom / Reset HUD controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
        <button
          onClick={() => setZoom(prev => ({ ...prev, scale: Math.min(10, prev.scale * 1.3) }))}
          className="w-10 h-10 bg-surface-container-high/80 hover:bg-surface-bright text-on-surface border border-outline-variant/30 rounded-lg flex items-center justify-center font-bold transition-colors shadow-lg active:scale-95"
        >
          <span className="material-symbols-outlined">add</span>
        </button>
        <button
          onClick={() => setZoom(prev => ({ ...prev, scale: Math.max(1, prev.scale / 1.3) }))}
          className="w-10 h-10 bg-surface-container-high/80 hover:bg-surface-bright text-on-surface border border-outline-variant/30 rounded-lg flex items-center justify-center font-bold transition-colors shadow-lg active:scale-95"
        >
          <span className="material-symbols-outlined">remove</span>
        </button>
        <button
          onClick={resetZoom}
          className="w-10 h-10 bg-surface-container-high/80 hover:bg-surface-bright text-on-surface border border-outline-variant/30 rounded-lg flex items-center justify-center font-bold transition-colors shadow-lg active:scale-95"
          title="Reset View"
        >
          <span className="material-symbols-outlined">restart_alt</span>
        </button>
      </div>

      {/* Floating Info Overlay */}
      <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
        <div className="glass-panel px-4 py-2 rounded-lg text-sm transition-all duration-300">
          {hoveredCountry ? (
            <div className="flex items-center gap-2">
              <img
                src={hoveredCountry.flags.png}
                alt=""
                className="w-6 h-4 object-cover rounded-sm border border-outline-variant/20"
              />
              <span className="font-bold text-on-surface">{hoveredCountry.name.common}</span>
              <span className="text-xs text-on-surface-variant font-data-label">
                ({hoveredCountry.region})
              </span>
            </div>
          ) : selectedCountry ? (
            <div className="flex items-center gap-2">
              <img
                src={selectedCountry.flags.png}
                alt=""
                className="w-6 h-4 object-cover rounded-sm border border-outline-variant/20"
              />
              <span className="font-bold text-secondary">{selectedCountry.name.common}</span>
              <span className="text-xs text-outline font-data-label">Selected</span>
            </div>
          ) : (
            <span className="text-on-surface-variant italic">
              Hover or click a country to explore
            </span>
          )}
        </div>
      </div>

      {renderStyles()}

      {loading ? (
        <div className="w-full h-full flex items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      ) : (
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onWheel={handleWheel}
          onClick={handleSvgClick}
          className={`w-full h-full flex items-center justify-center ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div
            className="w-full h-full transition-transform duration-75 ease-out"
            style={{
              transform: `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.scale})`,
              transformOrigin: 'center center',
            }}
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        </div>
      )}
    </div>
  );
}
