/* LỊCH HỌC TRƯỚC HỌC KỲ 1. Muốn đổi nội dung thì sửa TUAN; muốn đổi thứ và giờ mặc định thì sửa KHUNG.
   Người học tự đổi giờ, dời buổi, đánh dấu đã học ngay trên trang; phần đó lưu trong kho dữ liệu, bộ sưu tập "lich". */
const MON_LICH = { L: ['Lý luận về nhà nước và pháp luật', 'Lý luận'], T: ['Tư duy pháp lý', 'Tư duy pháp lý'], R: ['Triết học Mác - Lênin', 'Triết học'], K: ['Kinh tế chính trị Mác - Lênin', 'Kinh tế chính trị'], H: ['Kinh tế học', 'Kinh tế học'], C: ['Chủ nghĩa xã hội khoa học', 'CNXH khoa học'], P: ['Phương pháp nghiên cứu luật học', 'Nghiên cứu luật'] };
/* thu: 0 là thứ Hai, 6 là Chủ nhật */
const KHUNG = [{ ten: 'Đọc chương mới, buổi 1', thu: 1, tu: '19:45', den: '21:00' }, { ten: 'Đọc chương mới, buổi 2', thu: 3, tu: '19:45', den: '21:00' }, { ten: 'Thực hành, đọc án lệ, ôn', thu: 5, tu: '08:00', den: '10:40' }];
/* số tuần, ngày thứ Hai, rồi ba buổi "mã môn|nội dung"; "-" là nghỉ */
const TUAN = [
[1, '2027-01-04', 'L|Chương I: Nhập môn', 'L|Chương II: Nguồn gốc và kiểu nhà nước', 'T|Chương 1 và 2. Lập sổ thuật ngữ'],
[2, '2027-01-11', 'L|Chương III: Bản chất nhà nước', 'L|Chương IV: Chức năng nhà nước', 'T|Chương 3: quy luật tư duy, ngụy biện. Tìm 3 ngụy biện trên mạng xã hội'],
[3, '2027-01-18', 'L|Chương V: Bộ máy nhà nước', 'L|Hiến pháp: Quốc hội, Chủ tịch nước, Chính phủ', 'T|Chương 4: diễn dịch, quy nạp, tam đoạn luận'],
[4, '2027-01-25', 'L|Chương VI và VII: Hình thức nhà nước, hệ thống chính trị', 'L|Hiến pháp: Tòa án, Viện kiểm sát, chính quyền địa phương; Nghị quyết 203', 'L|Vẽ sơ đồ bộ máy nhà nước một trang'],
[5, '2027-02-01', '-|Nghỉ Tết', '-|Nghỉ Tết', '-|Nghỉ Tết'],
[6, '2027-02-08', '-|Nghỉ Tết', '-|Nghỉ Tết', '-|Nghỉ Tết'],
[7, '2027-02-15', 'L|Chương VIII: Nhà nước pháp quyền', 'L|Chương IX: Nhà nước và cá nhân; Hiến pháp chương II', 'T|Chương 4: phương pháp IRAC'],
[8, '2027-02-22', 'L|Chương X và XI: Nguồn gốc pháp luật, công cụ điều chỉnh xã hội', 'L|Chương XII: Bản chất và vai trò của pháp luật', 'T|Phân tích án lệ 20/2018 theo IRAC: hợp đồng lao động sau thử việc'],
[9, '2027-03-01', 'L|Chương XIII: Hình thức và nguồn của pháp luật', 'L|Luật Văn bản quy phạm pháp luật 2026: hệ thống và thứ bậc văn bản', 'T|Chương 5: phân tích quy phạm, chọn nguồn luật'],
[10, '2027-03-08', 'L|Chương XIV: Quy phạm pháp luật', 'L|Tách giả định, quy định, chế tài của 5 điều luật', 'T|Chương 5: xung đột, lỗ hổng, giải thích pháp luật'],
[11, '2027-03-15', 'L|Chương XV và XVI: Hệ thống pháp luật, xây dựng pháp luật', 'L|Chương XVII: Quan hệ pháp luật', 'T|Phân tích án lệ 04/2016: chuyển nhượng quyền sử dụng đất'],
[12, '2027-03-22', 'L|Chương XVIII: Thực hiện và giải thích pháp luật', 'L|Chương XIX: Vi phạm pháp luật, trách nhiệm pháp lý', 'T|Phân tích án lệ 47/2021: xác định tội danh'],
[13, '2027-03-29', 'L|Chương XX: Ý thức pháp luật', 'L|Chương XXI: Điều chỉnh pháp luật', 'L|Tự kiểm tra giai đoạn 1'],
[14, '2027-04-05', 'R|Chương 1: Triết học và vấn đề cơ bản của triết học', 'R|Chương 1: Vai trò của triết học Mác - Lênin', 'T|Chương 6: dân luật và thông luật'],
[15, '2027-04-12', 'R|Chương 2: Vật chất', 'R|Chương 2: Ý thức, quan hệ vật chất và ý thức', 'T|Phân tích án lệ 26/2018: thời hiệu chia thừa kế nhà đất'],
[16, '2027-04-19', 'R|Chương 2: Hai nguyên lý của phép biện chứng', 'R|Chương 2: Sáu cặp phạm trù', 'R|Tìm một ví dụ pháp luật cho mỗi cặp phạm trù'],
[17, '2027-04-26', 'R|Chương 2: Ba quy luật', '-|Nghỉ lễ', '-|Nghỉ lễ'],
[18, '2027-05-03', 'R|Ôn ba quy luật bằng sơ đồ', 'R|Chương 2: Lý luận nhận thức', 'T|Phân tích án lệ 54/2022: quyền nuôi con dưới 36 tháng tuổi'],
[19, '2027-05-10', 'R|Chương 3: Hình thái kinh tế - xã hội', 'R|Chương 3: Giai cấp và dân tộc', 'R|Viết một trang: pháp luật thuộc kiến trúc thượng tầng nghĩa là gì'],
[20, '2027-05-17', 'R|Chương 3: Nhà nước và cách mạng xã hội', 'R|Chương 3: Ý thức xã hội, con người', 'R|Tự kiểm tra: giải thích 10 khái niệm, mỗi khái niệm một ví dụ'],
[21, '2027-05-24', 'K|Đối tượng, phương pháp, chức năng', 'K|Hàng hóa, tiền tệ', 'H|Cung, cầu, giá cân bằng'],
[22, '2027-05-31', 'K|Thị trường và các chủ thể', 'K|Sản xuất giá trị thặng dư', 'H|Độ co giãn, chi phí sản xuất'],
[23, '2027-06-07', 'K|Tích lũy tư bản, lợi nhuận', 'K|Cạnh tranh và độc quyền', 'H|Cạnh tranh hoàn hảo, độc quyền'],
[24, '2027-06-14', 'K|Kinh tế thị trường định hướng xã hội chủ nghĩa', 'K|Công nghiệp hóa, hội nhập quốc tế', 'H|GDP, lạm phát, thất nghiệp'],
[25, '2027-06-21', 'C|Chương 1 và 2', 'C|Chương 3: Thời kỳ quá độ', 'P|Đặt câu hỏi nghiên cứu, tìm nguồn'],
[26, '2027-06-28', 'C|Chương 4: Dân chủ, nhà nước xã hội chủ nghĩa', 'C|Chương 5: Cơ cấu xã hội - giai cấp', 'P|Word: mục lục tự động, chú thích. Tìm 5 bài tạp chí luật'],
[27, '2027-07-05', 'C|Chương 6: Dân tộc và tôn giáo', 'C|Chương 7: Gia đình', 'P|Lập đề cương bài viết 3 trang'],
[28, '2027-07-12', 'P|Viết phần quy định pháp luật', 'P|Viết phần phân tích', 'P|Hoàn thiện bài, kiểm tra trích dẫn'],
[29, '2027-07-19', 'L|Ôn chương I đến IX', 'L|Ôn chương X đến XXI', 'L|Làm lại bài tự kiểm tra giai đoạn 1'],
[30, '2027-07-26', '|Lấy đề cương các môn, so với phần đã học', '|Lập thời khóa biểu học kỳ 1', '-|Nghỉ'],
];
const KIEM_TRA = ['Vẽ sơ đồ bộ máy nhà nước Việt Nam và nêu cách mỗi cơ quan được hình thành.', 'Phân biệt quy phạm pháp luật với quy phạm đạo đức, mỗi loại hai ví dụ.', 'Nêu ba bộ phận của quan hệ pháp luật trong một lần bạn mua hàng.', 'Lấy một vụ vượt đèn đỏ, phân tích bốn yếu tố cấu thành vi phạm pháp luật.', 'Tóm tắt án lệ 20/2018 trong nửa trang theo IRAC.'];
/* việc kèm theo một buổi: "tuần-buổi" (buổi 0, 1, 2) */
const KEM = {
'13-2': ['Làm trong 90 phút, không mở sách. Ổn 4 trên 5 câu thì sang giai đoạn 2, nếu chưa thì dùng buổi thực hành của tuần 14 và 15 để ôn.', ...KIEM_TRA],
'29-2': KIEM_TRA,
'24-2': ['Bài tập nhỏ cuối giai đoạn: tính giá trị thặng dư và tỷ suất của nó từ một ví dụ tự đặt.'],
'27-2': ['Đề tài gợi ý: hết thời gian thử việc mà không ký hợp đồng thì quan hệ lao động ra sao. Dùng lại án lệ 20/2018 đã đọc ở tuần 8.'],
};
const CAN_CO = [
['2027-01-04', 'Giáo trình Lí luận chung về nhà nước và pháp luật (Trường Đại học Luật Hà Nội) và Giáo trình Tư duy pháp lý (Nguyễn Minh Tuấn, Nguyễn Hoàng Anh, Nguyễn Bích Thảo)'],
['2027-01-18', 'Hiến pháp 2013 và Nghị quyết 203/2025/QH15, tải ở [cổng văn bản Chính phủ](https://vanban.chinhphu.vn/)'],
['2027-03-01', 'Luật Văn bản quy phạm pháp luật số 32/2026/QH16'],
['2027-04-05', 'Giáo trình Triết học Mác - Lênin, bậc đại học không chuyên lý luận chính trị'],
['2027-05-24', 'Giáo trình Kinh tế chính trị Mác - Lênin cùng bộ, và một sách kinh tế học nhập môn'],
['2027-06-21', 'Giáo trình Chủ nghĩa xã hội khoa học cùng bộ, và Kỹ năng nghiên cứu và lập luận (Trường Đại học Luật TP.HCM)'],
];

/* ---- phần dựng lịch ---- */
let LICH = {}; // id -> dữ liệu người học đã lưu
const THU = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
const tuChu = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const raChu = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
const cong = (s, n) => { const d = tuChu(s); d.setDate(d.getDate() + n); return raChu(d); };
const thuCua = s => (tuChu(s).getDay() + 6) % 7;
const laNgay = s => /^\d{4}-\d\d-\d\d$/.test(s || '');
const laGio = s => /^\d\d:\d\d$/.test(s || '');
const khung = () => { const k = LICH['cau-hinh']?.khung; return KHUNG.map((g, i) => { const c = k?.[i]; return c && c.thu >= 0 && c.thu <= 6 && laGio(c.tu) && laGio(c.den) ? { ...g, thu: Number(c.thu), tu: c.tu, den: c.den } : g; }); };
function cacBuoi() {
  const k = khung();
  return TUAN.flatMap(([so, dau, ...b]) => b.map((x, i) => {
    const [ma, nd] = x.split('|'), id = so + '-' + i, luu = LICH[id] || {}, goc = cong(dau, k[i].thu);
    return { id, so, nd, nghi: ma === '-', mon: MON_LICH[ma], tu: k[i].tu, den: k[i].den, goc, ngay: ma !== '-' && laNgay(luu.ngay) ? luu.ngay : goc, xong: luu.xong === true, kem: KEM[id] };
  })).sort((a, b) => a.ngay.localeCompare(b.ngay) || a.tu.localeCompare(b.tu));
}

function trangLich() {
  const nay = homNay(), dau = cacBuoi();
  let chon = (dau.find(b => !b.nghi && !b.xong && b.ngay >= nay) || { ngay: nay }).ngay, thang = chon.slice(0, 7), dangSua = false, daKho = false;
  main.innerHTML = `<header class="top"><div class="w"><h1>Lịch học</h1><p>Chuẩn bị trước học kỳ 1, 30 tuần từ 04/01 đến 01/08/2027. Bấm vào một ngày để xem buổi đó học gì.</p></div></header>
<div class="w lich"><section aria-label="Lịch tháng"><div class="lt"><button type="button" id="l-truoc" aria-label="Tháng trước">‹</button><h2 id="l-ten" aria-live="polite"></h2><button type="button" id="l-sau" aria-label="Tháng sau">›</button><button type="button" id="l-nay">Hôm nay</button></div>
<div class="luoi dau" aria-hidden="true">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => `<span>${t}</span>`).join('')}</div><div class="luoi" id="l-luoi"></div><p class="mo" id="l-tien"></p></section>
<section id="l-ngay" class="l-ngay" aria-live="polite"></section></div>
<div class="w"><p id="l-tt" class="mo" role="status"></p>
<details class="gc" id="l-doi"><summary><b>Đổi thứ và giờ học</b></summary><div>${XEM ? `<p>Trang này chỉ để xem lịch gốc. Để đổi giờ, dời buổi và đánh dấu đã học, mở <a href="${APP}#lich">lịch trong Claude</a>.</p>` : `<p>Áp dụng cho mọi tuần. Buổi nào bạn đã dời riêng thì giữ nguyên.</p><form id="l-form">${KHUNG.map((g, i) => `<fieldset><legend>${g.ten}</legend><label for="k-t${i}">Thứ<select id="k-t${i}">${THU.map((t, j) => `<option value="${j}">${t}</option>`).join('')}</select></label><label for="k-a${i}">Từ<input id="k-a${i}" type="time" required></label><label for="k-b${i}">Đến<input id="k-b${i}" type="time" required></label></fieldset>`).join('')}<div class="nut"><button class="chinh">Lưu giờ học</button><button type="button" id="l-goc">Về giờ gợi ý</button></div></form>`}</div></details>
<div class="hai2"><section><h2>Tài liệu cần có</h2><ul class="cc">${CAN_CO.map(([d, t]) => `<li><b>Trước ${ngay(d)}</b> ${lk(t)}</li>`).join('')}</ul><p class="mo">Hỏi thư viện trường xem có mượn được trước ngày nhập học không. Nếu không, chỉ cần mua hai cuốn đầu tiên.</p></section>
<section><h2>Cách chia một buổi 75 phút</h2><ol><li>5 phút: nhắc lại buổi trước mà không mở vở.</li><li>40 phút: đọc, gạch chân tối đa 5 ý mỗi mục.</li><li>20 phút: gấp sách, viết lại bằng lời của mình, mỗi khái niệm kèm một ví dụ.</li><li>10 phút: tự trả lời 3 câu hỏi, ghi chỗ chưa hiểu.</li></ol><h2>Nếu không đủ thời gian</h2><p>Làm xong tuần 1 đến 13 và giữ tiếng Anh mỗi ngày. Nếu trường khai giảng sớm, bỏ tuần 25 đến 27 trước.</p></section></div></div>`;
  const tt = $('#l-tt'), sang = n => { const [y, m] = thang.split('-').map(Number); thang = raChu(new Date(y, m - 1 + n, 1, 12)).slice(0, 7); veLich(); };
  $('#l-truoc').onclick = () => sang(-1); $('#l-sau').onclick = () => sang(1);
  $('#l-nay').onclick = () => { chon = homNay(); thang = chon.slice(0, 7); veLich(); };
  const luu = async (id, d) => {
    if (!KHO || TRANG_THAI !== 'san-sang') { tt.textContent = thongBao() || 'Chưa kết nối được nơi lưu, thử lại sau vài giây.'; return false; }
    try { const r = KHO.doc('lich/' + id); await (LICH[id] ? r.update(d) : r.set(d)); tt.textContent = 'Đã lưu.'; return true; }
    catch { tt.textContent = 'Chưa lưu được, hãy thử lại.'; return false; }
  };

  function veLich() {
    const ds = cacBuoi(), theo = {}, gc = {};
    ds.forEach(b => (theo[b.ngay] ||= []).push(b)); BUOI.forEach(b => gc[b.ngay] = (gc[b.ngay] || 0) + 1);
    const [y, m] = thang.split('-').map(Number), d1 = thang + '-01', bd = cong(d1, -thuCua(d1)), so = Math.ceil((thuCua(d1) + new Date(y, m, 0).getDate()) / 7) * 7, hn = homNay();
    $('#l-ten').textContent = `Tháng ${m}/${y}`;
    const co = document.activeElement?.dataset?.d;
    $('#l-luoi').innerHTML = Array.from({ length: so }, (_, i) => cong(bd, i)).map(d => {
      const b = theo[d] || [], n = gc[d];
      return `<button type="button" data-d="${d}" class="${d.slice(0, 7) !== thang ? 'ngoai ' : ''}${d === hn ? 'nay ' : ''}${d === chon ? 'chon' : ''}" aria-pressed="${d === chon}" aria-label="${THU[thuCua(d)]} ${ngay(d)}${b.map(x => ', ' + (x.mon ? x.mon[0] : x.nd) + (x.xong ? ', đã học' : '')).join('')}${n ? `, ${n} ghi chú` : ''}"><i>${+d.slice(8)}</i>${b.map(x => `<span class="o${x.nghi ? ' ng' : x.xong ? ' xg' : ''}"><em>${x.xong ? '✓ ' : ''}${x.mon ? x.mon[1] : x.nghi ? x.nd : 'Chuẩn bị'}</em></span>`).join('')}${n ? `<span class="o gh"><em>${n} ghi chú</em></span>` : ''}</button>`;
    }).join('');
    if (co) $(`#l-luoi [data-d="${co}"]`)?.focus({ preventScroll: true });
    const hoc = ds.filter(b => !b.nghi); $('#l-tien').textContent = XEM ? '' : `Đã học ${hoc.filter(b => b.xong).length} trên ${hoc.length} buổi.`;
    veNgay(theo[chon] || []);
  }
  function veNgay(b) {
    const t = TUAN.find(x => chon >= x[1] && chon <= cong(x[1], 6)), anh = t && thuCua(chon) < 5 && !t[2].startsWith('-') && !(t[0] === 17 && thuCua(chon) > 2);
    $('#l-ngay').innerHTML = `<h2>${THU[thuCua(chon)]}, ${ngay(chon)}</h2>${t ? `<p class="mo">Tuần ${t[0]} trên 30</p>` : ''}
${b.map(x => `<article data-id="${x.id}"><p class="mo">${x.nghi ? '' : `${x.tu} đến ${x.den}`}</p><h3>${x.mon ? x.mon[0] : x.nd}</h3>${x.mon ? `<p>${x.nd}</p>` : ''}${x.kem ? `<ul>${x.kem.map(k => `<li>${k}</li>`).join('')}</ul>` : ''}${x.ngay !== x.goc ? `<p class="mo">Đã dời từ ${ngay(x.goc)}.</p>` : ''}
${x.nghi ? '' : XEM ? (x.mon ? `<div class="nut"><a class="nu" href="${adr({ ten: x.mon[0] })}">Ghi chú môn này</a></div>` : '') : `<div class="nut"><button type="button" data-l="xong">${x.xong ? 'Bỏ đánh dấu đã học' : 'Đánh dấu đã học'}</button>${x.mon ? '<button type="button" data-l="ghi">Ghi chú buổi này</button>' : ''}</div><label class="doi" for="d-${x.id}">Dời sang ngày<input id="d-${x.id}" type="date" value="${x.ngay}" data-l="doi"></label>`}</article>`).join('') || '<p>Không có buổi học theo lịch.</p>'}
${anh ? '<article><h3>Tiếng Anh</h3><p>20 phút, vào giờ nghỉ trưa hoặc trước khi ngủ.</p></article>' : ''}
${BUOI.filter(x => x.ngay === chon).map(x => `<p><a href="#mon-${esc(x.mon)}">Ghi chú đã lưu: ${esc(x.bai) || esc(timMon(x.mon)?.[1].ten)}</a></p>`).join('')}`;
  }
  $('#l-luoi').onclick = e => { const o = e.target.closest('[data-d]'); if (!o) return; chon = o.dataset.d; thang = chon.slice(0, 7); veLich(); if (innerWidth < 900) $('#l-ngay').scrollIntoView({ block: 'nearest' }); };
  $('#l-ngay').onclick = async e => {
    const n = e.target.closest('button[data-l]'), b = n && cacBuoi().find(x => x.id === n.closest('[data-id]').dataset.id); if (!b) return;
    if (n.dataset.l === 'xong') { n.disabled = true; await luu(b.id, { xong: !b.xong }); n.disabled = false; return; }
    const ma = slug(b.mon[0]), k = 'nhap-' + ma, cu = nho.doc(k);
    if (!cu?.noiDung) nho.ghi(k, { ngay: b.ngay, bai: b.nd.slice(0, 200) });
    location.hash = 'mon-' + ma;
  };
  $('#l-ngay').onchange = async e => {
    if (e.target.dataset.l !== 'doi' || !laNgay(e.target.value)) return;
    const d = e.target.value; if (d === chon) return; if (await luu(e.target.closest('[data-id]').dataset.id, { ngay: d })) { chon = d; thang = d.slice(0, 7); veLich(); }
  };
  const f = $('#l-form'), dienForm = k => k.forEach((g, i) => { $('#k-t' + i).value = g.thu; $('#k-a' + i).value = g.tu; $('#k-b' + i).value = g.den; });
  if (f) {
    dienForm(khung()); f.oninput = () => { dangSua = true; };
    const luuGio = async k => { if (await luu('cau-hinh', { khung: k })) { dangSua = false; dienForm(khung()); } };
    f.onsubmit = e => { e.preventDefault(); const k = KHUNG.map((_, i) => ({ thu: +$('#k-t' + i).value, tu: $('#k-a' + i).value, den: $('#k-b' + i).value })); if (k.some(g => g.den <= g.tu)) { tt.textContent = 'Giờ kết thúc phải sau giờ bắt đầu.'; return; } luuGio(k); };
    $('#l-goc').onclick = () => luuGio(KHUNG.map(({ thu, tu, den }) => ({ thu, tu, den })));
  }
  let vet = '';
  LAM_MOI = () => {
    const v = JSON.stringify([LICH, BUOI.map(b => [b.id, b.ngay, b.bai]), TRANG_THAI]); if (v === vet) return; vet = v;
    if (!daKho && TRANG_THAI === 'san-sang') { daKho = true; const b = cacBuoi().find(b => !b.nghi && !b.xong && b.ngay >= homNay()); if (b) { chon = b.ngay; thang = chon.slice(0, 7); } }
    if (f && !dangSua) dienForm(khung());
    if (!XEM && !/^Đã lưu/.test(tt.textContent)) tt.textContent = TRANG_THAI === 'dang-mo' ? '' : thongBao();
    veLich();
  };
}
