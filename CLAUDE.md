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

### Khi sửa dữ liệu `gia-pha.json` bằng tay
1. Thêm/sửa/xóa người, đặt đúng vị trí trong mảng `con` (theo `thuBac`). Có thể để trống hoặc ghi tạm `ma`.
2. Chạy `node tools/chuan-hoa-ma.js --ghi` để đánh lại mã.
3. Kiểm tra: `node tools/chuan-hoa-ma.js` (exit 1 nếu còn mã sai).

### Khi viết code
- Không tự ghép chuỗi mã trong `app.js`. Dùng `GiaPhaMa.maCon`, `maVoChong`, `doiCuaMa`, `chuanHoaMa`.
- Mọi thao tác làm thay đổi cấu trúc cây phải gọi `this.chuanHoaMa(giaPha)`. Sau đó đổi các khóa trong state đang giữ mã (`selKey`, `collapsedMap`, `activeBranch`) bằng `this.doiKhoaTheoMa` / `this.doiMapTheoMa`. Xem `saveMemberModal` và `deleteMemberFromModal` trong `app.js`.
- Mỗi lần nạp dữ liệu (Google Sheet, gia-pha.json, localStorage), app cũng tự chuẩn hóa mã. Vì vậy bản cũ theo kiểu `Dgg-nnn` vẫn mở được.

## Chạy thử
`python3 -m http.server` trong thư mục dự án, rồi mở `http://localhost:8000/`. Khi mở bằng `file://`, trình duyệt chặn `fetch` gia-pha.json.

## Link các tab
- Danh sách tab nằm ở hằng `TABS` đầu `app.js`: `id`, `label`, `duongDan`. Thêm tab mới thì chỉ thêm vào đây.
- Địa chỉ: `index.html#/<duongDan>`. Riêng tab Hồ sơ: `#/ho-so/<mã thành viên>`, ví dụ `#/ho-so/1.2.1`.
- `state.screen` là gốc. Đổi tab trong code thì chỉ cần `setState({ screen })`, địa chỉ tự cập nhật qua `capNhatDuongDan`. Mở link hoặc bấm Back thì `apDungDuongDan` chuyển tab theo địa chỉ.

## Cỡ chữ & ô trong phả đồ SVG
- Một quy tắc duy nhất trong `getTraditionalGenCfg`:
  - Cỡ chữ tên Đời 1 = 28, Đời 2 = 21, Đời 3 = 15. Từ Đời 3 trở xuống, mỗi đời bằng đời trên × `SVG_TI_LE_DOI` (0.9).
  - Chữ vợ/chồng và chữ năm sinh–mất là tỷ lệ cố định của cỡ chữ tên.
  - Ô dọc rộng vừa dòng tên và dòng năm, cao vừa tên dài nhất của đời đó, và không cao hơn ô đời trên.
- Muốn chỉnh to/nhỏ thì sửa các hằng số trong hàm này, không sửa rải rác trong `buildTraditionalSvg`.

## Google Sheet (dữ liệu gốc khi đã cấu hình)
- Các file liên quan:
  - `dong-bo-sheet.js`: chuyển cây ⇄ bảng, gọi Web App.
  - `google-apps-script/Code.gs`: chạy trong Sheet.
  - `cau-hinh.js`: chứa `sheetUrl`.
- Bảng `ThanhVien` có mỗi người (kể cả vợ/chồng) một dòng. Cây dựng lại từ cột `ma`, nên thêm hoặc sửa trên Sheet thì phải đặt mã đúng quy tắc. Trường lồng nhau đặt tên cột có dấu chấm, ví dụ `hauSu.ngayMat`.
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
5. Mở app. Sheet đang trống nên app dùng `gia-pha.json`. Bấm **Nhập khóa ghi** (nhập `KHOA_GHI`), dữ liệu sẽ tự đẩy lên Sheet.
6. Khi sửa `Code.gs`: **Triển khai → Quản lý các bản triển khai → Sửa → Phiên bản mới**. Làm như vậy URL không đổi.

### Lưu ý
- Ai có URL đều **đọc** được dữ liệu; chỉ người có `KHOA_GHI` mới **ghi** được. Khóa không đưa vào code. Trong app, khóa chỉ giữ ở `sessionStorage` (mất khi đóng tab), vì `hbl-ngocnd1.github.io` dùng chung origin với các trang Pages khác của tài khoản.
- `gia-pha.json` không còn tự cập nhật; nó chỉ là dữ liệu khởi tạo khi Sheet còn trống. Bản sao dữ liệu nằm trên Google Sheet (có lịch sử phiên bản của Google).
