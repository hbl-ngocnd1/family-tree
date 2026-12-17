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
- Mỗi lần nạp dữ liệu (file JSON, localStorage, nhập file), app cũng tự chuẩn hóa mã. Vì vậy bản cũ theo kiểu `Dgg-nnn` vẫn mở được.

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
