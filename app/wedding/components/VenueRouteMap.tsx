"use client";

import { useEffect, useRef, useState } from "react";
import type * as LeafletNS from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  Route,
} from "lucide-react";
import { WEDDING_DATA } from "../data";

interface RouteStep {
  instruction: string;
  distanceMeters: number;
}

interface RouteSummary {
  distanceKm: number;
  durationMin: number | null;
  isDirectFallback: boolean;
  steps: RouteStep[];
}

function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatStepInstruction(
  type: string | undefined,
  modifier: string | undefined,
  roadName: string | undefined
): string {
  const road = roadName && roadName.trim().length > 0 ? ` ke ${roadName}` : "";
  if (type === "depart") return `Mulai perjalanan${road}`;
  if (type === "arrive") return `Tiba di ${WEDDING_DATA.venue.name}`;
  if (type === "roundabout" || type === "rotary") {
    return `Masuk bundaran lalu keluar${road}`;
  }

  switch (modifier) {
    case "left":
      return `Belok kiri${road}`;
    case "slight left":
      return `Ambil jalur kiri${road}`;
    case "sharp left":
      return `Belok tajam ke kiri${road}`;
    case "right":
      return `Belok kanan${road}`;
    case "slight right":
      return `Ambil jalur kanan${road}`;
    case "sharp right":
      return `Belok tajam ke kanan${road}`;
    case "uturn":
      return `Putar balik${road}`;
    default:
      return `Lurus terus${road}`;
  }
}

export default function VenueRouteMap() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<LeafletNS.Map | null>(null);
  const routeLayerRef = useRef<LeafletNS.LayerGroup | null>(null);
  const leafletRef = useRef<typeof LeafletNS | null>(null);

  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [showSteps, setShowSteps] = useState(false);

  const venueLat = WEDDING_DATA.venue.lat;
  const venueLng = WEDDING_DATA.venue.lng;

  useEffect(() => {
    let active = true;

    async function initMap() {
      if (!mapContainerRef.current || mapInstanceRef.current) return;
      const L = await import("leaflet");
      if (!active || !mapContainerRef.current) return;

      leafletRef.current = L;

      const map = L.map(mapContainerRef.current, {
        center: [venueLat, venueLng],
        zoom: 15,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap",
        maxZoom: 19,
      }).addTo(map);

      const venueIcon = L.divIcon({
        className: "wedding-map-pin",
        html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
          <div style="background:#E94E89;color:#fff;border:2px solid #18181b;box-shadow:2px 2px 0 #18181b;padding:2px 8px;font-weight:700;font-size:11px;white-space:nowrap;">Gedung Ardya Loka</div>
          <div style="width:14px;height:14px;border-radius:9999px;background:#E94E89;border:2.5px solid #18181b;margin-top:2px;"></div>
        </div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      L.marker([venueLat, venueLng], { icon: venueIcon })
        .addTo(map)
        .bindPopup(
          `<strong>${WEDDING_DATA.venue.name}</strong><br/><span style="font-size:11px;">Halim Perdanakusuma, Jakarta Timur</span>`
        );

      const routeLayer = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
      routeLayerRef.current = routeLayer;

      setTimeout(() => {
        map.invalidateSize();
      }, 250);
    }

    initMap();

    return () => {
      active = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        routeLayerRef.current = null;
      }
    };
  }, [venueLat, venueLng]);

  const drawUserRoute = async (lat: number, lng: number) => {
    const L = leafletRef.current;
    const map = mapInstanceRef.current;
    const layer = routeLayerRef.current;
    if (!L || !map || !layer) return;

    layer.clearLayers();

    const userIcon = L.divIcon({
      className: "wedding-user-pin",
      html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
        <div style="background:#2563EB;color:#fff;border:2px solid #18181b;box-shadow:2px 2px 0 #18181b;padding:2px 8px;font-weight:700;font-size:11px;white-space:nowrap;">Lokasimu</div>
        <div style="width:14px;height:14px;border-radius:9999px;background:#3B82F6;border:2.5px solid #fff;box-shadow:0 0 0 2px #18181b;margin-top:2px;"></div>
      </div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    L.marker([lat, lng], { icon: userIcon }).addTo(layer);

    try {
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${lng},${lat};${venueLng},${venueLat}?overview=full&geometries=geojson&steps=true`;
      const res = await fetch(osrmUrl);
      if (!res.ok) throw new Error("OSRM failed");
      const data = await res.json();
      const route = data?.routes?.[0];
      if (!route?.geometry?.coordinates) throw new Error("No route geometry");

      const latLngs: [number, number][] = route.geometry.coordinates.map(
        ([lon, la]: [number, number]) => [la, lon]
      );

      // Manga ink outline + sakura pink route line
      L.polyline(latLngs, {
        color: "#18181b",
        weight: 8,
        opacity: 0.9,
      }).addTo(layer);
      const routeLine = L.polyline(latLngs, {
        color: "#E94E89",
        weight: 4.5,
        opacity: 1,
      }).addTo(layer);

      map.fitBounds(routeLine.getBounds(), { padding: [45, 45] });

      const rawSteps = route.legs?.[0]?.steps ?? [];
      const steps: RouteStep[] = rawSteps
        .map(
          (s: {
            distance?: number;
            name?: string;
            maneuver?: { type?: string; modifier?: string };
          }) => ({
            instruction: formatStepInstruction(
              s.maneuver?.type,
              s.maneuver?.modifier,
              s.name
            ),
            distanceMeters: Math.round(s.distance ?? 0),
          })
        )
        .filter((_: RouteStep, i: number) => i < 20);

      setRouteSummary({
        distanceKm: Number((route.distance / 1000).toFixed(1)),
        durationMin: Math.max(1, Math.round(route.duration / 60)),
        isDirectFallback: false,
        steps,
      });
    } catch {
      const fallbackLine = L.polyline(
        [
          [lat, lng],
          [venueLat, venueLng],
        ],
        {
          color: "#E94E89",
          weight: 4,
          dashArray: "8 8",
        }
      ).addTo(layer);

      map.fitBounds(fallbackLine.getBounds(), { padding: [45, 45] });
      const straightKm = haversineKm(lat, lng, venueLat, venueLng);
      setRouteSummary({
        distanceKm: Number(straightKm.toFixed(1)),
        durationMin: null,
        isDirectFallback: true,
        steps: [],
      });
    }
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setGeoError("Browser kamu tidak mendukung deteksi lokasi GPS.");
      return;
    }

    setLocating(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setUserCoords({ lat, lng });
        await drawUserRoute(lat, lng);
        setLocating(false);
      },
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGeoError(
            "Izin lokasi ditolak. Aktifkan izin lokasi browser untuk melihat rute dari posisimu."
          );
        } else {
          setGeoError(
            "Gagal mendeteksi lokasi saat ini. Kamu tetap bisa buka rute via Google Maps."
          );
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleRecenterVenue = () => {
    mapInstanceRef.current?.setView([venueLat, venueLng], 15, {
      animate: true,
    });
  };

  const directionsUrl = userCoords
    ? `https://www.google.com/maps/dir/?api=1&origin=${userCoords.lat},${userCoords.lng}&destination=${venueLat},${venueLng}&travelmode=driving`
    : WEDDING_DATA.venue.mapsUrl;

  return (
    <div
      className="space-y-3"
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      {/* Map Frame */}
      <div className="manga-panel overflow-hidden bg-zinc-100 relative">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-white border-b-2 border-zinc-900">
          <span className="manga-chapter-tag text-[11px]">
            <span>PETA RUTE INTERAKTIF</span>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleRecenterVenue}
              className="border-2 border-zinc-900 bg-white hover:bg-[#FFF1F6] px-2.5 py-1 text-[11px] font-bold uppercase inline-flex items-center gap-1 cursor-pointer"
              title="Fokus ke Gedung Ardya Loka"
            >
              <MapPin className="w-3 h-3 text-[#E94E89]" />
              Venue
            </button>
            <button
              type="button"
              onClick={handleLocateMe}
              disabled={locating}
              className="border-2 border-zinc-900 bg-[#E94E89] hover:bg-[#BE185D] disabled:opacity-70 text-white px-2.5 py-1 text-[11px] font-bold uppercase inline-flex items-center gap-1 cursor-pointer"
            >
              {locating ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Compass className="w-3 h-3" />
              )}
              {locating ? "Mencari..." : "Cek Rute dari Lokasiku"}
            </button>
          </div>
        </div>

        <div ref={mapContainerRef} className="w-full h-[270px] sm:h-[310px] z-0" />
      </div>

      {/* Geolocation Error */}
      {geoError && (
        <div className="border-2 border-zinc-900 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
          {geoError}
        </div>
      )}

      {/* Google-Maps-Style Route Summary Card */}
      {routeSummary && (
        <div className="manga-panel p-3.5 bg-[#FFF1F6] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Route className="w-4 h-4 text-[#E94E89]" />
              <div className="text-xs sm:text-sm font-bold text-zinc-900">
                {routeSummary.durationMin !== null ? (
                  <>
                    Estimasi{" "}
                    <span className="text-[#BE185D]">
                      ± {routeSummary.durationMin} menit
                    </span>{" "}
                    ({routeSummary.distanceKm} km)
                  </>
                ) : (
                  <>
                    Jarak garis lurus:{" "}
                    <span className="text-[#BE185D]">
                      ± {routeSummary.distanceKm} km
                    </span>
                  </>
                )}
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-2 border-zinc-900 bg-white hover:bg-zinc-900 hover:text-white px-2.5 py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <Navigation className="w-3 h-3" />
              Navigasi GMap
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {routeSummary.steps.length > 0 && (
            <div>
              <button
                type="button"
                onClick={() => setShowSteps((prev) => !prev)}
                className="text-xs font-bold text-[#BE185D] inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                {showSteps ? (
                  <>
                    Sembunyikan arah ({routeSummary.steps.length} langkah)
                    <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    Lihat panduan arah ({routeSummary.steps.length} langkah)
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              {showSteps && (
                <ol className="mt-2 max-h-40 overflow-y-auto space-y-1.5 border-t border-pink-200 pt-2 pr-1 text-xs text-zinc-800">
                  {routeSummary.steps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start justify-between gap-2 bg-white/80 px-2.5 py-1.5 border border-zinc-200"
                    >
                      <span>
                        <strong className="text-[#E94E89] mr-1">
                          {idx + 1}.
                        </strong>
                        {step.instruction}
                      </span>
                      {step.distanceMeters > 0 && (
                        <span className="text-[10px] font-semibold text-zinc-500 shrink-0">
                          {step.distanceMeters >= 1000
                            ? `${(step.distanceMeters / 1000).toFixed(1)} km`
                            : `${step.distanceMeters} m`}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
