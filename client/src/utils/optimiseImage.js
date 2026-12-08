function optimiseImage(url, width = 600) {
  if (!url) return "";

  const separator = url.includes("?") ? "&" : "?";

  return `${url}${separator}auto=format&fit=crop&w=${width}&q=75`;
}

export default optimiseImage;