# Family Tree (React Flow)

Cây gia phả tương tác, dùng React Flow + d3-hierarchy. Layout couple-aware
(vợ chồng đứng cạnh nhau, con nối xuống từ giữa cặp), không chồng lấn subtree
kể cả cây sâu 15+ đời.

## Cài đặt

Copy thư mục `src/familytree/` vào dự án của bạn, rồi cài dependencies:

```bash
npm install reactflow d3-hierarchy
```

(`react` và `react-dom` bạn đã có sẵn.)

## Sử dụng

```jsx
import { FamilyTree } from "./familytree";

function Page() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`/api/tree/${rootKey}`)
      .then((r) => r.json())
      .then(setData);
  }, [rootKey]);

  if (!data) return <div>Đang tải…</div>;

  // Component chiếm toàn bộ khối cha (position:absolute inset:0),
  // nên bọc trong một container có kích thước xác định.
  return (
    <div style={{ position: "relative", height: "100vh" }}>
      <FamilyTree data={data} title="Dòng họ Nguyễn" />
    </div>
  );
}
```

Hoặc chạy thử ngay với dữ liệu mẫu 15 đời:

```jsx
import { FamilyTree, sampleFamilyData } from "./familytree";
<FamilyTree data={sampleFamilyData} title="Gia Phả · Dòng họ Nguyễn" />;
```

## Chạy demo trong repo này

```bash
npm install
npm run dev
```

## Định dạng dữ liệu (API contract)

```ts
{
  rootKey: string;              // _key của thủy tổ
  persons: {
    _key: string;
    fullName: string;
    gender: "male" | "female";
    generation: number;         // 1 = đời đầu
    birthDate: string;          // "YYYY-MM-DD"
    deathDate: string | null;   // null = còn sống
    birthPlace?: string;
    isInMarried?: boolean;      // true = dâu/rể (kết hôn vào dòng họ)
  }[];
  parentEdges: { from: string; to: string }[];    // from = cha/mẹ, to = con
  marriageEdges: { from: string; to: string }[];  // cặp vợ chồng
}
```

### Query AQL gợi ý (ArangoDB)

```aql
LET persons = (
  FOR v IN 0..15 OUTBOUND @rootId parent_of
    RETURN DISTINCT v
)
LET parentEdges = (
  FOR p IN persons
    FOR v, e IN 1..1 OUTBOUND p parent_of
      RETURN { from: p._key, to: v._key }
)
LET marriageEdges = (
  FOR p IN persons
    FOR v, e IN 1..1 OUTBOUND p married_to
      RETURN { from: p._key, to: v._key }
)
RETURN { rootKey: PARSE_IDENTIFIER(@rootId).key, persons, parentEdges, marriageEdges }
```

Lưu ý: nếu spouse (dâu/rể) không nằm trong nhánh `parent_of` từ gốc, nhớ
bổ sung họ vào `persons` (union thêm những người xuất hiện trong
`marriageEdges`), nếu không thẻ vợ/chồng sẽ không hiện.

## Tính năng

- Layout couple-aware, tự căn giữa cha mẹ trên đàn con, không chồng lấn.
- Click một người → panel chi tiết + **soi dòng dõi** (tổ tiên & hậu duệ sáng
  lên, phần còn lại mờ đi).
- Tìm theo tên → chọn kết quả → tự bay tới & phóng to vào người đó.
- Phân biệt nam/nữ (viền màu) và dâu/rể (viền nét đứt), số đời ở mỗi thẻ.
- Minimap, zoom/pan, pinch-zoom mobile, nút "Vừa màn hình".

## Cấu trúc

```
src/familytree/
  index.js            barrel export
  FamilyTree.jsx      component chính (+ DetailPanel)
  layout.js           thuật toán layout couple-aware + computeLineage()
  nodes.jsx           custom node/edge cho React Flow
  familytree.css      style (theme qua biến --ft-*)
  sampleData.js       dữ liệu mẫu 15 đời
```

## Tùy biến

- **Màu / theme**: sửa các biến `--ft-*` ở đầu `familytree.css`.
- **Khoảng cách**: `CARD_W`, `CARD_H`, `SPOUSE_GAP`, `UNIT_GAP`, `GEN_GAP`
  trong `layout.js`.
- **Cây rất lớn (hàng nghìn người)**: React Flow hiển thị đồng thời vài nghìn
  node sẽ chậm. Cân nhắc: (1) chỉ load quanh gốc rồi lazy-load khi click, hoặc
  (2) expand/collapse theo nhánh — lọc `persons`/`edges` trước khi truyền vào
  `buildFamilyLayout`.

## Ghi chú

Mỗi anchor hiện gắn tối đa 1 spouse. Nếu cần hiển thị tái hôn / nhiều đời
vợ chồng, mở rộng `units[a].spouse` thành mảng và điều chỉnh phần tính vị trí
trong `layout.js`.
