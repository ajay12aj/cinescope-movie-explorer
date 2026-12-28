export const APP_NAME = "CineScope";

export const getMediaTitle = (media) => {
  return media?.title || media?.name || "Untitled";
};

export const getMediaType = (media) => {
  if (media?.media_type) return media.media_type;
  return media?.first_air_date || media?.name ? "tv" : "movie";
};

export const getMediaDate = (media) => {
  return media?.release_date || media?.first_air_date || "";
};

export const getMediaYear = (media) => {
  const date = getMediaDate(media);
  return date ? date.substring(0, 4) : "N/A";
};

export const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const formatRuntime = (minutes) => {
  if (!minutes || Number.isNaN(Number(minutes))) {
    return "Not available";
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) return `${remainingMinutes} min`;

  return `${hours}h ${remainingMinutes}m`;
};

export const formatRating = (rating) => {
  const value = Number(rating);

  return Number.isFinite(value) && value > 0
    ? value.toFixed(1)
    : "N/A";
};