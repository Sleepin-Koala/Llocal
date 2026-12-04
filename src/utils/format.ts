export function formatDuration(totalSeconds?: number | null): string {
  if (
    totalSeconds == null ||
    !Number.isFinite(totalSeconds) ||
    totalSeconds < 0
  ) {
    return '--:--';
  }

  // On arrondit à la seconde la plus proche : duration_secs peut venir
  // d'un calcul flottant côté Rust.
  const total = Math.round(totalSeconds);

  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  const pad = (value: number) => String(value).padStart(2, '0');

  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }

  return `${minutes}:${pad(seconds)}`;
}

/**
 * Convertit un chemin de fichier local (artwork) utilisable comme `src`
 * d'une balise <img>.
 *
 * - Renvoie null si le chemin est vide (artwork_path est Option<String> en Rust).
 * - Normalise les séparateurs Windows.
 *
 * ⚠️ Dans Tauri, les chemins absolus ne sont pas lisibles directement par la
 * webview : passez le chemin à `convertFileSrc()` de `@tauri-apps/api/core`
 * AVANT de le donner au composant, ou appelez-le ici si l'application est
 * toujours empaquetée avec Tauri :
 *

 */

