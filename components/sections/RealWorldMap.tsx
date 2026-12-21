"use client";

import * as React from "react";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";

const ACTIVE_COUNTRIES: Record<string, { name: string; code: string }> = {
  "356": { name: "India", code: "in" },
  "604": { name: "Peru", code: "pe" },
  "504": { name: "Morocco", code: "ma" },
  "840": { name: "United States", code: "us" },
  "528": { name: "Netherlands", code: "nl" },
  "710": { name: "South Africa", code: "za" },
  "818": { name: "Egypt", code: "eg" },
  "792": { name: "Türkiye", code: "tr" },
  "784": { name: "UAE", code: "ae" },
  "643": { name: "Russia", code: "ru" },
  "156": { name: "China", code: "cn" },
  "764": { name: "Thailand", code: "th" },
  "704": { name: "Vietnam", code: "vn" },
  "276": { name: "Germany", code: "de" },
};

function projectPoint([lon, lat]: number[]): [number, number] {
  const x = ((lon + 180) / 360) * 1000;
  // Crop Antarctica below -58 deg for clean map proportions
  const clampedLat = Math.max(-58, Math.min(84, lat));
  const y = ((84 - clampedLat) / 142) * 460;
  return [x, y];
}

function ringToPath(ring: number[][]): string {
  if (ring.length === 0) return "";
  let d = "";
  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    const [x, y] = projectPoint([lon, lat]);
    if (i === 0) {
      d += `M${x.toFixed(1)},${y.toFixed(1)}`;
    } else {
      const prevLon = ring[i - 1][0];
      // Avoid horizontal lines across the antimeridian
      if (Math.abs(lon - prevLon) > 180) {
        d += `M${x.toFixed(1)},${y.toFixed(1)}`;
      } else {
        d += `L${x.toFixed(1)},${y.toFixed(1)}`;
      }
    }
  }
  return d + "Z";
}

function geometryToPath(geometry: GeoJSON.Geometry): string {
  if (geometry.type === "Polygon") {
    return geometry.coordinates.map(ringToPath).join(" ");
  }
  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates
      .map((poly) => poly.map(ringToPath).join(" "))
      .join(" ");
  }
  return "";
}

export function RealWorldMap() {
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const countries = React.useMemo(() => {
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geo = feature(topology, topology.objects.countries);
    return geo.features
      .filter((f) => String(f.id) !== "010") // exclude Antarctica
      .map((f) => ({
        id: String(f.id).padStart(3, "0"),
        d: geometryToPath(f.geometry),
      }));
  }, []);

  const activeList = Object.entries(ACTIVE_COUNTRIES);

  return (
    <div className="w-full">
      {/* Top Country Flag Strip */}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 mb-6 px-2">
        {activeList.map(([id, info]) => {
          const isHovered = hoveredId === id;
          return (
            <button
              key={id}
              type="button"
              onMouseEnter={() => setHoveredId(id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium transition-colors cursor-default ${isHovered
                  ? "text-[#000080] font-semibold"
                  : "text-[#0B1221]/85"
                }`}
            >
              <img
                src={`https://flagcdn.com/w40/${info.code}.png`}
                alt={`${info.name} flag`}
                width={20}
                height={14}
                loading="lazy"
                className="h-3.5 w-5 rounded-[2px] object-cover shrink-0 shadow-[0_0_0_1px_rgba(11,18,33,0.1)]"
              />
              <span>{info.name}</span>
            </button>
          );
        })}
      </div>

      {/* Real Country-Level World SVG — directly on white section background */}
      <div className="relative w-full">
        <svg
          viewBox="0 0 1000 460"
          className="w-full h-auto block"
          role="img"
          aria-label="THERMOX global presence world map"
        >
          {countries.map((c, idx) => {
            const isActive = Boolean(ACTIVE_COUNTRIES[c.id]);
            const isHovered = hoveredId === c.id;
            return (
              <path
                key={`${c.id}-${idx}`}
                d={c.d}
                onMouseEnter={() => isActive && setHoveredId(c.id)}
                onMouseLeave={() => setHoveredId(null)}
                fill={
                  isActive
                    ? isHovered
                      ? "#000080"
                      : "#189947"
                    : "#909090ff"
                }
                stroke="#FFFFFF"
                strokeWidth="0.65"
                className={
                  isActive
                    ? "transition-colors duration-200 cursor-pointer"
                    : undefined
                }
              />
            );
          })}
        </svg>

        <div className="mt-3 pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4D5B6E]">
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="h-2.5 w-2.5 rounded-full bg-[#189947]" />
            Active Supply &amp; Partner Markets
          </span>
          <span className="font-semibold text-[#000080] inline-flex items-center gap-1.5">
            {hoveredId && ACTIVE_COUNTRIES[hoveredId] ? (
              <>
                <img
                  src={`https://flagcdn.com/w40/${ACTIVE_COUNTRIES[hoveredId].code}.png`}
                  alt={`${ACTIVE_COUNTRIES[hoveredId].name} flag`}
                  width={16}
                  height={12}
                  className="h-3 w-4 rounded-[2px] object-cover"
                />
                <span>{ACTIVE_COUNTRIES[hoveredId].name} — Active Market</span>
              </>
            ) : (
              "ISO 9001 · ASTM Compliant Exports"
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
