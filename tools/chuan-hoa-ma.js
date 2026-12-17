#!/usr/bin/env node
// Kiểm tra / đánh lại mã thành viên trong gia-pha.json theo quy tắc ở ma-thanh-vien.js
//
//   node tools/chuan-hoa-ma.js            # chỉ kiểm tra, báo mã sai (exit 1 nếu có)
//   node tools/chuan-hoa-ma.js --ghi      # đánh lại mã và ghi đè gia-pha.json
//   node tools/chuan-hoa-ma.js --ghi duong/dan/khac.json
const fs = require('fs');
const path = require('path');
const { chuanHoaMa, kiemTraMa } = require('../ma-thanh-vien.js');

const args = process.argv.slice(2);
const ghi = args.includes('--ghi');
const file = path.resolve(args.find(a => !a.startsWith('--')) || path.join(__dirname, '..', 'gia-pha.json'));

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
