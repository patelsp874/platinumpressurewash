import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Embed image as base64 so PDF renders it correctly
const imgPath = path.join(__dirname, 'public', 'pics', 'pic6.jpg');
const imgBase64 = fs.readFileSync(imgPath).toString('base64');
const imgSrc = `data:image/jpeg;base64,${imgBase64}`;

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: Arial, sans-serif; background: white; }

  .page {
    width: 3.5in;
    height: 8.5in;
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
  }

  /* ===== FRONT ===== */
  .front .top {
    background: linear-gradient(135deg, #1e40af 0%, #0ea5e9 100%);
    padding: 14px 16px 16px;
    text-align: center;
    flex-shrink: 0;
  }
  .hole {
    width: 36px; height: 36px;
    background: #e5e7eb;
    border-radius: 50%;
    margin: 0 auto 8px;
    border: 2px solid rgba(255,255,255,0.3);
  }
  .front .brand {
    color: #bae6fd;
    font-size: 7px;
    font-weight: 800;
    letter-spacing: 2.5px;
    text-transform: uppercase;
  }
  .front .headline {
    background: linear-gradient(135deg, #1e40af 0%, #0ea5e9 100%);
    padding: 10px 16px 16px;
    text-align: center;
    flex-shrink: 0;
  }
  .front .headline h1 {
    color: white;
    font-size: 26px;
    font-weight: 900;
    line-height: 1.1;
    text-transform: uppercase;
  }
  .front .headline h1 span { color: #bae6fd; }

  .front .photo {
    width: 100%;
    height: 185px;
    object-fit: cover;
    display: block;
    flex-shrink: 0;
  }

  .offer {
    background: linear-gradient(135deg, #f59e0b 0%, #f97316 100%);
    padding: 10px 16px;
    text-align: center;
    flex-shrink: 0;
  }
  .offer .tag { color: rgba(255,255,255,0.9); font-size: 7px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
  .offer h2 { color: white; font-size: 19px; font-weight: 900; margin: 2px 0; }
  .offer small { color: rgba(255,255,255,0.85); font-size: 8px; font-weight: 600; }

  .services {
    background: #f0f7ff;
    padding: 12px 18px;
    flex: 1;
  }
  .services h3 {
    color: #1e40af;
    font-size: 8px;
    font-weight: 800;
    letter-spacing: 2px;
    text-transform: uppercase;
    text-align: center;
    margin-bottom: 8px;
  }
  .services ul { list-style: none; display: flex; flex-direction: column; gap: 5px; }
  .services li {
    display: flex; align-items: center; gap: 8px;
    font-size: 9.5px; font-weight: 700; color: #1e293b;
  }
  .check {
    width: 16px; height: 16px;
    background: #1e40af;
    border-radius: 50%;
    display: inline-flex; align-items: center; justify-content: center;
    color: white; font-size: 9px; font-weight: 900;
    flex-shrink: 0;
  }

  .bottom {
    background: linear-gradient(135deg, #0ea5e9 0%, #1e40af 100%);
    padding: 12px 16px;
    text-align: center;
    flex-shrink: 0;
  }
  .bottom .phone { color: white; font-size: 15px; font-weight: 900; }
  .bottom .web { color: #bae6fd; font-size: 9px; font-weight: 700; margin-top: 3px; }
  .bottom .area { color: rgba(255,255,255,0.75); font-size: 7.5px; margin-top: 3px; }
  .bottom .trust { color: rgba(255,255,255,0.65); font-size: 7px; margin-top: 3px; }

  /* ===== BACK ===== */
  .back { background: #f0f7ff; }
  .back .top {
    background: linear-gradient(135deg, #1e40af 0%, #0ea5e9 100%);
    padding: 14px 16px 18px;
    text-align: center;
    flex-shrink: 0;
  }
  .back .top h2 { color: white; font-size: 13px; font-weight: 900; text-transform: uppercase; line-height: 1.2; }
  .back .top p { color: #bae6fd; font-size: 8px; font-weight: 600; margin-top: 4px; }

  .reasons {
    padding: 12px 14px;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .card {
    background: white;
    border-radius: 8px;
    padding: 10px 12px;
    border-left: 5px solid #1e40af;
    display: flex;
    align-items: flex-start;
    gap: 10px;
    box-shadow: 0 1px 4px rgba(0,0,0,0.08);
  }
  .card .icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }
  .card h4 { font-size: 9.5px; font-weight: 800; color: #1e293b; text-transform: uppercase; letter-spacing: 0.3px; }
  .card p { font-size: 8.5px; font-weight: 500; color: #64748b; margin-top: 2px; line-height: 1.35; }

  .cta {
    background: linear-gradient(135deg, #f59e0b 0%, #f97316 100%);
    padding: 12px 16px;
    text-align: center;
    flex-shrink: 0;
  }
  .cta p { color: rgba(255,255,255,0.9); font-size: 7.5px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; }
  .cta .phone { color: white; font-size: 20px; font-weight: 900; margin: 3px 0; }
  .cta small { color: rgba(255,255,255,0.8); font-size: 7.5px; font-weight: 600; }

  .back .bottom {
    background: linear-gradient(135deg, #0ea5e9 0%, #1e40af 100%);
    padding: 11px 16px;
    text-align: center;
    flex-shrink: 0;
  }
  .back .bottom p { color: rgba(255,255,255,0.8); font-size: 7.5px; font-weight: 600; }
  .back .bottom .web { color: #bae6fd; font-size: 10px; font-weight: 800; margin-top: 3px; }
  .back .bottom .trust { color: rgba(255,255,255,0.65); font-size: 7px; margin-top: 3px; }
</style>
</head>
<body>

<!-- FRONT -->
<div class="page front">
  <div class="top">
    <div class="hole"></div>
    <p class="brand">Platinum Pressure Wash</p>
  </div>
  <div class="headline">
    <h1>Your Home <span>Deserves</span> to Shine.</h1>
  </div>
  <img class="photo" src="${imgSrc}" />
  <div class="offer">
    <p class="tag">⭐ Limited Time Offer ⭐</p>
    <h2>10% OFF First Service</h2>
    <small>Mention this flyer when you call or book online</small>
  </div>
  <div class="services">
    <h3>What We Clean</h3>
    <ul>
      <li><span class="check">✓</span> Driveways &amp; Sidewalks</li>
      <li><span class="check">✓</span> House Siding &amp; Roofs</li>
      <li><span class="check">✓</span> Decks, Patios &amp; Fences</li>
      <li><span class="check">✓</span> Windows &amp; Gutters</li>
      <li><span class="check">✓</span> Commercial Properties</li>
    </ul>
  </div>
  <div class="bottom">
    <p class="phone">📞 (205) 908-7466</p>
    <p class="web">🌐 platinumpressurewash.com</p>
    <p class="area">📍 Tuscaloosa &amp; Surrounding Areas</p>
    <p class="trust">Licensed &amp; Insured &nbsp;|&nbsp; Free Quotes &nbsp;|&nbsp; Satisfaction Guaranteed</p>
  </div>
</div>

</body>
</html>`;

const html2 = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: Arial, sans-serif; background: white; }
  .page { width:3.5in; height:8.5in; overflow:hidden; display:flex; flex-direction:column; background:#f0f7ff; }
  .top { background:linear-gradient(135deg,#1e40af,#0ea5e9); padding:14px 16px 18px; text-align:center; flex-shrink:0; }
  .hole { width:36px;height:36px;background:#e5e7eb;border-radius:50%;margin:0 auto 10px;border:2px solid rgba(255,255,255,0.3); }
  .top h2 { color:white;font-size:13px;font-weight:900;text-transform:uppercase;line-height:1.2; }
  .top p { color:#bae6fd;font-size:8px;font-weight:600;margin-top:4px; }
  .reasons { padding:12px 14px;flex:1;display:flex;flex-direction:column;gap:8px; }
  .card { background:white;border-radius:8px;padding:10px 12px;border-left:5px solid #1e40af;display:flex;align-items:flex-start;gap:10px;box-shadow:0 1px 4px rgba(0,0,0,0.08); }
  .icon { font-size:18px;flex-shrink:0;margin-top:1px; }
  .card h4 { font-size:9.5px;font-weight:800;color:#1e293b;text-transform:uppercase;letter-spacing:0.3px; }
  .card p { font-size:8.5px;font-weight:500;color:#64748b;margin-top:2px;line-height:1.35; }
  .cta { background:linear-gradient(135deg,#f59e0b,#f97316);padding:13px 16px;text-align:center;flex-shrink:0; }
  .cta .label { color:rgba(255,255,255,0.9);font-size:7.5px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase; }
  .cta .phone { color:white;font-size:20px;font-weight:900;margin:3px 0; }
  .cta small { color:rgba(255,255,255,0.8);font-size:7.5px;font-weight:600; }
  .bottom { background:linear-gradient(135deg,#0ea5e9,#1e40af);padding:11px 16px;text-align:center;flex-shrink:0; }
  .bottom p { color:rgba(255,255,255,0.8);font-size:7.5px;font-weight:600; }
  .bottom .web { color:#bae6fd;font-size:10px;font-weight:800;margin-top:3px; }
  .bottom .trust { color:rgba(255,255,255,0.65);font-size:7px;margin-top:3px; }
</style>
</head>
<body>
<div class="page">
  <div class="top">
    <div class="hole"></div>
    <h2>Why Choose<br/>Platinum Pressure Wash?</h2>
    <p>Tuscaloosa's trusted exterior cleaning crew</p>
  </div>
  <div class="reasons">
    <div class="card"><span class="icon">📍</span><div><h4>Locally Owned</h4><p>Tuscaloosa based — we live and work here too.</p></div></div>
    <div class="card"><span class="icon">🛡️</span><div><h4>Licensed &amp; Insured</h4><p>Your property is fully protected on every single job.</p></div></div>
    <div class="card"><span class="icon">🌿</span><div><h4>Eco-Safe Products</h4><p>Biodegradable — safe for kids, pets &amp; landscaping.</p></div></div>
    <div class="card"><span class="icon">💬</span><div><h4>Free Quotes</h4><p>No obligation estimates — fast 24-hour response.</p></div></div>
    <div class="card"><span class="icon">⭐</span><div><h4>Satisfaction Guaranteed</h4><p>We don't leave until the job is done right. Period.</p></div></div>
  </div>
  <div class="cta">
    <p class="label">Ready to Book? Call or Text</p>
    <p class="phone">(205) 908-7466</p>
    <small>We typically respond within 24 hours</small>
  </div>
  <div class="bottom">
    <p>Get your free quote online</p>
    <p class="web">platinumpressurewash.com</p>
    <p class="trust">Licensed &amp; Insured &nbsp;|&nbsp; Tuscaloosa, AL</p>
  </div>
</div>
</body>
</html>`;

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  // Front page
  await page.setContent(html, { waitUntil: 'domcontentloaded' });
  const frontPdf = await page.pdf({
    width: '3.5in',
    height: '8.5in',
    printBackground: true,
    margin: { top: 0, bottom: 0, left: 0, right: 0 }
  });

  // Back page
  await page.setContent(html2, { waitUntil: 'domcontentloaded' });
  const backPdf = await page.pdf({
    width: '3.5in',
    height: '8.5in',
    printBackground: true,
    margin: { top: 0, bottom: 0, left: 0, right: 0 }
  });

  await browser.close();

  // Save both pages
  const outDir = path.join(__dirname, 'public');
  fs.writeFileSync(path.join(outDir, 'door-hanger-front.pdf'), frontPdf);
  fs.writeFileSync(path.join(outDir, 'door-hanger-back.pdf'), backPdf);

  console.log('✅ PDFs saved:');
  console.log('   public/door-hanger-front.pdf');
  console.log('   public/door-hanger-back.pdf');
})();
