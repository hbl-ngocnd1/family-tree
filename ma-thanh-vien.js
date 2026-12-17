// =============================================================================
// QUY TẮC MÃ THÀNH VIÊN — MÃ THEO ĐƯỜNG DẪN PHẢ HỆ (nguồn quy tắc duy nhất)
//
//   Cụ Thủy tổ ............................ "1"
//   Con thứ k (đếm từ 1) của người có mã X .. X + "." + k      VD: "1.2.3"
//   Vợ/chồng thứ i (đếm từ 1) của mã X ..... X + "-V" + i     VD: "1.2.3-V1"
//
//   - Số đoạn ngăn bởi dấu "." = số Đời (VD "1.4.2.7" là Đời 4).
//   - Thứ tự k là vị trí trong mảng "con" (mảng luôn được sắp theo "thuBac").
//   - Mã được suy ra hoàn toàn từ vị trí trong cây: thêm / xóa / đổi thứ bậc
//     anh em thì gọi chuanHoaMa() để đánh lại mã cho cả nhánh liên quan.
//
// Dùng chung cho trình duyệt (window.GiaPhaMa, nạp trước app.js) và Node
// (require('./ma-thanh-vien.js'), xem tools/chuan-hoa-ma.js).
// =============================================================================
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.GiaPhaMa = api;
})(typeof window !== 'undefined' ? window : null, function () {
  const MA_CU_TO = '1';

  function danhSachVoChong(nguoi) {
    if (!nguoi || !nguoi.voChong) return [];
    return Array.isArray(nguoi.voChong) ? nguoi.voChong : [nguoi.voChong];
  }

  // chiSo: vị trí trong mảng (đếm từ 0)
  function maCon(maCha, chiSo) {
    return maCha + '.' + (chiSo + 1);
  }

  function maVoChong(maNguoi, chiSo) {
    return maNguoi + '-V' + (chiSo + 1);
  }

  // Trả về số Đời của một mã (vợ/chồng cùng đời với người tương ứng); 0 nếu sai quy tắc.
  function doiCuaMa(ma) {
    if (!laMaHopLe(ma)) return 0;
    return String(ma).replace(/-V\d+$/, '').split('.').length;
  }

  function laMaHopLe(ma) {
    return typeof ma === 'string' && /^1(\.[1-9]\d*)*(-V[1-9]\d*)?$/.test(ma);
  }

  // Đánh lại mã cho toàn bộ cây (sửa trực tiếp trên cuTo).
  // Trả về bảng { maCu: maMoi } cho MỌI thành viên, để cập nhật các khóa đang
  // dùng trong state (người đang chọn, nhánh đang thu gọn, bộ lọc nhánh…).
  // Thành viên chưa có mã được gán khóa tạm theo đường dẫn giống app.js
  // ('root', 'root_0', 'root_0_vc_0'…).
  function chuanHoaMa(cuTo) {
    const bangDoi = {};
    const duyet = (nguoi, maMoi, duongDan) => {
      bangDoi[nguoi.ma || duongDan] = maMoi;
      nguoi.ma = maMoi;
      danhSachVoChong(nguoi).forEach((vc, i) => {
        const maVcMoi = maVoChong(maMoi, i);
        bangDoi[vc.ma || (duongDan + '_vc_' + i)] = maVcMoi;
        vc.ma = maVcMoi;
      });
      (nguoi.con || []).forEach((con, i) => duyet(con, maCon(maMoi, i), duongDan + '_' + i));
    };
    if (cuTo) duyet(cuTo, MA_CU_TO, 'root');
    return bangDoi;
  }

  // Liệt kê các mã chưa đúng quy tắc (không sửa dữ liệu).
  function kiemTraMa(cuTo) {
    const loi = [];
    const duyet = (nguoi, maDung) => {
      if (nguoi.ma !== maDung) loi.push({ hoTen: nguoi.hoTen, maHienTai: nguoi.ma, maDung });
      danhSachVoChong(nguoi).forEach((vc, i) => {
        const maVcDung = maVoChong(maDung, i);
        if (vc.ma !== maVcDung) loi.push({ hoTen: vc.hoTen, maHienTai: vc.ma, maDung: maVcDung });
      });
      (nguoi.con || []).forEach((con, i) => duyet(con, maCon(maDung, i)));
    };
    if (cuTo) duyet(cuTo, MA_CU_TO);
    return loi;
  }

  return { MA_CU_TO, maCon, maVoChong, doiCuaMa, laMaHopLe, chuanHoaMa, kiemTraMa, danhSachVoChong };
});
