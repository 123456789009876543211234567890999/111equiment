/**
 * 背景粒子：在 <body data-ambient> 的頁面畫上零星的彩色三角形，寬螢幕右半再多一團星群。
 * 純裝飾、靜態、不接收點擊；用固定的亂數種子，所以每次開啟位置都一樣。
 */
(function () {
    if (!document.body || !document.body.hasAttribute("data-ambient")) return;

    const NS = "http://www.w3.org/2000/svg";
    const W = 1600, H = 1200;
    const COLORS = ["#8052ff", "#ffb829", "#15846e", "#b18cff", "#5b7cff", "#e85bd0", "#3fd0c0"];

    let seed = 20261211;
    function rand() {               // mulberry32
        seed |= 0; seed = seed + 0x6D2B79F5 | 0;
        let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    function gauss() { return (rand() + rand() + rand() + rand() - 2) / 2; }   // 大致落在 -1 到 1，集中在 0

    function triangle(x, y, size, opacity) {
        const a = rand() * Math.PI * 2, pts = [];
        for (let i = 0; i < 3; i++) {
            const r = size * (0.7 + rand() * 0.6), t = a + i * 2.094 + (rand() - 0.5) * 0.5;
            pts.push((x + Math.cos(t) * r).toFixed(1) + "," + (y + Math.sin(t) * r).toFixed(1));
        }
        const p = document.createElementNS(NS, "polygon");
        p.setAttribute("points", pts.join(" "));
        p.setAttribute("stroke", COLORS[Math.floor(rand() * COLORS.length)]);
        p.setAttribute("opacity", opacity.toFixed(2));
        return p;
    }

    const svg = document.createElementNS(NS, "svg");
    svg.id = "ambient";
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke-width", "1.3");
    svg.setAttribute("stroke-linejoin", "round");

    // 零星散布的粒子
    for (let i = 0; i < 70; i++) svg.appendChild(triangle(rand() * W, rand() * H, 5 + rand() * 7, 0.22 + rand() * 0.4));

    // 右半的星群：幾個重疊的團塊，中心密、邊緣疏
    const cluster = document.createElementNS(NS, "g");
    cluster.setAttribute("class", "cluster");
    const lobes = [[1150, 520, 190, 150], [1040, 600, 150, 130], [1260, 610, 150, 120], [1160, 400, 150, 90], [1150, 700, 120, 70]];
    for (let i = 0; i < 520; i++) {
        const l = lobes[Math.floor(rand() * lobes.length)];
        cluster.appendChild(triangle(l[0] + gauss() * l[2], l[1] + gauss() * l[3], 3 + rand() * 5, 0.35 + rand() * 0.6));
    }
    svg.appendChild(cluster);

    document.body.appendChild(svg);
})();
