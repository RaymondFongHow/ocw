(() => {
  const badge = document.getElementById("ocw-video-version");
  const versions = window.ocwVideoVersions;
  if (!badge || !versions) return;

  const details = badge.closest("details");
  const course = new URL(".", document.baseURI);

  window.ocwVersionedVideo = path => {
    details.hidden = true;
    if (!path) return path;

    const url = new URL(path, course);
    if (url.origin !== course.origin || !url.pathname.startsWith(course.pathname)) return path;

    const filename = decodeURIComponent(url.pathname.slice(course.pathname.length));
    const version = versions[filename];
    if (!version) return path;

    const fingerprint = version.sha256.slice(0, 12);
    url.searchParams.set("v", fingerprint);
    badge.textContent = "Video v" + version.version + " · " + fingerprint;
    badge.title = "SHA-256 " + version.sha256;
    details.hidden = false;
    return url.href;
  };
})();
