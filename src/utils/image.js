export function resourceLogo(resource) {
  return resource?.logo || `https://www.google.com/s2/favicons?domain=${resource?.domain || ''}&sz=128`;
}

export function resourcePreview(resource) {
  if (resource?.preview) return resource.preview;
  const url = resource?.url || (resource?.domain ? `https://${resource.domain}` : '');
  if (!url) return resourceLogo(resource);
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;
}
