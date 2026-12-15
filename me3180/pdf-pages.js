// One immutable TeX PDF per lesson. Keep the current page and its neighbors ready.
const lecturePages = (() => {
  let engine, current;
  const base = new URL("pdfjs-4.10.38/", document.currentScript.src);
  async function library() {
    if (!Promise.withResolvers) {
      Promise.withResolvers = function() {
        let resolve, reject;
        const promise = new this((yes, no) => {resolve=yes; reject=no;});
        return {promise, resolve, reject};
      };
    }
    const pdfjs = await import(new URL("pdf.min.js", base).href);
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdf.worker.min.js", base).href;
    return pdfjs;
  }
  function release() {
    const old = current;
    current = null;
    if (!old) return;
    old.pages.clear();
    old.task?.destroy().catch(()=>{});
  }
  function open(url) {
    release();
    const entry = current = {url, pages:new Map()};
    entry.document = (engine ||= library()).then(pdfjs => {
      if (current !== entry) throw Error("Lecture changed");
      entry.task = pdfjs.getDocument({url, isEvalSupported:false, useSystemFonts:false});
      return entry.task.promise;
    }).catch(error => {
      if (current === entry) release();
      throw error;
    });
    return entry;
  }
  async function draw(entry,n) {
    const pdf = await entry.document;
    const page = await pdf.getPage(n);
    if (entry!==current || !entry.pages.has(n)) throw Error("Page changed");
    const size = page.getViewport({scale:1});
    const viewport = page.getViewport({scale:1920/size.width});
    const canvas = document.createElement("canvas");
    canvas.width = 1920;
    canvas.height = 1080;
    try {
      await page.render({canvasContext:canvas.getContext("2d",{alpha:false}),viewport}).promise;
      return canvas;
    } finally {
      page.cleanup();
    }
  }
  function page(url,n) {
    const entry = current?.url===url ? current : open(url);
    if (entry.pages.has(n)) return entry.pages.get(n);
    const work = draw(entry,n).catch(error=>{
      if (entry.pages.get(n)===work) entry.pages.delete(n);
      throw error;
    });
    entry.pages.set(n,work);
    while(entry.pages.size>4) entry.pages.delete(entry.pages.keys().next().value);
    return work;
  }
  return {page, release};
})();
