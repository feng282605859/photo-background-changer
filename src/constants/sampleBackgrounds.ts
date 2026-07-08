export interface SampleBackground {
  id: string;
  name: string;
  src: string;
}

// 使用 CSS 数据 URI 生成简单的场景背景，避免外部图片依赖
function svgToDataUri(svg: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const studioSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><radialGradient id="g" cx="50%" cy="50%" r="70%"><stop offset="0%" stop-color="#3a3f4b"/><stop offset="100%" stop-color="#1a1d24"/></radialGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>`;

const natureSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87CEEB"/><stop offset="60%" stop-color="#e0f7fa"/><stop offset="100%" stop-color="#4caf50"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>`;

const citySvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="50%" stop-color="#1e293b"/><stop offset="100%" stop-color="#334155"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>`;

const abstractSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff6b6b"/><stop offset="50%" stop-color="#feca57"/><stop offset="100%" stop-color="#48dbfb"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>`;

const warmSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffecd2"/><stop offset="100%" stop-color="#fcb69f"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>`;

const coolSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a1c4fd"/><stop offset="100%" stop-color="#c2e9fb"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>`;

const darkSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><radialGradient id="g" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#2d3748"/><stop offset="100%" stop-color="#0d1117"/></radialGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>`;

const pastelSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fad0c4"/><stop offset="100%" stop-color="#ffd1ff"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>`;

export const sampleBackgrounds: SampleBackground[] = [
  { id: "studio", name: "影棚灰", src: svgToDataUri(studioSvg) },
  { id: "nature", name: "自然光", src: svgToDataUri(natureSvg) },
  { id: "city", name: "都市夜", src: svgToDataUri(citySvg) },
  { id: "abstract", name: "抽象彩", src: svgToDataUri(abstractSvg) },
  { id: "warm", name: "暖色调", src: svgToDataUri(warmSvg) },
  { id: "cool", name: "冷色调", src: svgToDataUri(coolSvg) },
  { id: "dark", name: "深邃黑", src: svgToDataUri(darkSvg) },
  { id: "pastel", name: "马卡龙", src: svgToDataUri(pastelSvg) },
];
