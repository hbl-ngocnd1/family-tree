/**
 * @OnlyCurrentDoc
 */
// ↑ Chỉ xin quyền với đúng Google Sheet chứa script này, không đụng tới file khác trong Drive.
/**
 * GIA PHẢ SỐ — cầu nối Google Sheet (Google Apps Script, dán vào Tiện ích mở rộng → Apps Script của Sheet)
 *
 * Sheet "ThanhVien": dòng 1 là tên cột, mỗi dòng sau là 1 người (xem dong-bo-sheet.js).
 * Sheet "ThongTin":  cột A khóa, cột B giá trị (dongHo, chiNhanh…, phienBan).
 *
 * GET  …/exec  → đọc toàn bộ dữ liệu (ai có link đều đọc được).
 * POST …/exec  → ghi đè toàn bộ dữ liệu; cần đúng KHOA_GHI (Cài đặt dự án → Thuộc tính tập lệnh)
 *               và phienBanGoc phải bằng phiên bản hiện tại (chống ghi đè thay đổi của người khác).
 * Sửa tay trên Sheet cũng làm tăng phienBan (hàm onEdit), nên app biết dữ liệu đã đổi.
 */
const SHEET_TV = 'ThanhVien';
const SHEET_TT = 'ThongTin';

function doGet() {
  const ss = SpreadsheetApp.getActive();
  const tv = layHoacTaoSheet_(ss, SHEET_TV);
  const values = tv.getLastRow() > 0 ? tv.getDataRange().getDisplayValues() : [];
  return traVe_({
    ok: true,
    phienBan: Number(docThongTin_(ss).phienBan || 0),
    thongTin: docThongTin_(ss),
    cot: values[0] || [],
    dong: values.slice(1)
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return traVe_({ ok: false, loi: 'BAN', thongBao: 'Đang có người khác lưu, thử lại sau.' });
  try {
    const body = JSON.parse(e.postData.contents);
    const khoa = PropertiesService.getScriptProperties().getProperty('KHOA_GHI');
    if (!khoa) return traVe_({ ok: false, loi: 'CHUA_CAU_HINH', thongBao: 'Chưa đặt KHOA_GHI trong Thuộc tính tập lệnh.' });
    if (body.khoa !== khoa) return traVe_({ ok: false, loi: 'SAI_KHOA', thongBao: 'Khóa ghi không đúng.' });

    const ss = SpreadsheetApp.getActive();
    const hienTai = Number(docThongTin_(ss).phienBan || 0);
    if (Number(body.phienBanGoc || 0) !== hienTai) {
      return traVe_({ ok: false, loi: 'XUNG_DOT', phienBan: hienTai, thongBao: 'Sheet đã có thay đổi mới hơn.' });
    }
    if (!body.cot || body.cot.indexOf('ma') < 0 || !body.dong || !body.dong.length) {
      return traVe_({ ok: false, loi: 'DU_LIEU_RONG', thongBao: 'Không có dữ liệu để ghi.' });
    }
    const loiDuLieu = kiemTraDuLieu_(body);
    if (loiDuLieu) return traVe_({ ok: false, loi: 'DU_LIEU_KHONG_HOP_LE', thongBao: loiDuLieu });

    // Ghi bảng ThanhVien: định dạng văn bản thuần để Sheet không tự đổi "02/05/1996" thành ngày tháng
    const tv = layHoacTaoSheet_(ss, SHEET_TV);
    const rows = [body.cot].concat(body.dong);
    tv.clearContents();
    const range = tv.getRange(1, 1, rows.length, body.cot.length);
    range.setNumberFormat('@');
    range.setValues(rows.map(r => body.cot.map((_, j) => (r[j] === undefined || r[j] === null ? '' : String(r[j])))));
    tv.setFrozenRows(1);
    tv.getRange(1, 1, 1, body.cot.length).setFontWeight('bold');

    const moi = hienTai + 1;
    const tt = Object.assign({}, body.thongTin || {}, { phienBan: String(moi), capNhatLuc: new Date().toISOString() });
    ghiThongTin_(ss, tt);
    return traVe_({ ok: true, phienBan: moi });
  } catch (err) {
    return traVe_({ ok: false, loi: 'LOI', thongBao: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Sửa tay trên Sheet → tăng phiên bản để app đang mở biết mà tải lại, không ghi đè mất
function onEdit(e) {
  const ten = e && e.range && e.range.getSheet().getName();
  if (ten !== SHEET_TV && ten !== SHEET_TT) return;
  const ss = e.source;
  if (ten === SHEET_TT && String(ss.getSheetByName(SHEET_TT).getRange(e.range.getRow(), 1).getValue()) === 'phienBan') return;
  const tt = docThongTin_(ss);
  tt.phienBan = String(Number(tt.phienBan || 0) + 1);
  tt.capNhatLuc = new Date().toISOString();
  ghiThongTin_(ss, tt);
}

// Giới hạn kích thước & chặn công thức: ô bắt đầu bằng "=" có thể bị Sheet hiểu là công thức
// (VD =IMPORTDATA("…") gửi dữ liệu ra ngoài khi ai đó mở Sheet), nên từ chối thay vì ghi.
const GIOI_HAN_DONG = 5000;
const GIOI_HAN_COT = 60;
const GIOI_HAN_O = 2000;
function kiemTraDuLieu_(body) {
  if (!Array.isArray(body.cot) || !Array.isArray(body.dong)) return 'Sai định dạng dữ liệu.';
  if (body.dong.length > GIOI_HAN_DONG) return 'Quá ' + GIOI_HAN_DONG + ' dòng.';
  if (body.cot.length > GIOI_HAN_COT) return 'Quá ' + GIOI_HAN_COT + ' cột.';
  const tatCa = [body.cot].concat(body.dong);
  const tt = body.thongTin || {};
  Object.keys(tt).forEach(k => tatCa.push([k, tt[k]]));
  for (let i = 0; i < tatCa.length; i++) {
    const r = tatCa[i];
    if (!Array.isArray(r)) return 'Dòng ' + i + ' sai định dạng.';
    for (let j = 0; j < r.length; j++) {
      const v = r[j] === undefined || r[j] === null ? '' : String(r[j]);
      if (v.length > GIOI_HAN_O) return 'Ô quá dài ở dòng ' + i + '.';
      if (/^\s*=/.test(v)) return 'Không cho phép nội dung bắt đầu bằng "=" (dòng ' + i + ', cột ' + (j + 1) + ').';
    }
  }
  return null;
}

function docThongTin_(ss) {
  const sh = layHoacTaoSheet_(ss, SHEET_TT);
  const kq = {};
  if (sh.getLastRow() === 0) return kq;
  sh.getRange(1, 1, sh.getLastRow(), 2).getDisplayValues().forEach(r => {
    if (r[0]) kq[String(r[0]).trim()] = r[1];
  });
  return kq;
}

function ghiThongTin_(ss, tt) {
  const sh = layHoacTaoSheet_(ss, SHEET_TT);
  const rows = Object.keys(tt).map(k => [k, String(tt[k])]);
  sh.clearContents();
  const range = sh.getRange(1, 1, rows.length, 2);
  range.setNumberFormat('@');
  range.setValues(rows);
}

function layHoacTaoSheet_(ss, ten) {
  return ss.getSheetByName(ten) || ss.insertSheet(ten);
}

function traVe_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
