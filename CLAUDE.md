# Gia Phả Số — ghi chú dự án

## Quy tắc mã thành viên (`ma`)

Mã theo **đường dẫn phả hệ**. Nguồn quy tắc duy nhất: `ma-thanh-vien.js` (trình duyệt: `window.GiaPhaMa`, Node: `require`).

| Ai | Mã | Ví dụ |
|---|---|---|
| Cụ Thủy tổ | `1` | `1` |
| Con thứ k (đếm từ 1) của X | `X.k` | `1.2.3` |
| Vợ/chồng thứ i của X | `X-Vi` | `1.2.3-V1` |

- Số đoạn ngăn bởi `.` = số Đời (`1.4.2.7` → Đời 4). Vợ/chồng cùng đời với người tương ứng.
- `k` = vị trí trong mảng `con`. Mảng `con` luôn sắp theo `thuBac`.
- Mã **suy ra từ vị trí trong cây**, không tự đặt tay. Thêm / xóa / đổi `thuBac` sẽ đánh lại mã cho cả nhánh liên quan.

### Khi nhập dữ liệu hàng loạt từ file JSON
Dữ liệu thật chỉ nằm trên Google Sheet. Repo không còn `gia-pha.json`, và **không đưa file dữ liệu vào git** (repo public).
1. Lấy dữ liệu hiện tại (GET Web App, chuyển bằng `GiaPhaSheet.bangThanhCay`) ra một file JSON **ngoài repo**.
2. Thêm/sửa/xóa người, đặt đúng vị trí trong mảng `con` (theo `thuBac`). Có thể để trống hoặc ghi tạm `ma`.
3. `node tools/chuan-hoa-ma.js --ghi <file>` để đánh lại mã, rồi `node tools/chuan-hoa-ma.js <file>` để kiểm tra.
4. `node tools/day-len-sheet.js <file>` (hỏi `KHOA_GHI`) để ghi đè bảng `ThanhVien`. Bảng phụ giữ nguyên.

### Khi viết code
- Không tự ghép chuỗi mã trong `app.js`. Dùng `GiaPhaMa.maCon`, `maVoChong`, `doiCuaMa`, `chuanHoaMa`.
- Mọi thao tác làm thay đổi cấu trúc cây phải gọi `this.chuanHoaMa(giaPha)`. Sau đó đổi các khóa trong state đang giữ mã (`selKey`, `collapsedMap`, `activeBranch`) bằng `this.doiKhoaTheoMa` / `this.doiMapTheoMa`. Xem `saveMemberModal` và `deleteMemberFromModal` trong `app.js`.
- Mỗi lần nạp dữ liệu (Google Sheet, localStorage), app cũng tự chuẩn hóa mã. Vì vậy bản cũ theo kiểu `Dgg-nnn` vẫn mở được.

## Chạy thử
`python3 -m http.server` trong thư mục dự án, rồi mở `http://localhost:8000/`. App đọc dữ liệu từ Google Sheet trong `cau-hinh.js`.

## Link các tab
- Danh sách tab nằm ở hằng `TABS` đầu `app.js`: `id`, `label`, `duongDan`. Thêm tab mới thì chỉ thêm vào đây.
- Địa chỉ: `index.html#/<duongDan>`. Riêng tab Hồ sơ: `#/ho-so/<mã thành viên>`, ví dụ `#/ho-so/1.2.1`.
- `state.screen` là gốc. Đổi tab trong code thì chỉ cần `setState({ screen })`, địa chỉ tự cập nhật qua `capNhatDuongDan`. Mở link hoặc bấm Back thì `apDungDuongDan` chuyển tab theo địa chỉ.

## Cỡ chữ & ô trong phả đồ SVG
- Một quy tắc duy nhất trong `getTraditionalGenCfg`:
  - Cỡ chữ tên nhỏ dần đều: Đời 1 = 34, Đời 2 = 25, Đời 3 = 19, Đời 4 = 16, Đời 5 = 13,3. Từ Đời 5 trở xuống, mỗi đời bằng đời trên × `SVG_TI_LE_DOI` (0.94). Khoảng cách dưới Đời 1 và Đời 2 để hẹp, phần cao dư dồn cho các đời dưới.
  - Chữ vợ/chồng và chữ năm sinh–mất là tỷ lệ cố định của cỡ chữ tên.
  - Ô dọc rộng vừa dòng tên và dòng năm, cao vừa tên dài nhất của đời đó cộng lề hai đầu (`SVG_LE_O_DOC`) để chữ không chạm viền khi in, và không cao hơn ô đời trên.
  - Khổ đặt riêng có chiều cao cố định (`SVG_KHO_CAO_MM`, ví dụ 158 × 108 cm): thiếu cao thì nới khoảng cách giữa các đời.
- Muốn chỉnh to/nhỏ thì sửa các hằng số trong hàm này, không sửa rải rác trong `buildTraditionalSvg`.

## Google Sheet (dữ liệu gốc khi đã cấu hình)
- Các file liên quan:
  - `dong-bo-sheet.js`: chuyển cây ⇄ bảng, gọi Web App.
  - `google-apps-script/Code.gs`: chạy trong Sheet.
  - `cau-hinh.js`: chứa `sheetUrl` (Web App) và `sheetEditUrl` (link mở bảng tính để sửa tay; chỉ nhận `https://docs.google.com/spreadsheets/...`, để trống thì ẩn nút "Mở Google Sheet").
- Bảng `ThanhVien` có mỗi người (kể cả vợ/chồng) một dòng. Cây dựng lại từ cột `ma`, nên thêm hoặc sửa trên Sheet thì phải đặt mã đúng quy tắc. Trường lồng nhau đặt tên cột có dấu chấm, ví dụ `hauSu.ngayMat`.
- Bảng phụ (danh sách trong `BANG_PHU` của `dong-bo-sheet.js` và `Code.gs`), mỗi dòng là một bản ghi:
  - `Quy` (ma, ten, mucDich): danh sách quỹ. Sửa trực tiếp trên Sheet. Chưa có trang này thì app dùng 3 quỹ mặc định (`QUY_MAC_DINH` trong `app.js`).
  - `GiaoDich` (id, ngay, quy, loai THU/CHI, soTien, noiDung, nguoi): số dư mỗi quỹ = tổng THU − tổng CHI, không lưu riêng.
  - `BaiDang` (id, ngay, loai THONG_BAO/VINH_DANH/TANG_LE, tieuDe, noiDung, tacGia, chiaBuon): `chiaBuon` mỗi dòng có dạng `Người gửi: lời chia buồn`.
  - `KhenThuong` (id, ngay, ten, doi, nhanh, thanhTich, soTien, trangThai CHO_DUYET/DA_DUYET/TU_CHOI): duyệt thì tự thêm giao dịch CHI từ quỹ `khuyenHoc` và bài VINH_DANH.
  - Người xem chỉ đọc. "Đã đọc" và "Chúc mừng" chỉ lưu trên máy người xem (`localStorage`). Thêm/xóa cần khóa ghi.
- Bảng `ThongTin` chứa `dongHo`, `chiNhanh`… và `phienBan` (Apps Script tự tăng sau mỗi lần ghi, kể cả khi sửa tay).
- App đọc Sheet khi mở trang. Mỗi lần thêm/sửa/xóa (`persistGiaPha`), app lưu trên máy rồi đẩy toàn bộ lên Sheet sau 0,8 giây.
  - Nếu Sheet đã đổi phiên bản: báo xung đột, không ghi đè. Người dùng chọn "Tải lại" hoặc "Ghi đè".
  - Nếu chưa có khóa hoặc mất mạng: thay đổi vẫn lưu trên máy, đánh dấu chưa đồng bộ và đẩy lại sau.

### Cài đặt lần đầu
1. Tạo Google Sheet mới. Vào **Tiện ích mở rộng → Apps Script**, xóa code mẫu, dán toàn bộ `google-apps-script/Code.gs`, rồi lưu.
2. Trong Apps Script, vào **Cài đặt dự án (⚙) → Thuộc tính tập lệnh**, thêm `KHOA_GHI` với một chuỗi bí mật đủ dài.
3. Bấm **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**.
   - Người có quyền truy cập: **Bất kỳ ai**.
   - Cấp quyền khi được hỏi, rồi sao chép URL kết thúc bằng `/exec`.
4. Dán URL vào `sheetUrl` trong `cau-hinh.js`.
5. Nạp dữ liệu ban đầu: `node tools/day-len-sheet.js <file.json>` (nhập `KHOA_GHI`). Sheet còn trống thì app báo lỗi, không có dữ liệu dự phòng.
6. Khi sửa `Code.gs`: **Triển khai → Quản lý các bản triển khai → Sửa → Phiên bản mới**. Làm như vậy URL không đổi.

### Lưu ý
- Ai có URL đều **đọc** được dữ liệu; chỉ người có `KHOA_GHI` mới **ghi** được. Khóa không đưa vào code. Trong app, khóa chỉ giữ ở `sessionStorage` (mất khi đóng tab), vì `hbl-ngocnd1.github.io` dùng chung origin với các trang Pages khác của tài khoản.
- Google Sheet là nơi lưu dữ liệu duy nhất (có lịch sử phiên bản của Google). Repo không chứa dữ liệu gia phả.

## Ngày giỗ & ngọn nến
- `am-lich.js` đổi dương ⇄ âm (thuật toán Hồ Ngọc Đức, UTC+7).
- Ngày giỗ lấy từ `hauSu.ngayGio` hoặc `hauSu.ngayGioAmLich` dạng `dd/mm`, coi là **âm lịch**.
- Nến hiện khi ngày giỗ rơi vào hôm nay hoặc `SO_NGAY_BAO_GIO` (7) ngày tới. Không còn cờ đánh tay.
