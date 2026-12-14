import { useEffect } from "react";
import {
  resolveClientAttendant,
  rewriteAttendantUrl,
  SITE_CHECKOUT_SLUG,
} from "@/lib/attendant";

interface Props {
  siteSlug?: string;
}

/**
 * Sincroniza automaticamente todos os links de WhatsApp e Checkout (/assinar)
 * da pagina com o atendente sorteado para o visitante (sticky via localStorage + cookie).
 * Para atendentes sem checkout automatico (Guilherme), links de /assinar vao direto para o WhatsApp.
 */
export function AttendantSync({ siteSlug = SITE_CHECKOUT_SLUG }: Props) {
  useEffect(() => {
    const attendant = resolveClientAttendant();
    const brandHint =
      document.title?.split("—")[0]?.trim() ||
      document.title?.split("|")[0]?.trim() ||
      siteSlug;

    const syncAnchor = (anchor: HTMLAnchorElement) => {
      const href = anchor.getAttribute("href");
      if (!href) return;
      if (
        !href.includes("whatsapp.com") &&
        !href.includes("wa.me") &&
        !href.includes("connectword.online/assinar")
      ) {
        return;
      }
      const next = rewriteAttendantUrl(href, attendant, siteSlug, brandHint);
      if (next !== href) {
        anchor.setAttribute("href", next);
      }
    };

    const syncAll = () => {
      document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(syncAnchor);
    };

    syncAll();

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes" && m.target instanceof HTMLAnchorElement) {
          syncAnchor(m.target);
        } else if (m.type === "childList") {
          m.addedNodes.forEach((node) => {
            if (node instanceof HTMLAnchorElement) {
              syncAnchor(node);
            } else if (node instanceof HTMLElement) {
              node.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(syncAnchor);
            }
          });
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["href"],
    });

    const onClickCapture = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (anchor) syncAnchor(anchor);
    };

    document.addEventListener("click", onClickCapture, true);

    return () => {
      observer.disconnect();
      document.removeEventListener("click", onClickCapture, true);
    };
  }, [siteSlug]);

  return null;
}
