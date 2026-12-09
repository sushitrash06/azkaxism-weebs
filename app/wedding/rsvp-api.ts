export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://api.azkaxism.web.id"
).replace(/\/+$/, "");

export type AttendanceStatus = "HADIR" | "TIDAK_HADIR" | "RAGU";

export interface WeddingRsvpItem {
  id: string;
  fullName: string;
  attendance: AttendanceStatus;
  guestCount: number;
  message: string | null;
  gifUrl: string | null;
  isVisible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WeddingRsvpMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface WeddingRsvpSummary {
  totalRsvp: number;
  totalHadir: number;
  totalTidakHadir: number;
  totalRagu: number;
  totalTamuHadir: number;
}

export interface WeddingRsvpListResponse {
  data: WeddingRsvpItem[];
  meta: WeddingRsvpMeta;
  summary: WeddingRsvpSummary;
}

export interface CreateWeddingRsvpPayload {
  fullName: string;
  attendance: AttendanceStatus;
  guestCount: number;
  message?: string;
  gifUrl?: string;
}

export interface FetchWeddingRsvpsParams {
  page?: number;
  limit?: number;
  attendance?: AttendanceStatus;
  search?: string;
}

function extractErrorMessage(body: unknown, fallback: string): string {
  if (!body || typeof body !== "object") return fallback;
  const msg = (body as { message?: unknown }).message;
  if (Array.isArray(msg)) {
    const joined = msg.filter((m) => typeof m === "string").join(", ");
    return joined || fallback;
  }
  if (typeof msg === "string" && msg.trim().length > 0) {
    return msg;
  }
  return fallback;
}

export async function fetchWeddingRsvps(
  params: FetchWeddingRsvpsParams = {}
): Promise<WeddingRsvpListResponse> {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.attendance) query.set("attendance", params.attendance);
  if (params.search && params.search.trim().length > 0) {
    query.set("search", params.search.trim());
  }

  const qs = query.toString();
  const url = `${API_BASE_URL}/wedding-rsvps${qs ? `?${qs}` : ""}`;

  const res = await fetch(url, {
    method: "GET",
    cache: "no-store",
  });

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(
      extractErrorMessage(body, `Gagal memuat ucapan (${res.status})`)
    );
  }

  return body as WeddingRsvpListResponse;
}

export async function createWeddingRsvp(
  payload: CreateWeddingRsvpPayload
): Promise<WeddingRsvpItem> {
  const res = await fetch(`${API_BASE_URL}/wedding-rsvps`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(
      extractErrorMessage(body, `Gagal mengirim ucapan (${res.status})`)
    );
  }

  return body as WeddingRsvpItem;
}
