// src/config/spin.config.ts
export const SPIN_STORAGE_KEY = "tanbin_spin_used_v1";

/** Returns true if this device already spun (localStorage + sessionStorage). */
export function hasAlreadySpun(): boolean {
  try {
    return (
      localStorage.getItem(SPIN_STORAGE_KEY) === "1" ||
      sessionStorage.getItem(SPIN_STORAGE_KEY) === "1"
    );
  } catch {
    return false;
  }
}

/** Marks the spin as used. */
export function markSpinUsed(): void {
  try {
    localStorage.setItem(SPIN_STORAGE_KEY, "1");
    sessionStorage.setItem(SPIN_STORAGE_KEY, "1");
  } catch {
    /* ignore */
  }
}