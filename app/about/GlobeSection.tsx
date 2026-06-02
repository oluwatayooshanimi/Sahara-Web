"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const Globe = dynamic(() => import("react-globe.gl").then((m) => m.default), {
  ssr: false,
  loading: () => (
    <div
      className="mx-auto animate-pulse rounded-full bg-[#181818]/10"
      style={{ width: 520, height: 520 }}
    />
  ),
});

// Country names as they appear in Natural Earth GeoJSON ADMIN field
const HIGHLIGHTED = new Set([
  "Ivory Coast",
  "Cameroon",
  "Ghana",
  "Guinea",
  "Kenya",
  "Malawi",
  "Nigeria",
  "Rwanda",
  "Senegal",
  "Singapore",
  "South Sudan",
  "Switzerland",
  "Tanzania",
  "Uganda",
  "United Arab Emirates",
  "Zambia",
]);

const LOCATIONS = [
  { lat: 5.316,   lng: -4.032,   name: "Côte d'Ivoire" },
  { lat: 3.848,   lng: 11.502,   name: "Cameroon"      },
  { lat: 5.560,   lng: -0.205,   name: "Ghana"         },
  { lat: 11.804,  lng: -15.180,  name: "Guinea"        },
  { lat: -1.286,  lng: 36.817,   name: "Kenya"         },
  { lat: -13.9,   lng: 33.7,     name: "Malawi"        },
  { lat: 6.455,   lng: 3.384,    name: "Nigeria"       },
  { lat: -1.946,  lng: 30.06,    name: "Rwanda"        },
  { lat: 14.7,    lng: -17.4,    name: "Senegal"       },
  { lat: 1.352,   lng: 103.819,  name: "Singapore"     },
  { lat: 4.859,   lng: 31.571,   name: "South Sudan"   },
  { lat: 46.204,  lng: 6.143,    name: "Switzerland"   },
  { lat: -6.369,  lng: 34.89,    name: "Tanzania"      },
  { lat: 0.347,   lng: 32.58,    name: "Uganda"        },
  { lat: 25.204,  lng: 55.270,   name: "UAE"           },
  { lat: -15.417, lng: 28.283,   name: "Zambia"        },
];

type GeoFeature = {
  properties: { ADMIN?: string; NAME?: string };
  geometry: unknown;
  type: string;
};

export function GlobeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(520);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const globeRef = useRef<any>(null);
  const [countries, setCountries] = useState<GeoFeature[]>([]);
  const [hovered, setHovered] = useState<string | null>(null);

  // Responsive width
  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        setWidth(Math.min(containerRef.current.offsetWidth, 520));
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Fetch Natural Earth GeoJSON (110m resolution)
  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson"
    )
      .then((r) => r.json())
      .then((data: { features: GeoFeature[] }) => setCountries(data.features))
      .catch(() => {});
  }, []);

  // Auto-rotate
  useEffect(() => {
    if (!globeRef.current) return;
    const controls = globeRef.current.controls();
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;
    controls.enableZoom = false;
  });

  const isHighlighted = (f: GeoFeature) => {
    const name = f.properties?.ADMIN ?? f.properties?.NAME ?? "";
    return HIGHLIGHTED.has(name);
  };

  return (
    <div ref={containerRef} className="flex justify-center">
      <Globe
        ref={globeRef}
        width={width}
        height={width}
        /* Light day-Earth texture */
        globeImageUrl="https://unpkg.com/three-globe/example/img/earth-day.jpg"
        backgroundColor="rgba(0,0,0,0)"
        backgroundImageUrl=""
        /* Subtle orange atmosphere */
        atmosphereColor="#F5821F"
        atmosphereAltitude={0.12}
        /* Country polygon highlights */
        polygonsData={countries}
        polygonAltitude={(f) => (isHighlighted(f as GeoFeature) ? 0.008 : 0.001)}
        polygonCapColor={(f) =>
          isHighlighted(f as GeoFeature)
            ? "rgba(238, 47, 36, 0.40)"
            : "rgba(200, 200, 200, 0.08)"
        }
        polygonSideColor={(f) =>
          isHighlighted(f as GeoFeature)
            ? "rgba(238, 47, 36, 0.20)"
            : "rgba(0,0,0,0)"
        }
        polygonStrokeColor={(f) =>
          isHighlighted(f as GeoFeature) ? "#EE2F24" : "rgba(180,180,180,0.25)"
        }
        polygonLabel={(f: object) => {
          const feat = f as GeoFeature;
          if (!isHighlighted(feat)) return "";
          const name = feat.properties?.ADMIN ?? feat.properties?.NAME ?? "";
          return `<div style="background:rgba(255,255,255,0.95);color:#EE2F24;font-size:11px;font-weight:600;padding:4px 9px;border-radius:6px;border:1px solid rgba(238,47,36,0.35);white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.15)">${name}</div>`;
        }}
        onPolygonHover={(f) => {
          const feat = f as GeoFeature | null;
          setHovered(feat ? (feat.properties?.ADMIN ?? null) : null);
        }}
        /* Location pins */
        pointsData={LOCATIONS}
        pointLat="lat"
        pointLng="lng"
        pointColor={() => "#EE2F24"}
        pointAltitude={0.03}
        pointRadius={0.45}
        pointResolution={8}
        pointLabel={(d: object) => {
          const loc = d as { name: string };
          return `<div style="background:rgba(255,255,255,0.95);color:#EE2F24;font-size:11px;font-weight:600;padding:4px 9px;border-radius:6px;border:1px solid rgba(238,47,36,0.35);white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.15)">${loc.name}</div>`;
        }}
        onPointClick={(point: object) => {
          const loc = point as { lat: number; lng: number };
          globeRef.current?.pointOfView(
            { lat: loc.lat, lng: loc.lng, altitude: 1.4 },
            700
          );
        }}
      />
      {hovered && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg border border-[#EE2F24]/30 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#EE2F24] shadow-md">
          {hovered}
        </div>
      )}
    </div>
  );
}
