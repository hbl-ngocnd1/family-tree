// =============================================================================
// ĐỒNG BỘ GOOGLE SHEET — chuyển cây gia phả ⇄ bảng, đọc/ghi qua Google Apps Script
//
// Bảng "ThanhVien": mỗi dòng 1 người (kể cả vợ/chồng), dòng đầu là tên cột.
//   - Cây được dựng lại hoàn toàn từ cột "ma" (quy tắc trong ma-thanh-vien.js):
//     "1.2.3" là con thứ 3 của "1.2"; "1.2.3-V1" là vợ/chồng thứ 1 của "1.2.3".
//   - Trường lồng nhau được trải phẳng bằng dấu chấm: hauSu.ngayMat, lienHe.soDienThoai…
//   - Ô trống = không có trường đó. Cột lạ (thêm tay trên Sheet) vẫn được giữ.
// Bảng "ThongTin": cột A là khóa, cột B là giá trị (dongHo, chiNhanh… và phienBan).
//
// Các bảng phụ (BANG_PHU): Quy, GiaoDich, BaiDang, KhenThuong — mỗi dòng 1 bản ghi, dòng đầu là tên cột.
//
// Giao thức với Apps Script (google-apps-script/Code.gs):
//   GET  <url>  → { ok, phienBan, thongTin, cot, dong, bang: { Quy: {cot,dong}, … } }
//   POST <url>  body { khoa, phienBanGoc, thongTin, cot, dong, bang } → { ok, phienBan } | { ok:false, loi }
//
// Dùng chung cho trình duyệt (window.GiaPhaSheet) và Node (require).
// =============================================================================
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.GiaPhaSheet = api;
})(typeof window !== 'undefined' ? window : null, function () {
  // Cột hiện trước, theo thứ tự này; cột khác xếp sau theo bảng chữ cái
  const COT_UU_TIEN = [
    'ma', 'hoTen', 'tenGoiKhac', 'gioiTinh', 'thuBac', 'namSinh',
    'hauSu.ngayMat', 'hauSu.namMat', 'hauSu.ngayGio', 'hauSu.ngayGioAmLich',
    'chi', 'vaiVe', 'ghiChu'
  ];
  // Trường số: ô chỉ gồm chữ số thì đổi lại thành số (ô khác giữ nguyên chữ, VD "1933?")
  const COT_SO = { thuBac: 1, namSinh: 1, 'hauSu.namMat': 1, 'lienHe.dongQuy2026': 1 };
  const THONG_TIN_BO_QUA = { cuTo: 1 };

  // Bảng phụ: tên trang tính → cột (theo thứ tự) và cột kiểu số
  const BANG_PHU = {
    Quy: { cot: ['ma', 'ten', 'mucDich'], so: [] },
    GiaoDich: { cot: ['id', 'ngay', 'quy', 'loai', 'soTien', 'noiDung', 'nguoi'], so: ['soTien'] },
    BaiDang: { cot: ['id', 'ngay', 'loai', 'tieuDe', 'noiDung', 'tacGia', 'chiaBuon'], so: [] },
    KhenThuong: { cot: ['id', 'ngay', 'ten', 'doi', 'nhanh', 'thanhTich', 'soTien', 'trangThai'], so: ['soTien', 'doi'] }
  };
  // Khóa hệ thống do Apps Script tự ghi trong bảng ThongTin, không thuộc dữ liệu gia phả
  const THONG_TIN_HE_THONG = { phienBan: 1, capNhatLuc: 1 };

  function danhSachVoChong(n) {
    if (!n || !n.voChong) return [];
    return Array.isArray(n.voChong) ? n.voChong : [n.voChong];
  }

  function traiPhang(obj, tienTo, kq) {
    Object.keys(obj).forEach(k => {
      if (k === 'con' || k === 'voChong') return;
      const v = obj[k];
      if (v === undefined || v === null || v === '') return;
      if (typeof v === 'object' && !Array.isArray(v)) traiPhang(v, tienTo + k + '.', kq);
      else kq[tienTo + k] = Array.isArray(v) ? JSON.stringify(v) : String(v);
    });
    return kq;
  }

  // Tên cột lấy từ Sheet: chặn các khóa đặc biệt để không ghi được vào Object.prototype (prototype pollution)
  const KHOA_CAM_LIST = ['__proto__', 'constructor', 'prototype'];
  function cotHopLe(duongDan) {
    return duongDan.split('.').every(p => p !== '' && KHOA_CAM_LIST.indexOf(p) < 0);
  }

  function datGiaTri(obj, duongDan, chuoi) {
    if (!cotHopLe(duongDan)) return;
    const parts = duongDan.split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!Object.prototype.hasOwnProperty.call(cur, parts[i]) || !cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    let v = chuoi;
    if (COT_SO[duongDan] && /^(0|[1-9]\d*)$/.test(chuoi)) v = parseInt(chuoi, 10);
    else if (/^\[.*\]$/.test(chuoi)) { try { v = JSON.parse(chuoi); } catch (e) {} }
    cur[parts[parts.length - 1]] = v;
  }

  // Cây → bảng
  function cayThanhBang(giaPha) {
    const dongObj = [];
    const duyet = n => {
      dongObj.push(traiPhang(n, '', {}));
      danhSachVoChong(n).forEach(vc => dongObj.push(traiPhang(vc, '', {})));
      (n.con || []).forEach(duyet);
    };
    duyet(giaPha.cuTo);

    const coCot = {};
    dongObj.forEach(o => Object.keys(o).forEach(k => { coCot[k] = 1; }));
    const cot = COT_UU_TIEN.filter(k => k === 'ma' || coCot[k])
      .concat(Object.keys(coCot).filter(k => COT_UU_TIEN.indexOf(k) < 0).sort());
    const dong = dongObj.map(o => cot.map(k => (o[k] === undefined ? '' : o[k])));

    const thongTin = {};
    Object.keys(giaPha).forEach(k => {
      if (!THONG_TIN_BO_QUA[k] && !THONG_TIN_HE_THONG[k] && typeof giaPha[k] !== 'object') thongTin[k] = String(giaPha[k]);
    });
    return { thongTin, cot, dong };
  }

  // So sánh mã theo từng đoạn số: "1.2.10" đứng sau "1.2.9"
  function soSanhMa(a, b) {
    const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
    for (let i = 0; i < Math.min(pa.length, pb.length); i++) if (pa[i] !== pb[i]) return pa[i] - pb[i];
    return pa.length - pb.length;
  }

  // Bảng → cây. Trả về { giaPha, canhBao: [...] }
  function bangThanhCay(bang) {
    const cot = (bang.cot || []).map(c => String(c).trim());
    const iMa = cot.indexOf('ma');
    if (iMa < 0) throw new Error('Bảng ThanhVien thiếu cột "ma".');
    const canhBao = [];
    const nguoi = {}, voChong = {};
    (bang.dong || []).forEach((row, i) => {
      const ma = String(row[iMa] || '').trim();
      if (!ma) return;
      const o = {};
      cot.forEach((k, j) => {
        const v = row[j] === undefined || row[j] === null ? '' : String(row[j]).trim();
        if (k && v !== '') datGiaTri(o, k, v);
      });
      o.ma = ma;
      const m = ma.match(/^(.+)-V(\d+)$/);
      if (m) (voChong[m[1]] = voChong[m[1]] || []).push({ thuTu: +m[2], o });
      else if (nguoi[ma]) canhBao.push('Mã "' + ma + '" bị trùng (dòng ' + (i + 2) + '), bỏ qua dòng sau.');
      else nguoi[ma] = o;
    });

    const dsMa = Object.keys(nguoi).sort(soSanhMa);
    if (!nguoi['1']) throw new Error('Bảng ThanhVien thiếu Cụ Thủy tổ (mã "1").');
    dsMa.forEach(ma => {
      const vcs = (voChong[ma] || []).sort((a, b) => a.thuTu - b.thuTu).map(x => x.o);
      if (vcs.length) nguoi[ma].voChong = vcs.length === 1 ? vcs[0] : vcs;
      if (ma === '1') return;
      const maCha = ma.slice(0, ma.lastIndexOf('.'));
      const cha = nguoi[maCha];
      if (!cha) { canhBao.push('Không thấy cha/mẹ "' + maCha + '" của mã "' + ma + '", bỏ qua.'); return; }
      (cha.con = cha.con || []).push(nguoi[ma]);
    });
    Object.keys(voChong).forEach(ma => {
      if (!nguoi[ma]) canhBao.push('Vợ/chồng "' + ma + '-V…" không có người tương ứng, bỏ qua.');
    });

    const giaPha = {};
    Object.keys(bang.thongTin || {}).forEach(k => {
      if (!THONG_TIN_HE_THONG[k] && cotHopLe(k) && k !== 'cuTo' && bang.thongTin[k] !== '') giaPha[k] = bang.thongTin[k];
    });
    giaPha.cuTo = nguoi['1'];
    return { giaPha, canhBao };
  }

  // Bảng phụ: {cot, dong} → [{…}] (bỏ dòng trống; cột lạ trên Sheet vẫn giữ)
  function bangThanhDs(bang, cotSo) {
    const cot = ((bang && bang.cot) || []).map(c => String(c).trim());
    const so = {};
    (cotSo || []).forEach(k => { so[k] = 1; });
    const ds = [];
    ((bang && bang.dong) || []).forEach(row => {
      const o = {};
      let coGiaTri = false;
      cot.forEach((k, j) => {
        if (!k || !cotHopLe(k) || k.indexOf('.') >= 0) return;
        const v = row[j] === undefined || row[j] === null ? '' : String(row[j]);
        if (v.trim() === '') return;
        coGiaTri = true;
        o[k] = so[k] && /^-?\d+$/.test(v.trim()) ? parseInt(v.trim(), 10) : v;
      });
      if (coGiaTri) ds.push(o);
    });
    return ds;
  }

  // [{…}] → {cot, dong}: cột chuẩn trước, cột lạ (nếu có) sau
  function dsThanhBang(ds, cotChuan) {
    const them = [];
    (ds || []).forEach(o => Object.keys(o).forEach(k => {
      if (cotChuan.indexOf(k) < 0 && them.indexOf(k) < 0 && cotHopLe(k)) them.push(k);
    }));
    const cot = cotChuan.concat(them.sort());
    return { cot, dong: (ds || []).map(o => cot.map(k => (o[k] === undefined || o[k] === null ? '' : String(o[k])))) };
  }

  // Trang tính chưa có trên Sheet → null (để app dùng giá trị mặc định, VD 3 quỹ ban đầu)
  function docBangPhu(bang) {
    const kq = {};
    Object.keys(BANG_PHU).forEach(ten => {
      const b = bang && bang[ten];
      kq[ten] = b && b.cot && b.cot.length ? bangThanhDs(b, BANG_PHU[ten].so) : null;
    });
    return kq;
  }

  function ghiBangPhu(bangPhu) {
    const kq = {};
    Object.keys(BANG_PHU).forEach(ten => {
      if (bangPhu && Array.isArray(bangPhu[ten])) kq[ten] = dsThanhBang(bangPhu[ten], BANG_PHU[ten].cot);
    });
    return kq;
  }

  function docTuSheet(url) {
    return fetch(url, { cache: 'no-store' })
      .then(res => { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
      .then(kq => {
        if (!kq || !kq.ok) throw new Error((kq && kq.loi) || 'Phản hồi không hợp lệ');
        const rong = !kq.dong || !kq.dong.length;
        const chuyen = rong ? { giaPha: null, canhBao: [] } : bangThanhCay(kq);
        return { giaPha: chuyen.giaPha, canhBao: chuyen.canhBao, phienBan: kq.phienBan || 0, rong, bangPhu: docBangPhu(kq.bang) };
      });
  }

  // Content-Type text/plain để trình duyệt không gửi preflight (Apps Script không trả lời OPTIONS)
  function ghiLenSheet(url, khoa, phienBanGoc, giaPha, bangPhu) {
    const body = Object.assign({ khoa, phienBanGoc }, cayThanhBang(giaPha), { bang: ghiBangPhu(bangPhu) });
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    }).then(res => { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); });
  }

  return { cayThanhBang, bangThanhCay, docTuSheet, ghiLenSheet, bangThanhDs, dsThanhBang, docBangPhu, ghiBangPhu, BANG_PHU, COT_UU_TIEN };
});
