// Package the same site files as one HTML document for offline study.
async function makeOfflineFile() {
 const page = new DOMParser().parseFromString(OFFLINE_HTML, "text/html");
 for (const node of page.querySelectorAll("[data-offline-omit]")) node.remove();

 async function getFile(path, relativeTo = document.baseURI) {
  const url = new URL(path, relativeTo);
  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not load " + url.pathname);
  return response;
 }

 async function dataUri(path, relativeTo) {
  const response = await getFile(path, relativeTo);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
   const reader = new FileReader();
   reader.onload = () => resolve(reader.result);
   reader.onerror = () => reject(reader.error);
   reader.readAsDataURL(blob);
  });
 }

 await Promise.all([
  ...Array.from(page.querySelectorAll("link[rel=stylesheet]"), async link => {
   const response = await getFile(link.getAttribute("href"));
   const style = page.createElement("style");
   const css = await response.text();
   if (css.includes("../media/dm-sans.woff")) {
    const font = await dataUri("../media/dm-sans.woff", response.url);
    style.textContent = css.replace("../media/dm-sans.woff", font);
   } else {
    style.textContent = css;
   }
   link.replaceWith(style);
  }),
  (async () => {
   const scripts = Array.from(page.querySelectorAll("script[src]"));
   const sources = await Promise.all(scripts.map(async script => {
    const response = await getFile(script.getAttribute("src"));
    return response.text();
   }));
   const inline = page.createElement("script");
   inline.textContent = sources.join("\n").replace(/<\/script/gi, "<\\/script");
   scripts[0].replaceWith(inline);
   for (const script of scripts.slice(1)) script.remove();
  })(),
  (async () => {
   const assets = page.getElementById("asset-data");
   const embedded = await Promise.all(
    Object.entries(ASSETS).map(async ([key, path]) => [key, await dataUri(path)])
   );
   assets.textContent = JSON.stringify(Object.fromEntries(embedded));
  })()
 ]);

 const license = await getFile("./academy/media/DM-Sans-OFL.txt");
 page.head.append(page.createComment((await license.text()).replace(/--/g, "—")));
 return "<!doctype html>\n" + page.documentElement.outerHTML;
}
