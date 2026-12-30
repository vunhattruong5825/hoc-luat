const $ = s => document.querySelector(s), main = $('#noi-dung');
const lk = s => s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
const plain = s => s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1');
const bo = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const slug = s => bo(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tin = m => m.tc === null ? 'Theo lịch trường' : m.tc + ' tín chỉ';
/* Bản trên GitHub chỉ để xem. Ghi chú nhập và lưu ở bản trong Claude, nên bấm vào môn sẽ mở bản đó. */
const APP = 'https://claude.ai/artifact/Y3nYqRBzKTyzpH9Gp6LE1A';
const XEM = /github\.io$/.test(location.hostname);
const adr = m => (XEM ? APP : '') + '#mon-' + slug(m.ten);
const dem = m => `<span data-dem="${slug(m.ten)}"></span>`;
const nhom = (h, m) => m.nhom || (m.tuChon ? `Môn tự chọn: ${h.tuChon.toLowerCase()}` : '');
/* tách các mục cách nhau bằng "; " thành từng dòng */
const dong = s => { const a = s.split('; '); return a.length > 1 ? '<ul>' + a.map(x => `<li>${lk(x)}</li>`).join('') + '</ul>' : lk(s); };

function mon(h, m, ghiKy) {
  return `<article class="mon"><div><h3><a href="${adr(m)}">${m.ten}</a></h3>
${ghiKy ? `<a class="tag" href="#hoc-ky-${h.so}">Học kỳ ${h.so}</a>` : ''}<span class="tag">${tin(m)}</span>${m.chinh ? '<span class="tag k">Nên dồn sức</span>' : ''}${m.nenChon ? '<span class="tag k">Gợi ý chọn</span>' : ''}</div>
<dl><dt>Cần nắm</dt><dd>${lk(m.nam)}</dd>${m.vb ? `<dt>Văn bản</dt><dd>${dong(m.vb)}</dd>` : ''}${m.gt || TRICH[m.ten] ? `<dt>Tài liệu</dt><dd>${m.gt ? dong(m.gt) : ''}${TRICH[m.ten] ? `<details class="tl"><summary>Tài liệu trích dẫn và link</summary>${veTrich(m)}</details>` : ''}</dd>` : ''}<dt>Ghi chú học</dt><dd><a href="${adr(m)}">Mở trang ghi chú</a> ${dem(m)}</dd></dl></article>`;
}
const theoNhom = (h, f) => { let g = ''; return h.mon.map(m => { const n = nhom(h, m), dau = n && n !== g; g = n; return f(m, dau ? n : ''); }).join(''); };

function trangChu() {
  main.innerHTML = `<header class="top"><div class="w"><h1>Ngành Luật, bảy học&nbsp;kỳ</h1>
<p>Chương trình 122 tín chỉ của Đại học Lạc Hồng. Nhấp vào một môn để mở trang ghi chú từng buổi học.</p>
<form class="find" role="search"><label class="vh" for="q">Tìm môn học, luật hoặc tác giả</label><input id="q" type="search" placeholder="Tìm môn, luật hoặc tác giả" autocomplete="off"></form></div></header>
<div class="w"><p class="vh" id="so" role="status"></p><div id="kq"></div></div>`;
  const dsKy = HOC_KY.map(h => `<section class="sem"><div><h2><a href="#hoc-ky-${h.so}">Học kỳ ${h.so}</a></h2><p class="meta">${h.tc} tín chỉ. ${h.trongTam}.</p><a class="go" href="#hoc-ky-${h.so}">Xem chi tiết</a></div>
<ul class="names">${theoNhom(h, (m, n) => `${n ? `<li class="grp">${n}</li>` : ''}<li><a href="${adr(m)}">${m.ten}<span>${dem(m)}${m.tc === null ? '' : m.tc + ' TC'}</span></a></li>`)}</ul></section>`).join('');
  const tim = () => {
    const k = bo($('#q').value.trim()).split(/\s+/).filter(Boolean);
    if (!k.length) { $('#kq').innerHTML = dsKy; $('#so').textContent = ''; dienSo(); return; }
    const r = [];
    HOC_KY.forEach(h => h.mon.forEach(m => {
      const t = bo(m.ten), all = bo([m.ten, m.nam, m.vb, m.gt, ...chuTrich(m), ...chuGhi(m)].filter(Boolean).map(plain).join(' '));
      if (k.every(x => all.includes(x))) r.push([k.every(x => t.includes(x)) ? 0 : 1, h, m]);
    }));
    r.sort((a, b) => a[0] - b[0]);
    $('#so').textContent = r.length + ' môn khớp';
    $('#kq').innerHTML = r.length ? `<div class="grph"><h2>${r.length} môn khớp</h2></div>` + r.map(x => mon(x[1], x[2], 1)).join('') : '<p class="none">Không có môn nào khớp. Thử từ ngắn hơn, ví dụ "hình sự" hoặc "hợp đồng".</p>'; dienSo();
  };
  $('#q').oninput = tim; $('.find').onsubmit = e => { e.preventDefault(); tim(); $('#kq').scrollIntoView(); }; tim();
}

function hocKy(h) {
  const i = HOC_KY.indexOf(h), tr = HOC_KY[i - 1], sau = HOC_KY[i + 1];
  main.innerHTML = `<header class="top"><div class="w"><h1>Học kỳ ${h.so}</h1><p>${h.tc} tín chỉ. ${h.trongTam}. ${h.loiKhuyen}</p>
<nav class="tabs" aria-label="Chọn học kỳ">${HOC_KY.map(x => `<a href="#hoc-ky-${x.so}"${x === h ? ' aria-current="page"' : ''} aria-label="Học kỳ ${x.so}">${x === h ? 'Học kỳ ' : ''}${x.so}</a>`).join('')}</nav></div></header>
<div class="w">${h.viec ? `<section class="do"><h2>${h.viecTen || 'Việc nên làm trong kỳ'}</h2><ul>${h.viec.map(v => `<li>${v}</li>`).join('')}</ul></section>` : ''}
<div class="list">${theoNhom(h, (m, n) => (n ? `<div class="grph"><h2>${n}</h2>${m.tuChon ? `<p>${h.goiY}</p>` : ''}</div>` : '') + mon(h, m))}
<div class="pn">${tr ? `<a class="b" href="#hoc-ky-${tr.so}">Về học kỳ ${tr.so}</a>` : ''}${sau ? `<a href="#hoc-ky-${sau.so}">Sang học kỳ ${sau.so}</a>` : ''}</div></div></div>`;
}

const bang = (tieuDe, mo, cot, hang) => main.innerHTML = `<header class="top"><div class="w"><h1>${tieuDe}</h1><p>${mo}</p></div></header>
<div class="w"><table class="tb"><thead><tr>${cot.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${hang}</tbody></table></div>`;

function luatMoi() {
  const n = new Date(), nay = [n.getFullYear(), String(n.getMonth() + 1).padStart(2, '0'), String(n.getDate()).padStart(2, '0')].join('-');
  bang('Luật mới cần để ý', 'Giáo trình in trước các luật này sẽ lệch, nên xem kỹ năm in trước khi mua. Đầu mỗi học kỳ, hỏi giảng viên bài thi dùng bản luật nào. Theo <a style="color:#fff" href="https://luatvietnam.vn/linh-vuc-khac/tong-hop-cac-luat-duoc-quoc-hoi-thong-qua-trong-nam-2026-883-117732-article.html">bảng tổng hợp luật thông qua năm 2026</a>, tính đến 30/12/2026.',
    ['Môn', 'Bản cũ', 'Bản mới', 'Hiệu lực từ'],
    LUAT_MOI.map(r => `<tr><td>${r[0]}</td><td data-l="Bản cũ">${r[1]}</td><td data-l="Bản mới">${lk(r[2])}</td><td class="d" data-l="Hiệu lực từ">${r[3].split('-').reverse().join('/')}<small${r[3] > nay ? ' class="on"' : ''}>${r[3] > nay ? 'Chưa có hiệu lực' : 'Đã có hiệu lực'}</small></td></tr>`).join(''));
  $('.tb').insertAdjacentHTML('beforebegin', '<section class="do"><h2>Khi đọc án hình sự cũ</h2><p>Bộ luật Hình sự 2026 áp dụng cho hành vi phạm tội thực hiện từ 0 giờ ngày 01/3/2027. Hành vi trước mốc đó vẫn theo luật cũ, trừ các quy định mới có lợi cho người phạm tội, theo <a href="https://www.vietnamplus.vn/nghi-quyet-ve-viec-thi-hanh-bo-luat-hinh-su-nam-2026-post1152442.vnp">Nghị quyết 54/2026/QH16</a>.</p></section>');
}
const nguon = () => bang('Nguồn tài liệu', 'Bắt đầu từ thư viện trường và văn bản gốc. Các trang tư nhân chỉ dùng để tìm nhanh, khi trích dẫn thì dẫn văn bản gốc.',
  ['Nguồn', 'Dùng để', 'Ghi chú'], NGUON.map(r => `<tr><td>${lk(r[0])}</td><td>${r[1]}</td><td>${lk(r[2])}</td></tr>`).join(''));

function mo(e) {
  const v = decodeURIComponent(location.hash.slice(1));
  if (v === 'noi-dung') return;
  if (XEM && (v.startsWith('mon-') || v === 'nhat-ky')) return location.replace(APP + '#' + v);
  LAM_MOI = dienSo;
  const vt = v.startsWith('mon-') && timMon(v.slice(4));
  const h = HOC_KY.find(x => 'hoc-ky-' + x.so === v);
  vt ? trangMon(...vt) : h ? hocKy(h) : v === 'luat-moi' ? luatMoi() : v === 'nguon' ? nguon() : v === 'nhat-ky' ? nhatKy() : v === 'lich' ? trangLich() : trangChu();
  document.title = (vt ? vt[1].ten + ' | ' : h ? `Học kỳ ${h.so} | ` : v === 'luat-moi' ? 'Luật mới | ' : v === 'nguon' ? 'Nguồn tài liệu | ' : v === 'nhat-ky' ? 'Nhật ký học | ' : v === 'lich' ? 'Lịch học | ' : '') + 'Học Luật theo học kỳ';
  document.querySelectorAll('.pill nav a').forEach(a => a.dataset.v === (['luat-moi', 'nguon', 'nhat-ky', 'lich'].includes(v) ? v : 'home') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  LAM_MOI(); scrollTo(0, 0);
  if (e) main.focus({ preventScroll: true });
}
addEventListener('hashchange', mo); mo(); if (!XEM) moKho();
