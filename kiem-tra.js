/* Kiểm tra ghi-chu.js trước khi đẩy lên: node kiem-tra.js */
const fs = require('fs'), doc = f => fs.readFileSync(__dirname + '/' + f, 'utf8');
const { HOC_KY, GHI_CHU } = new Function(doc('data.js') + doc('ghi-chu.js') + ';return {HOC_KY,GHI_CHU}')();
const ten = new Set(HOC_KY.flatMap(h => h.mon.map(m => m.ten))), loi = [], co = new Set();
GHI_CHU.forEach((g, i) => {
  const o = `Mục ${i + 1} (${g.mon}, ${g.ngay})`, k = g.mon + g.ngay, d = new Date(g.ngay + 'T00:00:00Z');
  if (!ten.has(g.mon)) loi.push(o + ': tên môn không có trong data.js');
  if (!/^\d{4}-\d\d-\d\d$/.test(g.ngay) || isNaN(d) || d.toISOString().slice(0, 10) !== g.ngay) loi.push(o + ': ngày sai');
  if (!g.bai || !g.tomTat || !Array.isArray(g.y) || !g.y.length) loi.push(o + ': thiếu bai, tomTat hoặc y');
  if (co.has(k)) loi.push(o + ': trùng môn và ngày, hãy gộp lại'); co.add(k);
});
console.log(loi.length ? loi.join('\n') : `Ổn, ${GHI_CHU.length} ghi chú.`); process.exit(loi.length ? 1 : 0);
