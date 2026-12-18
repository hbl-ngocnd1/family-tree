#!/usr/bin/env node
// Kiểm tra / đánh lại mã thành viên trong một file JSON gia phả theo quy tắc ở ma-thanh-vien.js
// (dữ liệu thật nằm trên Google Sheet; file JSON chỉ dùng để nạp ban đầu, không đưa vào git)
//
//   node tools/chuan-hoa-ma.js du-lieu.json         # chỉ kiểm tra, báo mã sai (exit 1 nếu có)
//   node tools/chuan-hoa-ma.js --ghi du-lieu.json   # đánh lại mã và ghi đè file
const fs = require('fs');
const path = require('path');
const { chuanHoaMa, kiemTraMa } = require('../ma-thanh-vien.js');

const args = process.argv.slice(2);
const ghi = args.includes('--ghi');
const tenFile = args.find(a => !a.startsWith('--'));
if (!tenFile) {
  console.error('Cần đường dẫn file JSON. VD: node tools/chuan-hoa-ma.js du-lieu.json');
  process.exit(2);
}
const file = path.resolve(tenFile);

const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const loi = kiemTraMa(data.cuTo);

if (!loi.length) {
  console.log('✓ Tất cả mã trong ' + path.basename(file) + ' đã đúng quy tắc.');
  process.exit(0);
}

loi.forEach(x => console.log('  ' + String(x.maHienTai).padEnd(14) + ' → ' + x.maDung.padEnd(16) + x.hoTen));
console.log(loi.length + ' mã chưa đúng quy tắc.');

if (!ghi) {
  console.log('Chạy lại với --ghi để đánh lại mã.');
  process.exit(1);
}
chuanHoaMa(data.cuTo);
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log('✓ Đã đánh lại mã và ghi ' + path.basename(file) + '.');
