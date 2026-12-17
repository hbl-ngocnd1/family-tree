/**
 * @OnlyCurrentDoc
 */
// ↑ Chỉ xin quyền với đúng Google Sheet chứa script này, không đụng tới file khác trong Drive.
/**
 * GIA PHẢ SỐ — cầu nối Google Sheet (Google Apps Script, dán vào Tiện ích mở rộng → Apps Script của Sheet)
 *
 * Sheet "ThanhVien": dòng 1 là tên cột, mỗi dòng sau là 1 người (xem dong-bo-sheet.js).
 * Sheet "ThongTin":  cột A khóa, cột B giá trị (dongHo, chiNhanh…, phienBan).
 * Bảng phụ (BANG_PHU): Quy, GiaoDich, BaiDang, KhenThuong — dòng 1 tên cột, mỗi dòng sau 1 bản ghi.
 *
 * GET  …/exec  → đọc toàn bộ dữ liệu (ai có link đều đọc được).
 * POST …/exec  → ghi đè toàn bộ dữ liệu; cần đúng KHOA_GHI (Cài đặt dự án → Thuộc tính tập lệnh)
 *               và phienBanGoc phải bằng phiên bản hiện tại (chống ghi đè thay đổi của người khác).
 * Sửa tay trên Sheet cũng làm tăng phienBan (hàm onEdit), nên app biết dữ liệu đã đổi.
 */
const SHEET_TV = 'ThanhVien';
const SHEET_TT = 'ThongTin';
const BANG_PHU = ['Quy', 'GiaoDich', 'BaiDang', 'KhenThuong'];

function doGet() {
  const ss = SpreadsheetApp.getActive();
  const tv = docBang_(ss.getSheetByName(SHEET_TV)) || { cot: [], dong: [] };
  // Bảng phụ chưa có trang tính → không trả về (app dùng giá trị mặc định)
  const bang = {};
  BANG_PHU.forEach(ten => {
    const b = docBang_(ss.getSheetByName(ten));
    if (b) bang[ten] = b;
  });
  return traVe_({
    ok: true,
    phienBan: Number(docThongTin_(ss).phienBan || 0),
    thongTin: docThongTin_(ss),
    cot: tv.cot,
    dong: tv.dong,
    bang: bang
  });
}

function docBang_(sh) {
  if (!sh || sh.getLastRow() === 0) return null;
  const values = sh.getDataRange().getDisplayValues();
  return { cot: values[0], dong: values.slice(1) };
}

// Ghi đè 1 trang tính: dòng 1 tên cột (in đậm, cố định), định dạng văn bản thuần
// để Sheet không tự đổi "02/05/1996" thành ngày tháng
function ghiBang_(ss, ten, cot, dong) {
  const sh = layHoacTaoSheet_(ss, ten);
  const rows = [cot].concat(dong);
  sh.clearContents();
  const range = sh.getRange(1, 1, rows.length, cot.length);
  range.setNumberFormat('@');
  range.setValues(rows.map(r => cot.map((_, j) => (r[j] === undefined || r[j] === null ? '' : String(r[j])))));
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, cot.length).setFontWeight('bold');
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
    const bang = body.bang || {};
    const loiDuLieu = kiemTraDuLieu_(body) || BANG_PHU.reduce((loi, ten) => {
      if (loi || !bang[ten]) return loi;
      if (!Array.isArray(bang[ten].cot) || !bang[ten].cot.length) return 'Bảng ' + ten + ' thiếu tên cột.';
      const l = kiemTraBang_(bang[ten].cot, bang[ten].dong);
      return l ? 'Bảng ' + ten + ': ' + l : null;
    }, null);
    if (loiDuLieu) return traVe_({ ok: false, loi: 'DU_LIEU_KHONG_HOP_LE', thongBao: loiDuLieu });

    ghiBang_(ss, SHEET_TV, body.cot, body.dong);
    BANG_PHU.forEach(ten => {
      if (bang[ten]) ghiBang_(ss, ten, bang[ten].cot, bang[ten].dong || []);
    });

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
  if (ten !== SHEET_TV && ten !== SHEET_TT && BANG_PHU.indexOf(ten) < 0) return;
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
const GIOI_HAN_O = 20000;
function kiemTraDuLieu_(body) {
  const tt = body.thongTin || {};
  return kiemTraBang_(body.cot, body.dong) || kiemTraBang_(['khoa', 'giaTri'], Object.keys(tt).map(k => [k, tt[k]]));
}

function kiemTraBang_(cot, dong) {
  if (!Array.isArray(cot) || !Array.isArray(dong || [])) return 'Sai định dạng dữ liệu.';
  dong = dong || [];
  if (dong.length > GIOI_HAN_DONG) return 'Quá ' + GIOI_HAN_DONG + ' dòng.';
  if (cot.length > GIOI_HAN_COT) return 'Quá ' + GIOI_HAN_COT + ' cột.';
  const tatCa = [cot].concat(dong);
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
