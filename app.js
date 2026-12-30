const $ = s => document.querySelector(s), main = $('#noi-dung');
const lk = s => s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
const plain = s => s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1');
const bo = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const slug = s => bo(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tin = m => m.tc === null ? 'Theo lịch trường' : m.tc + ' tín chỉ';
const adr = (h, m) => `#hoc-ky-${h.so}--${slug(m.ten)}`;
const nhom = (h, m) => m.nhom || (m.tuChon ? `Môn tự chọn: ${h.tuChon.toLowerCase()}` : '');
/* tách các mục cách nhau bằng "; " thành từng dòng */
const dong = s => { const a = s.split('; '); return a.length > 1 ? '<ul>' + a.map(x => `<li>${lk(x)}</li>`).join('') + '</ul>' : lk(s); };

/* ghi chú học, mới nhất trước */
const ngay = s => s.split('-').reverse().join('/');
const GC = [...GHI_CHU].sort((a, b) => b.ngay.localeCompare(a.ngay));
const cua = m => GC.filter(g => g.mon === m.ten);
const ds = (t, a) => a && a.length ? `<h4>${t}</h4><ul>${a.map(x => `<li>${lk(x)}</li>`).join('')}</ul>` : '';
const ghi = (g, mo, tieuDe) => `<details class="gc"${mo ? ' open' : ''}><summary><b>${tieuDe}</b> ${g.bai}</summary><div>
<p>${lk(g.tomTat)}</p>${ds('Ý chính', g.y)}${ds('Điều luật', g.luat)}${g.hoi && g.hoi.length ? `<h4>Tự kiểm tra</h4>${g.hoi.map(q => `<details class="hoi"><summary>${lk(q[0])}</summary><p>${lk(q[1])}</p></details>`).join('')}` : ''}${ds('Cần xem lại', g.xem)}</div></details>`;
const chu = m => cua(m).flatMap(g => [g.bai, g.tomTat, ...g.y, ...(g.luat || []), ...(g.hoi || []).flat(), ...(g.xem || [])]);

function mon(h, m, ghiKy) {
  const g = cua(m);
  return `<article class="mon" id="${slug(m.ten)}"><div><h3>${m.ten}</h3>
${ghiKy ? `<a class="tag" href="${adr(h, m)}">Học kỳ ${h.so}</a>` : ''}<span class="tag">${tin(m)}</span>${m.chinh ? '<span class="tag k">Nên dồn sức</span>' : ''}${m.nenChon ? '<span class="tag k">Gợi ý chọn</span>' : ''}</div>
<dl><dt>Cần nắm</dt><dd>${lk(m.nam)}</dd>${m.vb ? `<dt>Văn bản</dt><dd>${dong(m.vb)}</dd>` : ''}${m.gt ? `<dt>Tài liệu</dt><dd>${dong(m.gt)}</dd>` : ''}<dt>Ghi chú học</dt><dd>${g.length ? g.map((x, i) => ghi(x, !i && !ghiKy, ngay(x.ngay))).join('') : '<span class="mo">Chưa có ghi chú</span>'}</dd></dl></article>`;
}
const theoNhom = (h, f) => { let g = ''; return h.mon.map(m => { const n = nhom(h, m), dau = n && n !== g; g = n; return f(m, dau ? n : ''); }).join(''); };

function trangChu() {
  main.innerHTML = `<header class="top"><div class="w"><h1>Ngành Luật, bảy học&nbsp;kỳ</h1>
<p>Chương trình 122 tín chỉ của Đại học Lạc Hồng. Mỗi môn có phần cần nắm, văn bản luật và tài liệu nên đọc.</p>
<form class="find" role="search"><label class="vh" for="q">Tìm môn học, luật hoặc tác giả</label><input id="q" type="search" placeholder="Tìm môn, luật hoặc tác giả" autocomplete="off"></form></div></header>
<div class="w"><p class="vh" id="so" role="status"></p><div id="kq"></div></div>`;
  const dsKy = HOC_KY.map(h => `<section class="sem"><div><h2><a href="#hoc-ky-${h.so}">Học kỳ ${h.so}</a></h2><p class="meta">${h.tc} tín chỉ. ${h.trongTam}.</p><a class="go" href="#hoc-ky-${h.so}">Xem chi tiết</a></div>
<ul class="names">${theoNhom(h, (m, n) => `${n ? `<li class="grp">${n}</li>` : ''}<li><a href="${adr(h, m)}">${m.ten}<span>${[cua(m).length ? cua(m).length + ' ghi chú' : '', m.tc === null ? '' : m.tc + ' TC'].filter(Boolean).join(', ')}</span></a></li>`)}</ul></section>`).join('');
  const tim = () => {
    const k = bo($('#q').value.trim()).split(/\s+/).filter(Boolean);
    if (!k.length) { $('#kq').innerHTML = dsKy; $('#so').textContent = ''; return; }
    const r = [];
    HOC_KY.forEach(h => h.mon.forEach(m => {
      const t = bo(m.ten), all = bo([m.ten, m.nam, m.vb, m.gt, ...chu(m)].filter(Boolean).map(plain).join(' '));
      if (k.every(x => all.includes(x))) r.push([k.every(x => t.includes(x)) ? 0 : 1, h, m]);
    }));
    r.sort((a, b) => a[0] - b[0]);
    $('#so').textContent = r.length + ' môn khớp';
    $('#kq').innerHTML = r.length ? `<div class="grph"><h2>${r.length} môn khớp</h2></div>` + r.map(x => mon(x[1], x[2], 1)).join('') : '<p class="none">Không có môn nào khớp. Thử từ ngắn hơn, ví dụ "hình sự" hoặc "hợp đồng".</p>';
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

function nhatKy() {
  const cacNgay = [...new Set(GC.map(g => g.ngay))], ky = t => HOC_KY.find(h => h.mon.some(m => m.ten === t));
  main.innerHTML = `<header class="top"><div class="w"><h1>Nhật ký học</h1><p>${GC.length ? `${GC.length} ghi chú trong ${cacNgay.length} ngày học, mới nhất ở trên.` : 'Tóm tắt nội dung từng buổi học, xếp theo ngày.'}</p></div></header>
<div class="w"><div class="list">${cacNgay.map(d => `<section class="ngay"><h2>${ngay(d)}</h2><div>${GC.filter(g => g.ngay === d).map(g => ghi(g, d === cacNgay[0], g.mon + ':') + `<a class="ve" href="${adr(ky(g.mon), { ten: g.mon })}">Xem môn ${g.mon}</a>`).join('')}</div></section>`).join('') || '<p class="none">Chưa có ghi chú nào. Sau mỗi buổi học, gửi bài ghi, ảnh chụp vở hoặc tệp cho Claude trong dự án để được tóm tắt vào đây.</p>'}</div></div>`;
}

function mo(e) {
  const [v, m] = decodeURIComponent(location.hash.slice(1)).split("--");
  if (v === 'noi-dung') return;
  const h = HOC_KY.find(x => 'hoc-ky-' + x.so === v);
  h ? hocKy(h) : v === 'luat-moi' ? luatMoi() : v === 'nguon' ? nguon() : v === 'nhat-ky' ? nhatKy() : trangChu();
  document.title = (h ? `Học kỳ ${h.so} | ` : v === 'luat-moi' ? 'Luật mới | ' : v === 'nguon' ? 'Nguồn tài liệu | ' : v === 'nhat-ky' ? 'Nhật ký học | ' : '') + 'Học Luật theo học kỳ';
  document.querySelectorAll('.pill nav a').forEach(a => a.dataset.v === (['luat-moi', 'nguon', 'nhat-ky'].includes(v) ? v : 'home') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const el = m && document.getElementById(m);
  if (el) { el.classList.add('hit'); el.scrollIntoView(); } else scrollTo(0, 0);
  if (e) main.focus({ preventScroll: true });
}
addEventListener('hashchange', mo); mo();
