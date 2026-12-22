// src/utils/downloadScreenshot.ts

/**
 * Downloads a screenshot of a DOM element as a PNG.
 * Uses SVG foreignObject → canvas → PNG.
 * Note: this requires fonts & images to be inlined/same-origin.
 * For this page, all assets are system/local so it works offline.
 */
export async function downloadScreenshot(el: HTMLElement, filename = "screenshot.png"): Promise<void> {
  try {
    const { width, height } = el.getBoundingClientRect();
    const scale = 2; // retina

    // Clone to avoid mutating the live DOM
    const clone = el.cloneNode(true) as HTMLElement;
    clone.style.transform = "none";
    clone.style.margin = "0";

    // Wrap in a container that matches the same size
    const wrapper = document.createElement("div");
    wrapper.style.width = `${width}px`;
    wrapper.style.height = `${height}px`;
    wrapper.style.background = "#160f22";
    wrapper.style.padding = "20px";
    wrapper.style.boxSizing = "border-box";
    wrapper.appendChild(clone);

    const serialized = new XMLSerializer().serializeToString(wrapper);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width + 40}" height="${height + 40}">
        <foreignObject width="100%" height="100%">
          <div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px;height:${height}px;background:#160f22;">
            ${serialized}
          </div>
        </foreignObject>
      </svg>
    `;

    const dataUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    const img = new Image();
    img.crossOrigin = "anonymous";

    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("image load failed"));
      img.src = dataUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = (width + 40) * scale;
    canvas.height = (height + 40) * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("no 2d context");
    ctx.scale(scale, scale);
    ctx.fillStyle = "#160f22";
    ctx.fillRect(0, 0, width + 40, height + 40);
    ctx.drawImage(img, 0, 0);

    const pngUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch (err) {
    console.error("Screenshot failed:", err);
    alert("Screenshot failed. Please take a manual screenshot of the result.");
  }
}