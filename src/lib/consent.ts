import { useSyncExternalStore } from "react";

// Seul le choix lui-même est enregistré (localStorage), jamais de traceur avant accord.
export type Consent = { external: boolean; date: string };

const KEY = "vo-consent-v1";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 180; // on redemande au bout de 6 mois
const listeners = new Set<() => void>();
let panelOpen = false;

function read(): Consent | null {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "null") as Consent | null;
    if (!value || Date.now() - new Date(value.date).getTime() > MAX_AGE_MS) return null;
    return value;
  } catch {
    return null;
  }
}

let current = typeof window === "undefined" ? null : read();
const emit = () => listeners.forEach((listener) => listener());

export function saveConsent(external: boolean) {
  current = { external, date: new Date().toISOString() };
  try { localStorage.setItem(KEY, JSON.stringify(current)); } catch { /* navigation privée : le choix vaut pour la session */ }
  panelOpen = false;
  emit();
}

export function openConsentPanel() {
  panelOpen = true;
  emit();
}

export function closeConsentPanel() {
  panelOpen = false;
  emit();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useConsent = () => useSyncExternalStore(subscribe, () => current, () => null);
export const useConsentPanel = () => useSyncExternalStore(subscribe, () => panelOpen, () => false);
