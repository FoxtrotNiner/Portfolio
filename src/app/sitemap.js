export default function sitemap() {
  const siteUrl = process.env.SITE_URL;

  if (!siteUrl) {
    return [];
  }

  return [
    {
      url: new URL('/', siteUrl).toString(),
      lastModified: new Date(),
    },
  ];
}
