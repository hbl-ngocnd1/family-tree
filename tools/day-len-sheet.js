#!/usr/bin/env node
// Ghi đè dữ liệu thành viên trên Google Sheet bằng một file JSON gia phả (dùng để nạp ban đầu
// hoặc nhập hàng loạt). Bảng phụ (Quy, GiaoDich, BaiDang, KhenThuong) trên Sheet được giữ nguyên.
//
//   node tools/day-len-sheet.js du-lieu.json
//
// Khóa ghi (KHOA_GHI) nhập ẩn từ bàn phím, hoặc lấy từ biến môi trường KHOA_GHI. Không lưu ở đâu.
// Mã thành viên được chuẩn hóa trước khi gửi. Sheet đổi phiên bản giữa chừng thì Apps Script từ chối.
const fs = require('fs');
const path = require('path');
const S = require('../dong-bo-sheet.js');
const { chuanHoaMa } = require('../ma-thanh-vien.js');

global.window = global.window || {};
require('../cau-hinh.js');
const URL = String((window.GIA_PHA_CONFIG || {}).sheetUrl || '').trim();

const tenFile = process.argv[2];
if (!tenFile) {
  console.error('Cần đường dẫn file JSON. VD: node tools/day-len-sheet.js du-lieu.json');
  process.exit(2);
}
if (!URL) {
  console.error('Chưa có sheetUrl trong cau-hinh.js');
  process.exit(2);
}

function hoiKhoa() {
  return new Promise(resolve => {
    const stdin = process.stdin;
    process.stdout.write('Nhập KHOA_GHI (ẩn): ');
    let s = '';
    if (stdin.setRawMode) stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    stdin.on('data', function nhan(ch) {
      if (ch === '\r' || ch === '\n' || ch === '\u0004') {
        if (stdin.setRawMode) stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener('data', nhan);
        process.stdout.write('\n');
        resolve(s);
      } else if (ch === '\u0003') {
        process.exit(1);
      } else if (ch === '\u007f') {
        s = s.slice(0, -1);
      } else {
        s += ch;
      }
    });
  });
}

(async () => {
  const giaPha = JSON.parse(fs.readFileSync(path.resolve(tenFile), 'utf8'));
  if (!giaPha || !giaPha.cuTo) throw new Error('File thiếu mục "cuTo"');
  chuanHoaMa(giaPha.cuTo);

  const hienTai = await S.docTuSheet(URL);
  console.log('Sheet đang ở phiên bản ' + hienTai.phienBan + (hienTai.rong ? ' (trống).' : '.'));
  const khoa = String(process.env.KHOA_GHI || await hoiKhoa()).trim();
  // bangPhu null → không gửi bảng phụ, Apps Script giữ nguyên các trang đó
  const kq = await S.ghiLenSheet(URL, khoa, hienTai.phienBan, giaPha, null);
  if (!kq.ok) throw new Error(kq.loi + (kq.thongBao ? ' — ' + kq.thongBao : ''));
  console.log('Đã ghi. Phiên bản mới: ' + kq.phienBan);
})().catch(e => {
  console.error('Lỗi: ' + e.message);
  process.exit(1);
});
