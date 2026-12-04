/** Clave de localStorage y evento compartidos entre <ChristmasTheme /> y <AccessibilityDock />. */
export const SNOW_STORAGE_KEY = 'christmas_snow';
export const SNOW_EVENT = 'christmas-snow-change';

export function readSnowPreference(): boolean {
  try {
    return localStorage.getItem(SNOW_STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

export function saveSnowPreference(on: boolean): void {
  try {
    localStorage.setItem(SNOW_STORAGE_KEY, on ? 'on' : 'off');
  } catch {
    /* localStorage no disponible */
  }

  window.dispatchEvent(new CustomEvent<boolean>(SNOW_EVENT, { detail: on }));
}
