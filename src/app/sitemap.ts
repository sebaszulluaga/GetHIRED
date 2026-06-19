const baseUrl = "https://careerpathshub.com";

export default function sitemap() {
  const routes = ["/", "/paths", "/resources", "/employment-guide", "/about"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8
  }));
}
