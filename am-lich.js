// =============================================================================
// ÂM LỊCH VIỆT NAM — đổi ngày dương ⇄ âm (thuật toán Hồ Ngọc Đức, múi giờ UTC+7)
// và tính số ngày còn tới ngày giỗ (ngày giỗ ghi theo âm lịch "dd/mm").
// Dùng chung cho trình duyệt (window.AmLich) và Node (require).
// =============================================================================
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.AmLich = api;
})(typeof window !== 'undefined' ? window : null, function () {
  const MUI_GIO = 7;
  const INT = Math.floor;

  function jdFromDate(dd, mm, yy) {
    const a = INT((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (jd < 2299161) jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    return jd;
  }

  function jdToDate(jd) {
    let b, c;
    if (jd > 2299160) {
      const a = jd + 32044;
      b = INT((4 * a + 3) / 146097);
      c = a - INT((b * 146097) / 4);
    } else {
      b = 0;
      c = jd + 32082;
    }
    const d = INT((4 * c + 3) / 1461);
    const e = c - INT((1461 * d) / 4);
    const m = INT((5 * e + 2) / 153);
    return [e - INT((153 * m + 2) / 5) + 1, m + 3 - 12 * INT(m / 10), b * 100 + d - 4800 + INT(m / 10)];
  }

  function newMoon(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180;
    let jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    const deltat = T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return jd1 + C1 - deltat;
  }

  function sunLongitude(jdn) {
    const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = Math.PI / 180;
    const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) * dr;
    L = L - Math.PI * 2 * INT(L / (Math.PI * 2));
    return L;
  }

  const getSunLongitude = (dayNumber, tz) => INT(sunLongitude(dayNumber - 0.5 - tz / 24) / Math.PI * 6);
  const getNewMoonDay = (k, tz) => INT(newMoon(k) + 0.5 + tz / 24);

  function getLunarMonth11(yy, tz) {
    const off = jdFromDate(31, 12, yy) - 2415021;
    const k = INT(off / 29.530588853);
    let nm = getNewMoonDay(k, tz);
    if (getSunLongitude(nm, tz) >= 9) nm = getNewMoonDay(k - 1, tz);
    return nm;
  }

  function getLeapMonthOffset(a11, tz) {
    const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last, i = 1;
    let arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
    do {
      last = arc;
      i++;
      arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
    } while (arc !== last && i < 14);
    return i - 1;
  }

  // Dương → Âm: { ngay, thang, nam, nhuan }
  function duongSangAm(dd, mm, yy) {
    const tz = MUI_GIO;
    const dayNumber = jdFromDate(dd, mm, yy);
    const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
    let monthStart = getNewMoonDay(k + 1, tz);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k, tz);
    let a11 = getLunarMonth11(yy, tz);
    let b11 = a11;
    let nam;
    if (a11 >= monthStart) {
      nam = yy;
      a11 = getLunarMonth11(yy - 1, tz);
    } else {
      nam = yy + 1;
      b11 = getLunarMonth11(yy + 1, tz);
    }
    const ngay = dayNumber - monthStart + 1;
    const diff = INT((monthStart - a11) / 29);
    let nhuan = false;
    let thang = diff + 11;
    if (b11 - a11 > 365) {
      const leapMonthDiff = getLeapMonthOffset(a11, tz);
      if (diff >= leapMonthDiff) {
        thang = diff + 10;
        if (diff === leapMonthDiff) nhuan = true;
      }
    }
    if (thang > 12) thang -= 12;
    if (thang >= 11 && diff < 4) nam -= 1;
    return { ngay, thang, nam, nhuan };
  }

  // Ngày giỗ âm lịch "dd/mm" (hoặc "d/m") → { ngay, thang } ; không đọc được → null
  function docNgayGio(chuoi) {
    const m = String(chuoi || '').trim().match(/^(\d{1,2})\/(\d{1,2})$/);
    if (!m) return null;
    const ngay = +m[1], thang = +m[2];
    if (ngay < 1 || ngay > 30 || thang < 1 || thang > 12) return null;
    return { ngay, thang };
  }

  // Lịch âm của `soNgay` ngày kể từ `homNay` (Date): [{ cachHomNay, ngay, thang, nhuan, cuoiThang }]
  function lichSapToi(homNay, soNgay) {
    const goc = jdFromDate(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
    const kq = [];
    for (let i = 0; i <= soNgay; i++) {
      const d = jdToDate(goc + i);
      const am = duongSangAm(d[0], d[1], d[2]);
      const d2 = jdToDate(goc + i + 1);
      am.cuoiThang = duongSangAm(d2[0], d2[1], d2[2]).ngay === 1;
      am.cachHomNay = i;
      kq.push(am);
    }
    return kq;
  }

  // Số ngày còn tới ngày giỗ (0 = hôm nay) trong `soNgay` ngày tới; ngoài khoảng → -1.
  // Tháng nhuận không tính (giỗ làm theo tháng thường). Giỗ ngày 30 mà tháng chỉ có 29 ngày → làm ngày 29.
  function soNgayDenGio(ngayGio, lich) {
    const g = typeof ngayGio === 'string' ? docNgayGio(ngayGio) : ngayGio;
    if (!g) return -1;
    for (let i = 0; i < lich.length; i++) {
      const am = lich[i];
      if (am.nhuan || am.thang !== g.thang) continue;
      if (am.ngay === g.ngay || (g.ngay === 30 && am.ngay === 29 && am.cuoiThang)) return am.cachHomNay;
    }
    return -1;
  }

  return { duongSangAm, docNgayGio, lichSapToi, soNgayDenGio, jdFromDate, jdToDate };
});
