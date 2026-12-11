function externalUrl(value: string | undefined, ...hosts: string[]) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return undefined;
    if (hosts.length && !hosts.includes(url.hostname)) return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

export const links = {
  doctolib: externalUrl(import.meta.env.PUBLIC_DOCTOLIB_URL, 'www.doctolib.de', 'doctolib.de'),
  portal: externalUrl(import.meta.env.PUBLIC_PRACTICE_PORTAL_URL),
  whatsapp: externalUrl(import.meta.env.PUBLIC_WHATSAPP_URL, 'wa.me', 'api.whatsapp.com'),
  group: externalUrl(import.meta.env.PUBLIC_WHATSAPP_GROUP_URL, 'chat.whatsapp.com', 'whatsapp.com', 'www.whatsapp.com'),
  instagram: externalUrl(import.meta.env.PUBLIC_INSTAGRAM_URL, 'instagram.com', 'www.instagram.com'),
};
export const telephone = 'tel:+4938434029794';
