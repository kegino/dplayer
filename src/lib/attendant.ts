import { useEffect, useState } from "react";

export interface Attendant {
  slug: "gabriel" | "keyla" | "guilherme";
  name: string;
  phone: string;
  displayPhone: string;
  hasCheckout: boolean;
}

export const ATTENDANTS: readonly Attendant[] = [
  {
    slug: "gabriel",
    name: "Gabriel",
    phone: "5562982658713",
    displayPhone: "+55 62 98265-8713",
    hasCheckout: true,
  },
  {
    slug: "keyla",
    name: "Keila",
    phone: "5511933821957",
    displayPhone: "+55 11 93382-1957",
    hasCheckout: true,
  },
  {
    slug: "guilherme",
    name: "Guilherme",
    phone: "5562993454922",
    displayPhone: "+55 62 99345-4922",
    hasCheckout: false,
  },
] as const;

export const DEFAULT_ATTENDANT: Attendant = ATTENDANTS[0];
export const SITE_CHECKOUT_SLUG = "dplayer";
export const CHECKOUT_BASE_URL = "https://cliente.connectword.online/assinar";
export const CHECKOUT_DEFAULT_CODE = "PROMO35-M4Z8Q3";

const STORAGE_KEY = "iptv_attendant_slug";
const COOKIE_KEY = "iptv_attendant";
const ATTENDANT_SLUGS = new Set<string>(["gabriel", "keyla", "guilherme", "kegino", "keila"]);

let cachedClientAttendant: Attendant | null = null;

function findBySlug(slug: string | null | undefined): Attendant | null {
  if (!slug) return null;
  let normalized = slug.trim().toLowerCase();
  if (normalized === "kegino") normalized = "gabriel";
  if (normalized === "keila") normalized = "keyla";
  return ATTENDANTS.find((a) => a.slug === normalized) ?? null;
}

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = document.cookie.match(new RegExp("(?:^|; )" + escaped + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : null;
}

function persistAttendant(attendant: Attendant): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, attendant.slug);
  } catch {
    // storage indisponivel (navegacao privada)
  }
  try {
    document.cookie = `${COOKIE_KEY}=${encodeURIComponent(attendant.slug)}; max-age=2592000; path=/; SameSite=Lax`;
  } catch {
    // cookie indisponivel
  }
}

function drawUniformIndex(length: number): number {
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] % length;
  }
  return Math.floor(Math.random() * length);
}

/**
 * Resolve o atendente fixo do visitante no navegador:
 * 1) Override de teste via ?atendente=gabriel|keyla|guilherme
 * 2) Persistencia previa em localStorage ou cookie (30 dias)
 * 3) Sorteio uniforme entre os 3 atendentes na primeira visita
 */
export function resolveClientAttendant(): Attendant {
  if (typeof window === "undefined") return DEFAULT_ATTENDANT;

  try {
    const params = new URLSearchParams(window.location.search);
    const override = findBySlug(params.get("atendente") || params.get("att"));
    if (override) {
      cachedClientAttendant = override;
      persistAttendant(override);
      return override;
    }
  } catch {
    // URLSearchParams indisponivel
  }

  if (cachedClientAttendant) return cachedClientAttendant;

  let stored: Attendant | null = null;
  try {
    stored = findBySlug(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    // ignore
  }
  if (!stored) {
    stored = findBySlug(readCookie(COOKIE_KEY));
  }

  const chosen = stored ?? ATTENDANTS[drawUniformIndex(ATTENDANTS.length)];
  cachedClientAttendant = chosen;
  persistAttendant(chosen);
  return chosen;
}

/**
 * Hook SSR-safe: no servidor usa o atendente padrao para evitar mismatch
 * de hidratacao; no cliente aplica o atendente sorteado/persistido.
 */
export function useAttendant(): Attendant {
  const [attendant, setAttendant] = useState<Attendant>(DEFAULT_ATTENDANT);

  useEffect(() => {
    setAttendant(resolveClientAttendant());
  }, []);

  return attendant;
}

export function buildAttendantCheckoutUrl(
  attendant: Attendant,
  siteSlug: string = SITE_CHECKOUT_SLUG,
  codigo: string = CHECKOUT_DEFAULT_CODE,
  fallbackLabel?: string,
): string {
  if (!attendant.hasCheckout) {
    const label = fallbackLabel || siteSlug;
    return `https://api.whatsapp.com/send?phone=${attendant.phone}&text=${encodeURIComponent(`Olá, gostaria de assinar o ${label}`)}`;
  }
  const params = new URLSearchParams();
  if (codigo) params.set("codigo", codigo);
  params.set("ref", attendant.slug);
  if (siteSlug) params.set("site", siteSlug);
  return `${CHECKOUT_BASE_URL}?${params.toString()}`;
}

/**
 * Reescreve qualquer URL de WhatsApp ou /assinar para apontar para o
 * atendente sorteado. Quando o atendente nao possui checkout proprio
 * (ex: Guilherme), links de /assinar vao direto para o WhatsApp dele.
 */
export function rewriteAttendantUrl(
  rawHref: string,
  attendant: Attendant,
  fallbackSiteSlug: string = SITE_CHECKOUT_SLUG,
  fallbackLabel?: string,
): string {
  if (!rawHref) return rawHref;
  try {
    const parsed = new URL(rawHref);
    const host = parsed.hostname.toLowerCase();

    if (host.includes("whatsapp.com")) {
      parsed.searchParams.set("phone", attendant.phone);
      return parsed.toString();
    }

    if (host === "wa.me") {
      parsed.pathname = `/${attendant.phone}`;
      return parsed.toString();
    }

    if (host.includes("connectword.online") && parsed.pathname.startsWith("/assinar")) {
      const existingRef = parsed.searchParams.get("ref") || "";
      const existingSite = parsed.searchParams.get("site") || "";
      const siteToKeep =
        existingSite ||
        (existingRef && !ATTENDANT_SLUGS.has(existingRef.toLowerCase()) ? existingRef : fallbackSiteSlug);

      if (!attendant.hasCheckout) {
        const label = fallbackLabel || siteToKeep || "plano IPTV";
        return `https://api.whatsapp.com/send?phone=${attendant.phone}&text=${encodeURIComponent(`Olá, gostaria de assinar o ${label}`)}`;
      }

      if (!parsed.searchParams.get("codigo")) {
        parsed.searchParams.set("codigo", CHECKOUT_DEFAULT_CODE);
      }
      parsed.searchParams.set("ref", attendant.slug);
      if (siteToKeep) {
        parsed.searchParams.set("site", siteToKeep);
      }
      return parsed.toString();
    }
  } catch {
    // URL relativa ou invalida — nao altera
  }
  return rawHref;
}
