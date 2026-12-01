const STATIC_PLUGIN_ASSETS = new Map([
    ["/", "index.html"],
    ["/index.html", "index.html"],
    ["/manifest.json", "manifest.json"],
    ["/manifest.workspace.json", "manifest.workspace.json"],
    ["/plugin.js", "plugin.js"],
    ["/index.js", "index.js"],
    ["/icon.jpg", "icon.jpg"],
]);

export function getPluginAssetPath(pathname) {
    const mapped = STATIC_PLUGIN_ASSETS.get(pathname);
    if (mapped) return mapped;

    if (/^\/plugin-\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?\.js$/.test(pathname)) {
        return "plugin.js";
    }

    if (pathname.startsWith("/assets/")) {
        const name = pathname.slice("/assets/".length);
        if (name && !name.includes("/") && /^[A-Za-z0-9._-]+$/.test(name)) {
            return `assets/${name}`;
        }
    }

    return null;
}
