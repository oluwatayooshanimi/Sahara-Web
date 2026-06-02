"use client";

import { useEffect, useRef, useState } from "react";

interface Office { name: string; address: string }
interface Props {
  offices: Office[];
  countries: string[];
  contactMapOffices: string[][];
}

const CITY_COORDS: Record<string, [number, number, number]> = {
  //                             lat       lng   zoom
  Nigeria:          [  6.455,   3.384,   10],
  "Côte d'Ivoire":  [  5.316,  -4.032,   10],
  Ghana:            [  5.560,  -0.205,   10],
  UAE:              [ 25.204,  55.270,   10],
};

const DEFAULT_VIEW: [number, number, number] = [10, 20, 3];

function GlowDot({ active }: { active: boolean }) {
  return (
    <span
      className="inline-block rounded-full"
      style={{
        width:  active ? 8 : 6,
        height: active ? 8 : 6,
        background: active ? "#EE2F24" : "#FDB615",
        boxShadow: active ? "0 0 6px #EE2F24" : "none",
        flexShrink: 0,
      }}
    />
  );
}

export function ContactMap({ offices: _offices, countries, contactMapOffices }: Props) {
  const mapRef     = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const leafletRef = useRef<any>(null);
  const [active, setActive] = useState(countries[countries.length - 1]);

  // Init map once
  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return;
    if (leafletRef.current) return;

    import("leaflet").then((L) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapRef.current!, {
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
      }).setView([DEFAULT_VIEW[0], DEFAULT_VIEW[1]], DEFAULT_VIEW[2]);

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        { maxZoom: 19 }
      ).addTo(map);

      L.control.zoom({ position: "topright" }).addTo(map);

      // Markers for all known locations
      Object.entries(CITY_COORDS).forEach(([country, [lat, lng]]) => {
        const isActive = country === active;
        const icon = L.divIcon({
          html: `<div style="
            width:${isActive ? 18 : 13}px;height:${isActive ? 18 : 13}px;
            border-radius:50%;
            background:${isActive ? "#EE2F24" : "#F5821F"};
            border:2px solid rgba(255,255,255,0.65);
            box-shadow:0 0 ${isActive ? 14 : 7}px ${isActive ? "#EE2F24" : "#F5821F"};
          "></div>`,
          className: "",
          iconSize:   [isActive ? 18 : 13, isActive ? 18 : 13],
          iconAnchor: [isActive ? 9 : 6.5, isActive ? 9 : 6.5],
        });
        L.marker([lat, lng], { icon })
          .addTo(map)
          .bindTooltip(country, {
            permanent: false,
            className: "leaflet-dark-tooltip",
            offset: [8, 0],
          });
      });

      leafletRef.current = map;
    });

    return () => {
      if (leafletRef.current) {
        leafletRef.current.remove();
        leafletRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fly to location when active country changes
  useEffect(() => {
    if (!leafletRef.current) return;
    const coords = CITY_COORDS[active];
    if (coords) {
      leafletRef.current.flyTo([coords[0], coords[1]], coords[2], {
        duration: 1.4,
        easeLinearity: 0.25,
      });
    }
  }, [active]);

  return (
    <>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <style>{`
        .leaflet-dark-tooltip {
          background: rgba(18,18,18,0.92);
          border: 1px solid rgba(238,47,36,0.45);
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          border-radius: 6px;
          padding: 4px 9px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.5);
        }
        .leaflet-dark-tooltip::before { display: none; }
      `}</style>

      {/* Map canvas */}
      <div ref={mapRef} className="absolute inset-0 h-full w-full" />

      {/* Country chips — clickable */}
      <div className="absolute inset-x-0 top-0 z-[1000] flex flex-wrap gap-2 p-4">
        {countries.map((country) => (
          <button
            key={country}
            type="button"
            onClick={() => setActive(country)}
            className={`glass-edge flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-xs backdrop-blur-sm transition-all duration-200 ${
              active === country
                ? "border-white/30 bg-white/90 font-semibold text-[#222] shadow-lg"
                : "border-[#ffcea5]/30 bg-[#181818]/75 text-white hover:bg-[#181818]/90"
            }`}
          >
            <GlowDot active={active === country} />
            {country}
          </button>
        ))}
      </div>

      {/* Office info panel */}
      <div className="glass-edge absolute bottom-0 left-0 top-[4.75rem] z-[1000] w-[17rem] bg-[#0d0d0d]/80 p-5 text-white backdrop-blur-md sm:w-[22rem] lg:p-6">
        <div className="flex h-full flex-col justify-end gap-5">
          {contactMapOffices.map(([name, address]) => (
            <div key={name}>
              <h3 className="text-sm font-semibold text-[#F5821F]">{name}</h3>
              <p className="mt-0.5 text-xs leading-5 text-white/65">{address}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
