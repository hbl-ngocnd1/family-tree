// =============================================================================
// ỨNG DỤNG GIA PHẢ SỐ (V5 — TỐI ƯU GIAO DIỆN ĐIỆN THOẠI & TẢI DỮ LIỆU ĐỘNG TỪ gia-pha.json)
// - Dữ liệu gia phả được tách hoàn toàn sang tệp `gia-pha.json` cùng thư mục.
// - Khi chạy qua web server / Live Server: tự động tải `./gia-pha.json`.
// - Khi mở trực tiếp bằng file://: bấm "Chọn file gia-pha.json" 1 lần (tự lưu vào trình duyệt).
// =============================================================================
window.createGiaPhaComponent = function (DCLogic, React) {
  return class Component extends DCLogic {
    constructor(props) {
      super(props);
      this.treeRef = React.createRef();
      this.fileInputRef = React.createRef();
      this.STORAGE_KEY = 'gia_pha_so_nguyen_c1_n2_v2';
      this.DATA_URL = (typeof window !== 'undefined' && window.GIA_PHA_JSON_URL) || 'gia-pha.json';

      // Trạng thái kéo chuột cuộn sơ đồ & chụm 2 ngón phóng to/thu nhỏ trên điện thoại
      this._pan = { active: false, startX: 0, startY: 0, scrollLeft: 0, scrollTop: 0, moved: false };
      this._pinch = { active: false, startDist: 0, startZoom: 1 };
      this._lastPanEnd = 0;
      this._boundTouchEl = null;
      this._onWindowMouseMove = this.handleWindowMouseMove.bind(this);
      this._onWindowMouseUp = this.handleWindowMouseUp.bind(this);
      this._onTreeTouchStart = this.handleTreeTouchStart.bind(this);
      this._onTreeTouchMove = this.handleTreeTouchMove.bind(this);
      this._onTreeTouchEnd = this.handleTreeTouchEnd.bind(this);

      const isMobileInit = typeof window !== 'undefined' && window.innerWidth <= 768;
      const loaded = this.loadSavedFamily();
      this.state = {
        screen: 'tree',
        selKey: (loaded.data && loaded.data.cuTo && loaded.data.cuTo.ma) || 'root',
        drawerOpen: false,
        fontBoost: false,
        q: '',
        activeBranch: 'ALL',
        viewMode: 'tree', // 'tree' | 'list'
        toolsOpen: !isMobileInit,
        treeFullscreen: false,
        verticalFromGen3: true,
        collapsedMap: {},
        treeZoom: isMobileInit ? 0.72 : 1,
        giaPha: loaded.data,
        isCustomData: loaded.isCustom,
        loadingFamily: !loaded.data,
        loadError: null,
        importNotice: null,
        memberModal: null, // { mode: 'edit'|'addChild'|'addSpouse', targetMa, targetName, targetGen, isRoot, isSpouse, confirmDelete, error, form: {...} }
        funds: { chung: 128500000, kh: 45000000, tt: 12300000 },
        transactions: [
          { by: 'Ban Quản trị Chi I - Nhánh II', type: 'THU', amount: 12000000, reason: 'Thu quỹ giỗ Tổ — Nhánh 1 (Nguyễn Văn Truy)', at: '20/04/2026 10:15' },
          { by: 'Ban Quản trị Chi I - Nhánh II', type: 'THU', amount: 8500000, reason: 'Thu quỹ giỗ Tổ — Nhánh 2 & Nhánh 3', at: '22/04/2026 14:02' },
          { by: 'Ban Quản trị Chi I - Nhánh II', type: 'CHI', amount: 6800000, reason: 'Chi lễ vật, cỗ giỗ Tổ Chi I - Nhánh II', at: '12/05/2026 08:30' },
          { by: 'Hệ thống (tự động)', type: 'CHI', amount: 1500000, reason: 'Thưởng khuyến học con cháu đỗ đạt', at: '15/06/2026 09:00' },
          { by: 'Đại diện Nhánh 6', type: 'THU', amount: 5000000, reason: 'Công đức tu sửa nhà thờ & số hóa gia phả', at: '01/07/2026 16:45' }
        ],
        posts: [
          {
            id: 1,
            type: 'ANNOUNCEMENT',
            title: 'Hoàn thành số hóa phả đồ Dòng họ Nguyễn — Chi I - Nhánh II (V2)',
            body: 'Ban Biên soạn Gia phả trân trọng thông báo đã nhập xong toàn bộ dữ liệu phả đồ 7 đời (198 thành viên trực hệ và 56 cụ bà/vợ) từ bản đối chiếu V2. Kính mời con cháu các nhánh 1 đến 6 kiểm tra các mục còn dấu "?" để tiếp tục hoàn thiện ngày sinh, ngày giỗ.',
            author: 'Ban Biên soạn Gia phả Chi I - Nhánh II',
            time: '17/12/2026'
          },
          {
            id: 2,
            type: 'ACHIEVEMENT',
            title: 'Vinh danh con cháu các nhánh đạt thành tích học tập năm 2026',
            body: 'Hội đồng Khuyến học Dòng họ Nguyễn (Chi I - Nhánh II) trân trọng biểu dương các cháu Đời 5, Đời 6 đạt thành tích xuất sắc trong năm học vừa qua.',
            author: 'Hội đồng Khuyến học',
            time: '15/06/2026',
            likes: 12
          }
        ],
        requests: [
          {
            id: 'r1',
            name: 'Đại diện học sinh giỏi Đời 6 (Nhánh 1)',
            gen: 6,
            parent: 'Nhánh 1 - Nguyễn Văn Truy',
            achievement: 'Đạt giải Học sinh giỏi cấp Tỉnh năm học 2025–2026',
            reward: 2000000,
            status: 'PENDING'
          },
          {
            id: 'r2',
            name: 'Đại diện tân sinh viên Đời 6 (Nhánh 6)',
            gen: 6,
            parent: 'Nhánh 6 - Nguyễn Văn Công',
            achievement: 'Trúng tuyển Đại học chính quy đạt điểm cao 2026',
            reward: 1500000,
            status: 'PENDING'
          }
        ],
        approvingId: null,
        showSuccess: false,
        lastApproved: null,
        readIds: {},
        likedIds: {},
        condText: ''
      };
    }

    componentDidMount() {
      window.addEventListener('mousemove', this._onWindowMouseMove);
      window.addEventListener('mouseup', this._onWindowMouseUp);
      this.syncTreeTouchListeners();
      if (!this.state.giaPha) {
        this.fetchFamilyJson(false);
      } else {
        this.scheduleCenterRoot();
      }
    }

    componentDidUpdate() {
      this.syncTreeTouchListeners();
    }

    componentWillUnmount() {
      window.removeEventListener('mousemove', this._onWindowMouseMove);
      window.removeEventListener('mouseup', this._onWindowMouseUp);
      this.detachTreeTouchListeners();
    }

    syncTreeTouchListeners() {
      const el = this.treeRef.current;
      if (el === this._boundTouchEl) return;
      this.detachTreeTouchListeners();
      if (el) {
        el.addEventListener('touchstart', this._onTreeTouchStart, { passive: true });
        el.addEventListener('touchmove', this._onTreeTouchMove, { passive: false });
        el.addEventListener('touchend', this._onTreeTouchEnd, { passive: true });
        el.addEventListener('touchcancel', this._onTreeTouchEnd, { passive: true });
        this._boundTouchEl = el;
      }
    }

    detachTreeTouchListeners() {
      const el = this._boundTouchEl;
      if (!el) return;
      el.removeEventListener('touchstart', this._onTreeTouchStart);
      el.removeEventListener('touchmove', this._onTreeTouchMove);
      el.removeEventListener('touchend', this._onTreeTouchEnd);
      el.removeEventListener('touchcancel', this._onTreeTouchEnd);
      this._boundTouchEl = null;
    }

    getTouchDist(touches) {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.hypot(dx, dy);
    }

    handleTreeTouchStart(e) {
      if (e.touches && e.touches.length === 2) {
        this._pinch.active = true;
        this._pinch.startDist = this.getTouchDist(e.touches) || 1;
        this._pinch.startZoom = this.state.treeZoom;
      }
    }

    handleTreeTouchMove(e) {
      if (!this._pinch.active || !e.touches || e.touches.length !== 2) return;
      e.preventDefault();
      const dist = this.getTouchDist(e.touches);
      if (!dist || !this._pinch.startDist) return;
      const nextZoom = Math.max(0.25, Math.min(1.6, +(this._pinch.startZoom * (dist / this._pinch.startDist)).toFixed(2)));
      if (Math.abs(nextZoom - this.state.treeZoom) >= 0.02) {
        this.setState({ treeZoom: nextZoom });
      }
    }

    handleTreeTouchEnd(e) {
      if (this._pinch.active && (!e.touches || e.touches.length < 2)) {
        this._pinch.active = false;
        this._lastPanEnd = Date.now();
      }
    }

    scheduleCenterRoot() {
      setTimeout(() => {
        const el = this.treeRef.current;
        if (el) {
          el.scrollTo({ top: 0, left: Math.max(0, (el.scrollWidth - el.clientWidth) / 2), behavior: 'auto' });
        }
      }, 60);
    }

    // ===== KÉO CHUỘT CUỘN SƠ ĐỒ (CLICK & DRAG PAN) =====
    onTreeMouseDown(e) {
      if (e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest('button, input, select, textarea, a')) return;
      const el = this.treeRef.current;
      if (!el) return;
      this._pan.active = true;
      this._pan.moved = false;
      this._pan.startX = e.clientX;
      this._pan.startY = e.clientY;
      this._pan.scrollLeft = el.scrollLeft;
      this._pan.scrollTop = el.scrollTop;
      el.style.cursor = 'grabbing';
      el.style.userSelect = 'none';
    }

    handleWindowMouseMove(e) {
      if (!this._pan.active) return;
      const el = this.treeRef.current;
      if (!el) return;
      const dx = e.clientX - this._pan.startX;
      const dy = e.clientY - this._pan.startY;
      if (!this._pan.moved && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) {
        this._pan.moved = true;
      }
      if (this._pan.moved) {
        e.preventDefault();
        el.scrollLeft = this._pan.scrollLeft - dx;
        el.scrollTop = this._pan.scrollTop - dy;
      }
    }

    handleWindowMouseUp() {
      if (!this._pan.active) return;
      const wasMoved = this._pan.moved;
      this._pan.active = false;
      this._pan.moved = false;
      const el = this.treeRef.current;
      if (el) {
        el.style.cursor = 'grab';
        el.style.userSelect = '';
      }
      if (wasMoved) {
        this._lastPanEnd = Date.now();
      }
    }

    fmt(n) {
      return n.toLocaleString('vi-VN') + ' \u20ab';
    }

    persistGiaPha(data) {
      try {
        if (window.localStorage) window.localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
      } catch (e) {}
    }

    validateGiaPha(data) {
      if (!data || typeof data !== 'object') return 'File JSON không đúng định dạng đối tượng.';
      if (!data.cuTo || typeof data.cuTo !== 'object') return 'Thiếu mục "cuTo" (Cụ Thủy tổ) trong file JSON.';

      const checkNode = (node, viTri) => {
        if (!node || typeof node !== 'object') return 'Dữ liệu thành viên không hợp lệ tại ' + viTri + '.';
        if (!node.hoTen || typeof node.hoTen !== 'string' || !node.hoTen.trim()) {
          return 'Thiếu trường "hoTen" (họ và tên) tại ' + viTri + '.';
        }
        if (node.voChong) {
          const dsVc = Array.isArray(node.voChong) ? node.voChong : [node.voChong];
          for (let i = 0; i < dsVc.length; i++) {
            const err = checkNode(dsVc[i], viTri + ' → voChong[' + i + ']');
            if (err) return err;
          }
        }
        if (node.con !== undefined) {
          if (!Array.isArray(node.con)) return 'Trường "con" tại "' + node.hoTen + '" phải là danh sách [...].';
          for (let i = 0; i < node.con.length; i++) {
            const err = checkNode(node.con[i], node.hoTen + ' → con[' + i + ']');
            if (err) return err;
          }
        }
        return null;
      };

      return checkNode(data.cuTo, 'cuTo');
    }

    // Kiểm tra bản đã lưu cục bộ trên trình duyệt (nếu có); nếu chưa sẽ tải từ gia-pha.json
    loadSavedFamily() {
      try {
        const saved = window.localStorage && window.localStorage.getItem(this.STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (!this.validateGiaPha(parsed)) return { data: parsed, isCustom: true };
        }
      } catch (e) {}

      if (window.GIA_PHA_DATA && !this.validateGiaPha(window.GIA_PHA_DATA)) {
        return { data: window.GIA_PHA_DATA, isCustom: false };
      }
      return { data: null, isCustom: false };
    }

    // Đọc dữ liệu trực tiếp từ file gia-pha.json
    fetchFamilyJson(showNotice) {
      this.setState({ loadingFamily: true, loadError: null });
      fetch(this.DATA_URL, { cache: 'no-store' })
        .then(res => {
          if (!res.ok) throw new Error('HTTP ' + res.status + (res.statusText ? ' ' + res.statusText : ''));
          return res.json();
        })
        .then(parsed => {
          const err = this.validateGiaPha(parsed);
          if (err) {
            this.setState({
              loadingFamily: false,
              loadError: 'Dữ liệu trong "' + this.DATA_URL + '" không hợp lệ: ' + err
            });
            return;
          }
          const ds = this.flattenFamily(parsed.cuTo);
          let maxGen = 0;
          ds.forEach(x => { if (x.gen > maxGen) maxGen = x.gen; });

          this.setState({
            giaPha: parsed,
            isCustomData: false,
            loadingFamily: false,
            loadError: null,
            activeBranch: 'ALL',
            collapsedMap: {},
            memberModal: null,
            selKey: (parsed.cuTo && parsed.cuTo.ma) || 'root',
            drawerOpen: false,
            importNotice: showNotice
              ? { type: 'ok', text: 'Đã tải lại dữ liệu gốc từ "' + this.DATA_URL + '" (' + maxGen + ' đời · ' + ds.length + ' thẻ thành viên).' }
              : null
          }, () => this.scheduleCenterRoot());
        })
        .catch(err => {
          const isFileProto = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
          const msg = isFileProto
            ? 'Trình duyệt chặn tự động đọc file "' + this.DATA_URL + '" khi mở trực tiếp bằng file:// (chính sách bảo mật CORS). Bạn hãy bấm "Chọn file gia-pha.json" bên dưới (chỉ cần chọn 1 lần, trình duyệt sẽ tự lưu), hoặc mở trang qua local server (VD: VS Code Live Server hoặc python -m http.server).'
            : 'Không tải được file "' + this.DATA_URL + '" (' + (err && err.message ? err.message : String(err)) + '). Hãy kiểm tra file gia-pha.json nằm cùng thư mục với index.html hoặc bấm "Chọn file gia-pha.json".';
          this.setState({ loadingFamily: false, loadError: msg });
        });
    }

    exportJson() {
      if (!this.state.giaPha) {
        this.setState({ importNotice: { type: 'err', text: 'Chưa có dữ liệu gia phả để xuất.' } });
        return;
      }
      const jsonText = JSON.stringify(this.state.giaPha, null, 2);
      const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'gia-pha.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      this.setState({
        importNotice: {
          type: 'ok',
          text: 'Đã tải xuống file gia-pha.json. Bạn có thể ghi đè file gia-pha.json trong thư mục hoặc chia sẻ để mọi người nhập lại bằng nút "Nhập JSON".'
        }
      });
    }

    onImportJson(e) {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const err = this.validateGiaPha(parsed);
          if (err) {
            this.setState({ importNotice: { type: 'err', text: 'Không thể nhập file: ' + err } });
            return;
          }
          this.persistGiaPha(parsed);

          const ds = this.flattenFamily(parsed.cuTo);
          let maxGen = 0;
          ds.forEach(x => { if (x.gen > maxGen) maxGen = x.gen; });

          this.setState({
            giaPha: parsed,
            isCustomData: true,
            loadingFamily: false,
            loadError: null,
            activeBranch: 'ALL',
            collapsedMap: {},
            memberModal: null,
            selKey: (parsed.cuTo && parsed.cuTo.ma) || 'root',
            drawerOpen: false,
            importNotice: {
              type: 'ok',
              text: 'Đã nạp cây gia phả từ "' + file.name + '" (' + maxGen + ' đời · ' + ds.length + ' thẻ thành viên) và tự động lưu trên trình duyệt.'
            }
          });
        } catch (parseErr) {
          this.setState({
            importNotice: { type: 'err', text: 'File JSON bị lỗi cú pháp (kiểm tra dấu phẩy hoặc ngoặc kép): ' + parseErr.message }
          });
        }
      };
      reader.onerror = () => {
        this.setState({ importNotice: { type: 'err', text: 'Không đọc được file từ máy.' } });
      };
      reader.readAsText(file, 'utf-8');
    }

    resetFamilyData() {
      try {
        if (window.localStorage) window.localStorage.removeItem(this.STORAGE_KEY);
      } catch (e) {}
      this.setState({
        giaPha: null,
        isCustomData: false,
        activeBranch: 'ALL',
        collapsedMap: {},
        memberModal: null,
        drawerOpen: false
      }, () => {
        this.fetchFamilyJson(true);
      });
    }

    layDanhSachVoChong(nguoi) {
      if (!nguoi.voChong) return [];
      return Array.isArray(nguoi.voChong) ? nguoi.voChong : [nguoi.voChong];
    }

    // ===== TIỆN ÍCH CẬP NHẬT CÂY GIA PHẢ (THÊM / SỬA / XÓA) =====
    findNodeInTree(cuTo, targetMa) {
      let found = null;
      const walk = (nguoi, doi, path, parentNode, isSpouse, spouseIdx, childIdx) => {
        if (found) return;
        const ma = nguoi.ma || path;
        if (ma === targetMa) {
          found = { node: nguoi, doi, path, parentNode, isSpouse, spouseIdx, childIdx };
          return;
        }
        const dsVc = this.layDanhSachVoChong(nguoi);
        for (let i = 0; i < dsVc.length; i++) {
          const maVc = dsVc[i].ma || (path + '_vc_' + i);
          if (maVc === targetMa) {
            found = { node: dsVc[i], doi, path: path + '_vc_' + i, parentNode: nguoi, isSpouse: true, spouseIdx: i, childIdx: -1 };
            return;
          }
        }
        const dsCon = nguoi.con || [];
        for (let i = 0; i < dsCon.length; i++) {
          walk(dsCon[i], doi + 1, path + '_' + i, nguoi, false, -1, i);
          if (found) return;
        }
      };
      walk(cuTo, 1, 'root', null, false, -1, -1);
      return found;
    }

    collectAllIds(cuTo) {
      const ids = new Set();
      const walk = (nguoi, path) => {
        ids.add(nguoi.ma || path);
        this.layDanhSachVoChong(nguoi).forEach((vc, i) => ids.add(vc.ma || (path + '_vc_' + i)));
        (nguoi.con || []).forEach((c, i) => walk(c, path + '_' + i));
      };
      walk(cuTo, 'root');
      return ids;
    }

    generateChildId(cuTo, targetGen) {
      const ids = this.collectAllIds(cuTo);
      const prefix = 'D' + String(targetGen).padStart(2, '0') + '-';
      let maxNum = 0;
      ids.forEach(id => {
        if (typeof id === 'string' && id.indexOf(prefix) === 0) {
          const m = id.slice(prefix.length).match(/^(\d+)$/);
          if (m) {
            const num = parseInt(m[1], 10);
            if (num > maxNum) maxNum = num;
          }
        }
      });
      let candidate = prefix + String(maxNum + 1).padStart(3, '0');
      while (ids.has(candidate)) {
        maxNum++;
        candidate = prefix + String(maxNum + 1).padStart(3, '0');
      }
      return candidate;
    }

    generateSpouseId(cuTo, parentMa) {
      const ids = this.collectAllIds(cuTo);
      let idx = 1;
      let candidate = parentMa + '-V' + idx;
      while (ids.has(candidate)) {
        idx++;
        candidate = parentMa + '-V' + idx;
      }
      return candidate;
    }

    parseBirthInput(val) {
      const s = String(val || '').trim();
      if (!s) return undefined;
      return /^\d{4}$/.test(s) ? parseInt(s, 10) : s;
    }

    buildHauSuFromForm(form) {
      if (!form.daMat) return undefined;
      const hs = {};
      const ngayMat = String(form.ngayMat || '').trim();
      const ngayGio = String(form.ngayGioAmLich || '').trim();
      const noiAnTang = String(form.noiAnTang || '').trim();
      const nguoiThoCung = String(form.nguoiThoCung || '').trim();
      const tieuSu = String(form.tieuSu || '').trim();

      if (ngayMat) {
        hs.ngayMat = ngayMat;
        if (/^\d{4}$/.test(ngayMat)) {
          hs.namMat = parseInt(ngayMat, 10);
        } else if (/^\d{4}\?$/.test(ngayMat)) {
          hs.namMat = ngayMat;
        } else {
          const m = ngayMat.match(/^([^/]+)\/([^/]+)\/(.+)$/);
          if (m) {
            const dd = m[1].trim(), mm = m[2].trim(), yyyy = m[3].trim();
            if (dd !== '??' && mm !== '??' && !ngayGio) hs.ngayGio = dd + '/' + mm;
            if (yyyy && yyyy !== '???') hs.namMat = /^\d{4}$/.test(yyyy) ? parseInt(yyyy, 10) : yyyy;
            else hs.namMat = 'Chưa rõ';
          } else {
            hs.namMat = ngayMat;
          }
        }
      } else {
        hs.namMat = 'Chưa rõ';
      }

      if (ngayGio) hs.ngayGioAmLich = ngayGio;
      if (form.homNayLaNgayGio) hs.homNayLaNgayGio = true;
      if (noiAnTang) hs.noiAnTang = noiAnTang;
      if (nguoiThoCung) hs.nguoiThoCung = nguoiThoCung;
      if (tieuSu) hs.tieuSu = tieuSu;
      return hs;
    }

    buildLienHeFromForm(form) {
      if (form.daMat) return undefined;
      const lh = {};
      const sdt = String(form.soDienThoai || '').trim();
      const dc = String(form.diaChi || '').trim();
      const quyStr = String(form.dongQuy2026 || '').replace(/[^\d]/g, '');
      if (sdt) lh.soDienThoai = sdt;
      if (dc) lh.diaChi = dc;
      if (quyStr) lh.dongQuy2026 = parseInt(quyStr, 10);
      return Object.keys(lh).length ? lh : undefined;
    }

    openMemberModal(mode, targetMa) {
      if (!this.state.giaPha || !this.state.giaPha.cuTo) return;
      const info = this.findNodeInTree(this.state.giaPha.cuTo, targetMa);
      if (!info) return;
      const node = info.node;

      if (mode === 'edit') {
        const hs = node.hauSu || {};
        const lh = node.lienHe || {};
        const daMat = !!(node.hauSu && (hs.namMat !== undefined || hs.ngayMat));
        this.setState({
          memberModal: {
            mode: 'edit',
            targetMa: targetMa,
            targetName: node.hoTen,
            targetGen: info.doi,
            isRoot: info.parentNode === null,
            isSpouse: info.isSpouse,
            descCount: info.isSpouse ? 0 : ((this.buildTreeMeta(this.state.giaPha.cuTo).descCounts[targetMa] || {}).total || 0),
            confirmDelete: false,
            error: '',
            form: {
              hoTen: node.hoTen || '',
              tenGoiKhac: node.tenGoiKhac || '',
              gioiTinh: node.gioiTinh || (info.isSpouse ? 'Nữ' : 'Nam'),
              chi: node.chi || '',
              thuBac: node.thuBac !== undefined && node.thuBac !== null ? String(node.thuBac) : '',
              vaiVe: node.vaiVe || '',
              namSinh: node.namSinh !== undefined && node.namSinh !== null ? String(node.namSinh) : '',
              laQuanTriChi: !!node.laQuanTriChi,
              daMat: daMat,
              ngayMat: hs.ngayMat || (hs.namMat && hs.namMat !== 'Chưa rõ' ? String(hs.namMat) : ''),
              ngayGioAmLich: hs.ngayGioAmLich || hs.ngayGio || '',
              homNayLaNgayGio: !!hs.homNayLaNgayGio,
              noiAnTang: hs.noiAnTang || '',
              nguoiThoCung: hs.nguoiThoCung || '',
              tieuSu: hs.tieuSu || '',
              soDienThoai: lh.soDienThoai || '',
              diaChi: lh.diaChi || '',
              dongQuy2026: lh.dongQuy2026 ? String(lh.dongQuy2026) : '',
              ghiChu: node.ghiChu || ''
            }
          }
        });
      } else if (mode === 'addChild') {
        const nextOrder = (node.con ? node.con.length : 0) + 1;
        const bacLabel = nextOrder === 1 ? 'Con trưởng' : ('Con thứ ' + nextOrder);
        this.setState({
          memberModal: {
            mode: 'addChild',
            targetMa: targetMa,
            targetName: node.hoTen,
            targetGen: info.doi + 1,
            isRoot: false,
            isSpouse: false,
            descCount: 0,
            confirmDelete: false,
            error: '',
            form: {
              hoTen: '',
              tenGoiKhac: '',
              gioiTinh: 'Nam',
              chi: '',
              thuBac: String(nextOrder),
              vaiVe: bacLabel + ' của ' + node.hoTen,
              namSinh: '',
              laQuanTriChi: false,
              daMat: false,
              ngayMat: '',
              ngayGioAmLich: '',
              homNayLaNgayGio: false,
              noiAnTang: '',
              nguoiThoCung: '',
              tieuSu: '',
              soDienThoai: '',
              diaChi: '',
              dongQuy2026: '',
              ghiChu: ''
            }
          }
        });
      } else if (mode === 'addSpouse') {
        const existingCount = this.layDanhSachVoChong(node).length;
        const isHusbandFemale = node.gioiTinh === 'Nữ';
        const defaultGender = isHusbandFemale ? 'Nam' : 'Nữ';
        const defaultVaiVe = isHusbandFemale
          ? ('Chồng của ' + node.hoTen)
          : ((existingCount === 0 ? 'Vợ' : ('Vợ thứ ' + (existingCount + 1))) + ' của ' + node.hoTen);
        this.setState({
          memberModal: {
            mode: 'addSpouse',
            targetMa: targetMa,
            targetName: node.hoTen,
            targetGen: info.doi,
            isRoot: false,
            isSpouse: true,
            descCount: 0,
            confirmDelete: false,
            error: '',
            form: {
              hoTen: '',
              tenGoiKhac: '',
              gioiTinh: defaultGender,
              chi: '',
              thuBac: '',
              vaiVe: defaultVaiVe,
              namSinh: '',
              laQuanTriChi: false,
              daMat: false,
              ngayMat: '',
              ngayGioAmLich: '',
              homNayLaNgayGio: false,
              noiAnTang: '',
              nguoiThoCung: '',
              tieuSu: '',
              soDienThoai: '',
              diaChi: '',
              dongQuy2026: '',
              ghiChu: ''
            }
          }
        });
      }
    }

    updateModalField(field, val) {
      this.setState(st => {
        if (!st.memberModal) return null;
        return {
          memberModal: Object.assign({}, st.memberModal, {
            error: '',
            form: Object.assign({}, st.memberModal.form, { [field]: val })
          })
        };
      });
    }

    closeMemberModal() {
      this.setState({ memberModal: null });
    }

    saveMemberModal(e) {
      if (e && e.preventDefault) e.preventDefault();
      const modal = this.state.memberModal;
      if (!modal) return;
      const form = modal.form;
      const hoTen = String(form.hoTen || '').trim();
      if (!hoTen) {
        this.setState({
          memberModal: Object.assign({}, modal, { error: 'Vui lòng nhập Họ và tên thành viên.' })
        });
        return;
      }

      const cloned = JSON.parse(JSON.stringify(this.state.giaPha));
      const targetInfo = this.findNodeInTree(cloned.cuTo, modal.targetMa);
      if (!targetInfo) {
        this.setState({
          memberModal: Object.assign({}, modal, { error: 'Không tìm thấy vị trí thành viên trong cây gia phả.' })
        });
        return;
      }

      const applyFields = (obj, isSpouse) => {
        obj.hoTen = hoTen;
        const tenKhac = String(form.tenGoiKhac || '').trim();
        if (tenKhac) obj.tenGoiKhac = tenKhac; else delete obj.tenGoiKhac;

        if (form.gioiTinh) obj.gioiTinh = form.gioiTinh; else delete obj.gioiTinh;

        if (!isSpouse) {
          const tb = parseInt(String(form.thuBac || '').trim(), 10);
          if (!isNaN(tb) && tb > 0) obj.thuBac = tb; else delete obj.thuBac;

          const chi = String(form.chi || '').trim();
          if (chi) obj.chi = chi; else delete obj.chi;
        }

        const vaiVe = String(form.vaiVe || '').trim();
        if (vaiVe) obj.vaiVe = vaiVe; else delete obj.vaiVe;

        const namSinh = this.parseBirthInput(form.namSinh);
        if (namSinh !== undefined) obj.namSinh = namSinh; else delete obj.namSinh;

        if (form.laQuanTriChi) obj.laQuanTriChi = true; else delete obj.laQuanTriChi;

        const hauSu = this.buildHauSuFromForm(form);
        if (hauSu) obj.hauSu = hauSu; else delete obj.hauSu;

        const lienHe = this.buildLienHeFromForm(form);
        if (lienHe) obj.lienHe = lienHe; else delete obj.lienHe;

        const ghiChu = String(form.ghiChu || '').trim();
        if (ghiChu) obj.ghiChu = ghiChu; else delete obj.ghiChu;
      };

      let newSelKey = modal.targetMa;
      let noticeMsg = '';
      const nextCollapsed = Object.assign({}, this.state.collapsedMap);

      if (modal.mode === 'edit') {
        applyFields(targetInfo.node, targetInfo.isSpouse);
        // Sắp xếp lại thứ tự các con nếu đổi thuBac
        if (!targetInfo.isSpouse && targetInfo.parentNode && Array.isArray(targetInfo.parentNode.con)) {
          targetInfo.parentNode.con.sort((a, b) => (a.thuBac || 999) - (b.thuBac || 999));
        }
        noticeMsg = 'Đã cập nhật thông tin "' + hoTen + '" và tự động lưu trên trình duyệt. Bấm "Xuất JSON" nếu muốn tải file sao lưu.';
      } else if (modal.mode === 'addChild') {
        const newMa = this.generateChildId(cloned.cuTo, targetInfo.doi + 1);
        const childObj = { ma: newMa };
        applyFields(childObj, false);
        if (!Array.isArray(targetInfo.node.con)) targetInfo.node.con = [];
        targetInfo.node.con.push(childObj);
        targetInfo.node.con.sort((a, b) => (a.thuBac || 999) - (b.thuBac || 999));
        delete nextCollapsed[modal.targetMa];
        newSelKey = newMa;
        noticeMsg = 'Đã thêm con "' + hoTen + '" (' + newMa + ') dưới nhánh ' + targetInfo.node.hoTen + ' và tự động lưu.';
      } else if (modal.mode === 'addSpouse') {
        const newMa = this.generateSpouseId(cloned.cuTo, targetInfo.node.ma || modal.targetMa);
        const spouseObj = { ma: newMa };
        applyFields(spouseObj, true);
        const curSpouses = this.layDanhSachVoChong(targetInfo.node);
        curSpouses.push(spouseObj);
        targetInfo.node.voChong = curSpouses.length === 1 ? curSpouses[0] : curSpouses;
        newSelKey = newMa;
        noticeMsg = 'Đã thêm vợ/chồng "' + hoTen + '" cho ' + targetInfo.node.hoTen + ' và tự động lưu.';
      }

      this.persistGiaPha(cloned);
      this.setState({
        giaPha: cloned,
        isCustomData: true,
        selKey: newSelKey,
        collapsedMap: nextCollapsed,
        memberModal: null,
        importNotice: { type: 'ok', text: noticeMsg }
      });
    }

    deleteMemberFromModal() {
      const modal = this.state.memberModal;
      if (!modal || modal.mode !== 'edit' || modal.isRoot) return;
      const cloned = JSON.parse(JSON.stringify(this.state.giaPha));
      const targetInfo = this.findNodeInTree(cloned.cuTo, modal.targetMa);
      if (!targetInfo || !targetInfo.parentNode) return;

      const deletedName = targetInfo.node.hoTen;
      const parentMa = targetInfo.parentNode.ma || 'root';

      if (targetInfo.isSpouse) {
        const curSpouses = this.layDanhSachVoChong(targetInfo.parentNode);
        curSpouses.splice(targetInfo.spouseIdx, 1);
        if (curSpouses.length === 0) delete targetInfo.parentNode.voChong;
        else if (curSpouses.length === 1) targetInfo.parentNode.voChong = curSpouses[0];
        else targetInfo.parentNode.voChong = curSpouses;
      } else if (Array.isArray(targetInfo.parentNode.con)) {
        targetInfo.parentNode.con.splice(targetInfo.childIdx, 1);
        if (targetInfo.parentNode.con.length === 0) delete targetInfo.parentNode.con;
      }

      this.persistGiaPha(cloned);
      this.setState({
        giaPha: cloned,
        isCustomData: true,
        selKey: parentMa,
        drawerOpen: false,
        activeBranch: this.state.activeBranch === modal.targetMa ? 'ALL' : this.state.activeBranch,
        memberModal: null,
        importNotice: {
          type: 'ok',
          text: 'Đã xóa "' + deletedName + '" khỏi cây gia phả và tự động lưu trên trình duyệt.'
        }
      });
    }

    renderMemberModal() {
      const modal = this.state.memberModal;
      if (!modal) return null;
      const h = React.createElement;
      const f = modal.form;
      const setField = (k, v) => this.updateModalField(k, v);

      const titleMap = {
        edit: 'Chỉnh sửa thông tin thành viên',
        addChild: 'Thêm con trực hệ (Đời ' + modal.targetGen + ')',
        addSpouse: 'Thêm vợ / chồng'
      };
      const subMap = {
        edit: 'Đang sửa: ' + modal.targetName + ' (' + modal.targetMa + ' · Đời ' + modal.targetGen + ')',
        addChild: 'Thêm con trực tiếp dưới: ' + modal.targetName + ' (' + modal.targetMa + ')',
        addSpouse: 'Thêm vợ/chồng cho: ' + modal.targetName + ' (' + modal.targetMa + ')'
      };

      const labelStyle = { display: 'block', fontSize: 12, fontWeight: 700, color: '#2B2D42', marginBottom: 5 };
      const inputStyle = {
        width: '100%', minHeight: 42, boxSizing: 'border-box',
        border: '1.5px solid #E5DED2', borderRadius: 10, padding: '8px 12px',
        fontSize: 13.5, fontFamily: "'Be Vietnam Pro', sans-serif",
        background: '#FFFFFF', color: '#2B2D42'
      };
      const textareaStyle = Object.assign({}, inputStyle, { minHeight: 74, resize: 'vertical', lineHeight: 1.5 });
      const grid2 = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 };

      const textField = (label, key, placeholder, required) => h('div', null,
        h('label', { style: labelStyle }, label, required ? h('span', { style: { color: '#8B0000' } }, ' *') : null),
        h('input', {
          type: 'text',
          value: f[key],
          placeholder: placeholder || '',
          onChange: e => setField(key, e.target.value),
          style: inputStyle
        })
      );

      return h('div', {
        className: 'gp-modal-overlay',
        onClick: () => this.closeMemberModal()
      },
        h('div', {
          className: 'gp-modal-card',
          onClick: e => e.stopPropagation()
        },
          // Header
          h('div', {
            style: {
              background: '#8B0000', borderBottom: '3px solid #D4AF37',
              padding: '16px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12
            }
          },
            h('div', null,
              h('div', { style: { fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#FFFFFF' } }, titleMap[modal.mode]),
              h('div', { style: { fontSize: 12, color: '#F2D7D7', marginTop: 3 } }, subMap[modal.mode])
            ),
            h('button', {
              type: 'button',
              onClick: () => this.closeMemberModal(),
              style: {
                minWidth: 40, minHeight: 40, borderRadius: 10, border: '1px solid rgba(212,175,55,0.5)',
                background: 'rgba(255,255,255,0.12)', color: '#FFFFFF', fontSize: 18, cursor: 'pointer'
              }
            }, '✕')
          ),

          // Body form (scrollable)
          h('form', {
            onSubmit: e => this.saveMemberModal(e),
            style: { padding: '20px 22px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14 }
          },
            modal.error ? h('div', {
              style: {
                background: '#FDECEC', border: '1px solid #E5A3A3', color: '#8B0000',
                borderRadius: 10, padding: '10px 14px', fontSize: 13, fontWeight: 600
              }
            }, modal.error) : null,

            h('div', { style: grid2 },
              textField('Họ và tên', 'hoTen', 'VD: Nguyễn Văn An', true),
              textField('Tên gọi khác (tên tự / tên thường gọi)', 'tenGoiKhac', 'VD: Ô. Hiền, Bà Hòe', false)
            ),

            h('div', { style: grid2 },
              h('div', null,
                h('label', { style: labelStyle }, 'Giới tính'),
                h('select', {
                  value: f.gioiTinh,
                  onChange: e => setField('gioiTinh', e.target.value),
                  style: inputStyle
                },
                  h('option', { value: 'Nam' }, 'Nam'),
                  h('option', { value: 'Nữ' }, 'Nữ'),
                  h('option', { value: 'Không rõ' }, 'Không rõ')
                )
              ),
              textField('Năm sinh', 'namSinh', 'VD: 1988 hoặc 1965?', false)
            ),

            !modal.isSpouse ? h('div', { style: grid2 },
              textField('Thứ bậc trong nhà (số thứ tự)', 'thuBac', 'VD: 1, 2, 3…', false),
              textField('Chi / Nhánh (để trống sẽ kế thừa từ cha)', 'chi', 'VD: Nhánh 1 - Nguyễn Văn Truy', false)
            ) : null,

            textField('Vai vế / Quan hệ', 'vaiVe', 'VD: Con trưởng của ông Nguyễn Văn A', false),

            // Checkboxes: Đã mất & Admin chi
            h('div', {
              style: {
                display: 'flex', gap: 18, flexWrap: 'wrap', padding: '10px 14px',
                background: '#FAF6EE', border: '1px solid #E5DED2', borderRadius: 10
              }
            },
              h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13.5, fontWeight: 600, color: '#2B2D42' } },
                h('input', {
                  type: 'checkbox',
                  checked: !!f.daMat,
                  onChange: e => setField('daMat', e.target.checked),
                  style: { width: 18, height: 18, accentColor: '#8B0000' }
                }),
                'Đã mất (nhập ngày giỗ / hậu sự)'
              ),
              h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13.5, fontWeight: 600, color: '#8A6D1F' } },
                h('input', {
                  type: 'checkbox',
                  checked: !!f.laQuanTriChi,
                  onChange: e => setField('laQuanTriChi', e.target.checked),
                  style: { width: 18, height: 18, accentColor: '#D4AF37' }
                }),
                'Gắn nhãn Admin chi'
              )
            ),

            // Nhóm Hậu sự (nếu đã mất) hoặc Liên hệ (nếu còn sống)
            f.daMat
              ? h('div', {
                  style: {
                    background: '#F7F5F0', border: '1px solid #E5DED2', borderRadius: 12,
                    padding: 14, display: 'flex', flexDirection: 'column', gap: 12
                  }
                },
                  h('div', { style: { fontSize: 12.5, fontWeight: 700, color: '#8B0000', textTransform: 'uppercase', letterSpacing: 0.6 } }, 'Thông tin hậu sự & tiểu sử'),
                  h('div', { style: grid2 },
                    textField('Ngày / Năm mất', 'ngayMat', 'VD: 16/06/1997 hoặc 2010', false),
                    textField('Ngày giỗ (Âm lịch)', 'ngayGioAmLich', 'VD: 22 tháng Năm (Âm lịch)', false)
                  ),
                  h('div', { style: grid2 },
                    textField('Nơi an táng', 'noiAnTang', 'VD: Nghĩa trang dòng họ', false),
                    textField('Người bảo hộ nhang khói', 'nguoiThoCung', 'VD: Trưởng nam / con cháu', false)
                  ),
                  h('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: '#8A6D1F' } },
                    h('input', {
                      type: 'checkbox',
                      checked: !!f.homNayLaNgayGio,
                      onChange: e => setField('homNayLaNgayGio', e.target.checked),
                      style: { width: 17, height: 17, accentColor: '#D4AF37' }
                    }),
                    'Hiện biểu tượng ngọn nến (Hôm nay là ngày giỗ)'
                  ),
                  h('div', null,
                    h('label', { style: labelStyle }, 'Tiểu sử'),
                    h('textarea', {
                      value: f.tieuSu,
                      placeholder: 'Ghi chép công đức, cuộc đời, sự nghiệp…',
                      onChange: e => setField('tieuSu', e.target.value),
                      style: textareaStyle
                    })
                  )
                )
              : h('div', {
                  style: {
                    background: '#F4F8F1', border: '1px solid #D5E4CB', borderRadius: 12,
                    padding: 14, display: 'flex', flexDirection: 'column', gap: 12
                  }
                },
                  h('div', { style: { fontSize: 12.5, fontWeight: 700, color: '#4C7A2E', textTransform: 'uppercase', letterSpacing: 0.6 } }, 'Thông tin liên hệ (người còn sống)'),
                  h('div', { style: grid2 },
                    textField('Số điện thoại', 'soDienThoai', 'VD: 0912 345 678', false),
                    textField('Đóng quỹ 2026 (VNĐ)', 'dongQuy2026', 'VD: 1000000', false)
                  ),
                  textField('Địa chỉ', 'diaChi', 'VD: Đông Anh, Hà Nội', false)
                ),

            h('div', null,
              h('label', { style: labelStyle }, 'Ghi chú đối chiếu phả đồ'),
              h('textarea', {
                value: f.ghiChu,
                placeholder: 'Ghi chú nguồn ảnh, cần đối chiếu năm sinh/mất…',
                onChange: e => setField('ghiChu', e.target.value),
                style: Object.assign({}, textareaStyle, { minHeight: 58 })
              })
            ),

            // Xác nhận xóa inline (nếu bấm Xóa)
            modal.confirmDelete ? h('div', {
              style: {
                background: '#FDECEC', border: '1.5px solid #8B0000', borderRadius: 12,
                padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10
              }
            },
              h('div', { style: { fontSize: 13, fontWeight: 700, color: '#8B0000' } },
                'Xác nhận xóa "' + modal.targetName + '"' + (modal.descCount > 0 ? (' cùng toàn bộ ' + modal.descCount + ' hậu duệ thuộc nhánh này') : '') + '?'
              ),
              h('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
                h('button', {
                  type: 'button',
                  onClick: () => this.deleteMemberFromModal(),
                  style: {
                    minHeight: 40, padding: '0 16px', borderRadius: 10, border: 'none',
                    background: '#8B0000', color: '#FFFFFF', fontSize: 13, fontWeight: 700, cursor: 'pointer',
                    fontFamily: "'Be Vietnam Pro', sans-serif"
                  }
                }, 'Đồng ý xóa'),
                h('button', {
                  type: 'button',
                  onClick: () => this.setState(st => ({ memberModal: Object.assign({}, st.memberModal, { confirmDelete: false }) })),
                  style: {
                    minHeight: 40, padding: '0 16px', borderRadius: 10, border: '1px solid #E5DED2',
                    background: '#FFFFFF', color: '#2B2D42', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                    fontFamily: "'Be Vietnam Pro', sans-serif"
                  }
                }, 'Không xóa')
              )
            ) : null,

            // Footer buttons
            h('div', {
              style: {
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                gap: 10, flexWrap: 'wrap', paddingTop: 10, borderTop: '1px solid #F0EBE0'
              }
            },
              (modal.mode === 'edit' && !modal.isRoot && !modal.confirmDelete)
                ? h('button', {
                    type: 'button',
                    onClick: () => this.setState(st => ({ memberModal: Object.assign({}, st.memberModal, { confirmDelete: true }) })),
                    style: {
                      minHeight: 46, padding: '0 16px', borderRadius: 10, border: '1.5px solid #E5A3A3',
                      background: '#FFF5F5', color: '#8B0000', fontSize: 13, fontWeight: 700, cursor: 'pointer',
                      fontFamily: "'Be Vietnam Pro', sans-serif"
                    }
                  }, 'Xóa thành viên')
                : h('div'),
              h('div', { style: { display: 'flex', gap: 10, flexWrap: 'wrap' } },
                h('button', {
                  type: 'button',
                  onClick: () => this.closeMemberModal(),
                  style: {
                    minHeight: 46, padding: '0 18px', borderRadius: 10, border: '1.5px solid #E5DED2',
                    background: '#FFFFFF', color: '#6C757D', fontSize: 14, fontWeight: 600, cursor: 'pointer',
                    fontFamily: "'Be Vietnam Pro', sans-serif"
                  }
                }, 'Hủy'),
                h('button', {
                  type: 'submit',
                  style: {
                    minHeight: 46, padding: '0 22px', borderRadius: 10, border: '2px solid #D4AF37',
                    background: '#8B0000', color: '#FFFFFF', fontSize: 14, fontWeight: 700, cursor: 'pointer',
                    fontFamily: "'Be Vietnam Pro', sans-serif"
                  }
                }, modal.mode === 'edit' ? 'Lưu thay đổi' : 'Thêm vào gia phả')
              )
            )
          )
        )
      );
    }

    // Tính trước bản đồ cha-con, số hậu duệ từng nhánh và nhánh Đời 2 tương ứng
    buildTreeMeta(cuTo) {
      const descCounts = {};
      const parentMap = {};
      const branchMap = {};
      const genMap = {};

      const walk = (nguoi, doi, path, parentId, branchId) => {
        const ma = nguoi.ma || path;
        const curBranch = doi === 2 ? ma : branchId;
        parentMap[ma] = parentId;
        branchMap[ma] = curBranch;
        genMap[ma] = doi;

        this.layDanhSachVoChong(nguoi).forEach((vc, idx) => {
          const maVc = vc.ma || (path + '_vc_' + idx);
          parentMap[maVc] = ma;
          branchMap[maVc] = curBranch;
          genMap[maVc] = doi;
        });

        const dsCon = nguoi.con || [];
        let totalDesc = 0;
        dsCon.forEach((con, idx) => {
          totalDesc += 1 + walk(con, doi + 1, path + '_' + idx, ma, curBranch);
        });

        descCounts[ma] = { direct: dsCon.length, total: totalDesc };
        return totalDesc;
      };

      walk(cuTo, 1, 'root', null, 'ALL');
      return { descCounts, parentMap, branchMap, genMap };
    }

    flattenFamily(cuTo) {
      const danhSach = [];
      const duyetCay = (nguoi, doiHienTai, chiMacDinh, path, laVoChong) => {
        const ma = nguoi.ma || path;
        const doi = nguoi.doi || doiHienTai;
        const chi = nguoi.chi || chiMacDinh || '';
        const lienHe = nguoi.lienHe || {};
        const hauSu = nguoi.hauSu || {};

        danhSach.push({
          k: ma,
          name: nguoi.hoTen,
          altName: nguoi.tenGoiKhac || '',
          gender: nguoi.gioiTinh || '',
          order: nguoi.thuBac,
          isSpouse: !!laVoChong,
          gen: doi,
          born: nguoi.namSinh,
          died: hauSu.namMat,
          deathDate: hauSu.ngayMat || '',
          candle: !!hauSu.homNayLaNgayGio,
          badge: !!nguoi.laQuanTriChi,
          chi,
          rel: nguoi.vaiVe || '',
          gio: hauSu.ngayGioAmLich || hauSu.ngayGio || '',
          grave: hauSu.noiAnTang || '',
          custodian: hauSu.nguoiThoCung || '',
          bio: hauSu.tieuSu || '',
          note: nguoi.ghiChu || '',
          phone: lienHe.soDienThoai || '',
          address: lienHe.diaChi || '',
          fund: lienHe.dongQuy2026
        });

        this.layDanhSachVoChong(nguoi).forEach((vc, idx) => {
          duyetCay(vc, doi, chi, path + '_vc_' + idx, true);
        });
        (nguoi.con || []).forEach((con, idx) => {
          duyetCay(con, doi + 1, chi, path + '_' + idx, false);
        });
      };

      duyetCay(cuTo, 1, '', 'root', false);
      return danhSach;
    }

    getInitials(name) {
      const clean = (name || '').trim();
      if (!clean) return '?';
      const low = clean.toLowerCase();
      if (low.indexOf('không rõ') === 0) return '?';
      if (/^\d+/.test(clean)) return clean.match(/^\d+/)[0] + '+';
      const parts = clean.split(/\s+/);
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return ((parts[parts.length - 2][0] || '') + (parts[parts.length - 1][0] || '')).toUpperCase();
    }

    enrich(r, q, showCandles) {
      const deceased = !!(r.died || r.deathDate);
      const qNorm = (q || '').trim().toLowerCase();
      const haystack = [r.name, r.altName, r.k, r.chi, 'đời ' + r.gen, r.born, r.deathDate, r.note].join(' ').toLowerCase();
      const hit = !!(qNorm && haystack.includes(qNorm));

      const bornTxt = r.born !== undefined && r.born !== null && r.born !== '' ? String(r.born) : '';
      const diedTxt = r.died !== undefined && r.died !== null && r.died !== '' ? String(r.died) : '';
      let lifeSub = '';
      if (deceased) {
        lifeSub = (bornTxt || '?') + '–' + (diedTxt && diedTxt !== 'Chưa rõ' ? diedTxt : '?');
      } else if (bornTxt) {
        lifeSub = 'SN ' + bornTxt;
      } else {
        lifeSub = r.isSpouse ? 'Vợ/Chồng' : 'Chưa rõ SN';
      }

      let statusLabel = 'Chưa ghi nhận mất';
      if (deceased) {
        statusLabel = 'Đã mất' + (r.deathDate ? ' (' + r.deathDate + ')' : (diedTxt ? ' (' + diedTxt + ')' : ''));
      } else if (bornTxt) {
        statusLabel = 'Sinh năm ' + bornTxt;
      }

      return Object.assign({}, r, {
        deceased,
        hit,
        lifeSub,
        initials: this.getInitials(r.name),
        borderColor: hit ? '#D4AF37' : (deceased ? '#6C757D' : (r.isSpouse ? '#C9B896' : '#7BA05B')),
        avatarBg: deceased ? '#6C757D' : (r.isSpouse ? '#9A6B2F' : '#8B0000'),
        avatarFilter: deceased ? 'grayscale(1)' : 'none',
        candle: !!(showCandles && r.candle),
        sub: 'Đời ' + r.gen + ' · ' + lifeSub,
        verticalSub: 'Đ' + r.gen + (lifeSub && lifeSub !== 'Chưa rõ SN' ? ' · ' + lifeSub : ''),
        genChi: 'Đời thứ ' + r.gen + (r.chi ? ' · ' + r.chi : ''),
        statusLabel,
        statusBg: deceased ? '#EDEDED' : '#EAF3E3',
        statusColor: deceased ? '#6C757D' : '#4C7A2E',
        gioDate: r.gio || ''
      });
    }

    toggleCollapse(ma) {
      this.setState(st => {
        const next = Object.assign({}, st.collapsedMap);
        if (next[ma]) delete next[ma];
        else next[ma] = true;
        return { collapsedMap: next };
      });
    }

    collapseFromGen(minGen) {
      if (!this.state.giaPha || !this.state.giaPha.cuTo) return;
      const meta = this.buildTreeMeta(this.state.giaPha.cuTo);
      const next = {};
      Object.keys(meta.descCounts).forEach(ma => {
        if (meta.genMap[ma] >= minGen && meta.descCounts[ma].direct > 0) {
          next[ma] = true;
        }
      });
      this.setState({ collapsedMap: next });
    }

    expandAll() {
      this.setState({ collapsedMap: {} });
    }

    openFromSearch(ma, meta) {
      this.setState(st => {
        const nextCollapsed = Object.assign({}, st.collapsedMap);
        let cur = meta.parentMap[ma];
        while (cur) {
          delete nextCollapsed[cur];
          cur = meta.parentMap[cur];
        }
        const targetBranch = meta.branchMap[ma];
        const nextBranch = (st.activeBranch !== 'ALL' && targetBranch && targetBranch !== 'ALL' && st.activeBranch !== targetBranch)
          ? targetBranch
          : st.activeBranch;
        return {
          collapsedMap: nextCollapsed,
          activeBranch: nextBranch,
          selKey: ma,
          drawerOpen: true
        };
      });
    }

    renderToggleBtn(opts) {
      const h = React.createElement;
      if (!opts || !opts.hasChildren) return null;
      const collapsed = !!opts.isCollapsed;
      const tip = collapsed
        ? 'Mở rộng nhánh con (' + opts.directCount + ' con, ' + opts.descCount + ' hậu duệ)'
        : 'Thu gọn nhánh con (' + opts.descCount + ' hậu duệ)';
      return h('button', {
        type: 'button',
        className: 'gp-toggle-btn',
        title: tip,
        onClick: e => { e.stopPropagation(); opts.onToggle(); },
        style: {
          position: 'absolute',
          bottom: -12,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 4,
          height: 22,
          minWidth: collapsed ? 32 : 22,
          padding: collapsed ? '0 7px' : '0 5px',
          borderRadius: 999,
          border: collapsed ? '1.5px solid #D4AF37' : '1.5px solid #C9B896',
          background: collapsed ? '#8B0000' : '#FFFFFF',
          color: collapsed ? '#FFFFFF' : '#8B0000',
          fontSize: 11,
          fontWeight: 700,
          lineHeight: 1,
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: collapsed ? '0 2px 6px rgba(139,0,0,0.3)' : '0 1px 3px rgba(43,45,66,0.14)',
          fontFamily: "'Be Vietnam Pro', sans-serif"
        }
      }, collapsed ? '+' + opts.descCount : '−');
    }

    renderCandleBadge(m, isVertical) {
      const h = React.createElement;
      if (!m.candle) return null;
      return h('div', {
        title: 'Hôm nay là ngày giỗ (theo lịch Âm)',
        style: {
          position: 'absolute',
          top: isVertical ? -9 : -11,
          right: isVertical ? -7 : -9,
          width: isVertical ? 22 : 26,
          height: isVertical ? 22 : 26,
          background: '#FFF8E7',
          border: '1px solid #D4AF37',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 1px 5px rgba(212,175,55,0.55)',
          zIndex: 3
        }
      },
        h('svg', { width: isVertical ? 10 : 12, height: isVertical ? 13 : 15, viewBox: '0 0 12 15' },
          h('path', {
            d: 'M6 0 C7.5 2.2 9 3.6 9 5.6 A3 3 0 0 1 3 5.6 C3 3.6 4.5 2.2 6 0 Z',
            fill: '#D4AF37',
            style: { animation: 'flicker 1.4s ease-in-out infinite', transformOrigin: '6px 8px' }
          }),
          h('rect', { x: 5, y: 9.5, width: 2, height: 5, rx: 1, fill: '#8B0000' })
        )
      );
    }

    renderMemberCard(m, opts) {
      const h = React.createElement;
      const isVertical = !!(opts && opts.isVertical);
      const hasChildren = !!(opts && opts.hasChildren);

      if (isVertical) {
        return h('div', {
          key: m.k,
          className: 'gp-member-card',
          onClick: () => this.openMember(m.k),
          style: {
            cursor: 'pointer',
            width: 'auto',
            minWidth: 46,
            minHeight: 156,
            boxSizing: 'border-box',
            background: m.hit ? '#FFFDF5' : '#FFFFFF',
            border: (m.hit ? '2.5px' : '2px') + ' solid ' + m.borderColor,
            borderRadius: 10,
            padding: hasChildren ? '8px 6px 20px' : '8px 6px 10px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            boxShadow: m.hit ? '0 0 0 3px rgba(212,175,55,0.28)' : '0 2px 6px rgba(43,45,66,0.08)',
            position: 'relative',
            fontFamily: "'Be Vietnam Pro', sans-serif"
          }
        },
          h('div', {
            style: {
              width: 24, height: 24, borderRadius: '50%', background: m.avatarBg, color: '#FFFFFF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: 9.5, filter: m.avatarFilter, flexShrink: 0
            }
          }, m.initials),
          h('div', {
            style: {
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              display: 'block',
              textAlign: 'left',
              paddingTop: 2
            }
          },
            h('div', {
              style: { fontWeight: 600, fontSize: 12.5, color: '#2B2D42', lineHeight: 1.35, whiteSpace: 'nowrap' }
            }, m.name),
            m.altName ? h('div', {
              style: { fontSize: 10, color: '#8A6D1F', fontStyle: 'italic', lineHeight: 1.25, whiteSpace: 'nowrap' }
            }, '(' + m.altName + ')') : null,
            h('div', {
              style: { fontSize: 10.5, color: '#6C757D', lineHeight: 1.25, whiteSpace: 'nowrap' }
            }, m.verticalSub)
          ),
          m.badge ? h('div', {
            style: {
              background: '#FDF6E3', border: '1px solid #D4AF37', color: '#8A6D1F',
              fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 999,
              marginTop: 'auto', whiteSpace: 'nowrap'
            }
          }, 'Admin') : null,
          this.renderCandleBadge(m, true),
          this.renderToggleBtn(opts)
        );
      }

      return h('div', {
        key: m.k,
        className: 'gp-member-card',
        onClick: () => this.openMember(m.k),
        style: {
          cursor: 'pointer', width: 176, minHeight: 64, boxSizing: 'border-box',
          background: m.hit ? '#FFFDF5' : '#FFFFFF',
          border: (m.hit ? '2.5px' : '2px') + ' solid ' + m.borderColor,
          borderRadius: 10, padding: hasChildren ? '9px 11px 16px' : '9px 11px',
          display: 'flex', alignItems: 'center', gap: 9,
          boxShadow: m.hit ? '0 0 0 3px rgba(212,175,55,0.28)' : '0 2px 6px rgba(43,45,66,0.08)',
          position: 'relative', fontFamily: "'Be Vietnam Pro', sans-serif"
        }
      },
        h('div', {
          style: {
            width: 38, height: 38, borderRadius: '50%', background: m.avatarBg, color: '#FFFFFF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 13, filter: m.avatarFilter, flexShrink: 0
          }
        }, m.initials),
        h('div', { style: { minWidth: 0, flex: 1 } },
          h('div', { style: { fontWeight: 600, fontSize: 12.5, color: '#2B2D42', lineHeight: 1.3 } }, m.name),
          m.altName ? h('div', { style: { fontSize: 10.5, color: '#8A6D1F', marginTop: 1, fontStyle: 'italic' } }, '(' + m.altName + ')') : null,
          h('div', { style: { fontSize: 11, color: '#6C757D', marginTop: 2 } }, m.sub),
          m.badge ? h('div', {
            style: {
              display: 'inline-flex', alignItems: 'center', gap: 4, background: '#FDF6E3',
              border: '1px solid #D4AF37', color: '#8A6D1F', fontSize: 10, fontWeight: 600,
              padding: '1px 7px', borderRadius: 999, marginTop: 4
            }
          }, 'Admin chi') : null
        ),
        this.renderCandleBadge(m, false),
        this.renderToggleBtn(opts)
      );
    }

    // Chế độ Danh sách phả hệ dạng mục lục (tối ưu đọc & chạm trên điện thoại, không cần cuộn ngang)
    renderOutlineList(cuTo, ms, branchFilter, collapsedMap, descCounts) {
      const h = React.createElement;
      const rows = [];

      const walk = (nguoi, doi, path, depth) => {
        const ma = nguoi.ma || path;
        const m = ms[ma];
        if (!m) return;
        const dsVoChong = this.layDanhSachVoChong(nguoi);
        let dsCon = nguoi.con || [];
        if (path === 'root' && branchFilter && branchFilter !== 'ALL') {
          dsCon = dsCon.filter((c, i) => (c.ma || ('root_' + i)) === branchFilter);
        }

        const hasChildren = dsCon.length > 0;
        const isCollapsed = !!collapsedMap[ma];
        const countInfo = descCounts[ma] || { direct: dsCon.length, total: dsCon.length };
        const indentPx = Math.min(depth * 14, 70);

        rows.push(
          h('div', {
            key: ma,
            className: 'gp-outline-row',
            onClick: () => this.openMember(ma),
            style: {
              paddingLeft: 12 + indentPx,
              background: m.hit ? '#FFFDF5' : (doi === 1 ? '#FBF7EE' : '#FFFFFF'),
              borderLeft: m.hit ? '4px solid #D4AF37' : ('3px solid ' + (doi <= 2 ? '#8B0000' : (m.deceased ? '#B8B5AE' : '#7BA05B')))
            }
          },
            hasChildren
              ? h('button', {
                  type: 'button',
                  onClick: e => { e.stopPropagation(); this.toggleCollapse(ma); },
                  title: isCollapsed ? 'Mở rộng nhánh' : 'Thu gọn nhánh',
                  style: {
                    width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                    border: '1px solid ' + (isCollapsed ? '#D4AF37' : '#E5DED2'),
                    background: isCollapsed ? '#8B0000' : '#F5F1E8',
                    color: isCollapsed ? '#FFFFFF' : '#2B2D42',
                    fontSize: 13, fontWeight: 700, cursor: 'pointer',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center'
                  }
                }, isCollapsed ? '▸' : '▾')
              : h('span', { style: { width: 30, textAlign: 'center', color: '#C9B896', fontSize: 12, flexShrink: 0 } }, '•'),

            h('div', {
              style: {
                width: 34, height: 34, borderRadius: '50%', background: m.avatarBg, color: '#FFFFFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: 12, filter: m.avatarFilter, flexShrink: 0
              }
            }, m.initials),

            h('div', { style: { flex: 1, minWidth: 0 } },
              h('div', { style: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' } },
                h('span', { style: { fontWeight: 700, fontSize: 14, color: '#2B2D42' } }, m.name),
                m.altName ? h('span', { style: { fontSize: 11.5, color: '#8A6D1F', fontStyle: 'italic' } }, '(' + m.altName + ')') : null,
                h('span', {
                  style: {
                    fontSize: 10.5, fontWeight: 700, padding: '1px 7px', borderRadius: 999,
                    background: '#F5F1E8', color: '#8B0000'
                  }
                }, 'Đời ' + m.gen),
                m.badge ? h('span', {
                  style: {
                    fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 999,
                    background: '#FDF6E3', border: '1px solid #D4AF37', color: '#8A6D1F'
                  }
                }, 'Admin chi') : null
              ),
              h('div', { style: { fontSize: 12, color: '#6C757D', marginTop: 2 } },
                m.lifeSub + (m.chi && doi <= 2 ? ' · ' + m.chi : '')
              ),
              dsVoChong.length > 0 ? h('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 5 } },
                dsVoChong.map((vc, idx) => {
                  const maVc = vc.ma || (path + '_vc_' + idx);
                  const mv = ms[maVc];
                  if (!mv) return null;
                  return h('span', {
                    key: maVc,
                    onClick: e => { e.stopPropagation(); this.openMember(maVc); },
                    style: {
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      fontSize: 11.5, fontWeight: 600, padding: '3px 9px', borderRadius: 999,
                      background: mv.hit ? '#FFF8E7' : '#FAF6EE',
                      border: '1px solid ' + (mv.hit ? '#D4AF37' : '#E5DED2'),
                      color: '#5C4708'
                    }
                  }, '⚭ ' + mv.name + (mv.lifeSub && mv.lifeSub !== 'Vợ/Chồng' ? ' (' + mv.lifeSub + ')' : ''));
                })
              ) : null
            ),

            hasChildren ? h('span', {
              style: {
                fontSize: 11, fontWeight: 700, color: isCollapsed ? '#FFFFFF' : '#6C757D',
                background: isCollapsed ? '#8B0000' : '#F5F1E8',
                padding: '3px 8px', borderRadius: 999, flexShrink: 0
              }
            }, isCollapsed ? ('+' + countInfo.total) : (dsCon.length + ' con')) : null
          )
        );

        if (hasChildren && !isCollapsed) {
          dsCon.forEach((con, idx) => walk(con, doi + 1, path + '_' + idx, depth + 1));
        }
      };

      walk(cuTo, 1, 'root', 0);
      return h('div', null, rows);
    }

    renderTreePlaceholder(loading, errorMsg) {
      const h = React.createElement;
      if (loading) {
        return h('div', {
          style: {
            padding: '56px 24px', textAlign: 'center', maxWidth: 460,
            fontFamily: "'Be Vietnam Pro', sans-serif", color: '#6C757D'
          }
        },
          h('div', {
            style: {
              width: 34, height: 34, margin: '0 auto 14px',
              border: '3px solid #E5DED2', borderTopColor: '#8B0000',
              borderRadius: '50%', animation: 'spin 0.8s linear infinite'
            }
          }),
          h('div', { style: { fontSize: 15, fontWeight: 700, color: '#2B2D42' } }, 'Đang tải dữ liệu gia phả…'),
          h('div', { style: { fontSize: 12.5, marginTop: 6 } }, 'Đang đọc từ tệp ' + this.DATA_URL)
        );
      }

      return h('div', {
        style: {
          padding: '36px 24px', textAlign: 'center', maxWidth: 560,
          background: '#FFFDF8', border: '1.5px dashed #D4AF37', borderRadius: 14,
          fontFamily: "'Be Vietnam Pro', sans-serif"
        }
      },
        h('div', {
          style: { fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#8B0000' }
        }, 'Chưa nạp được tệp dữ liệu gia-pha.json'),
        h('p', {
          style: { margin: '10px 0 0', fontSize: 13.5, lineHeight: 1.65, color: '#2B2D42' }
        }, errorMsg || 'Vui lòng chọn file gia-pha.json từ máy để hiển thị sơ đồ cây gia phả.'),
        h('div', { style: { display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 18 } },
          h('button', {
            type: 'button',
            onClick: () => { if (this.fileInputRef.current) this.fileInputRef.current.click(); },
            style: {
              minHeight: 46, padding: '0 20px', borderRadius: 10,
              border: '2px solid #D4AF37', background: '#8B0000', color: '#FFFFFF',
              fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: "'Be Vietnam Pro', sans-serif"
            }
          }, 'Chọn file gia-pha.json'),
          h('button', {
            type: 'button',
            onClick: () => this.fetchFamilyJson(false),
            style: {
              minHeight: 46, padding: '0 18px', borderRadius: 10,
              border: '1.5px solid #E5DED2', background: '#FFFFFF', color: '#2B2D42',
              fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: "'Be Vietnam Pro', sans-serif"
            }
          }, 'Thử tải lại tự động')
        )
      );
    }

    renderTreeNode(nguoi, ms, path, branchFilter, gen, verticalFromGen3, collapsedMap, descCounts) {
      const h = React.createElement;
      const ma = nguoi.ma || path;
      const dsVoChong = this.layDanhSachVoChong(nguoi);
      let dsCon = nguoi.con || [];

      if (path === 'root' && branchFilter && branchFilter !== 'ALL') {
        dsCon = dsCon.filter((c, i) => (c.ma || ('root_' + i)) === branchFilter);
      }

      const isVertical = !!(verticalFromGen3 && gen >= 3);
      const hasChildren = dsCon.length > 0;
      const isCollapsed = !!collapsedMap[ma];
      const countInfo = descCounts[ma] || { direct: dsCon.length, total: dsCon.length };
      const linkWidth = isVertical ? 8 : 18;

      const mainCard = this.renderMemberCard(ms[ma], {
        isVertical,
        hasChildren,
        isCollapsed,
        directCount: dsCon.length,
        descCount: (path === 'root' && branchFilter && branchFilter !== 'ALL')
          ? dsCon.reduce((sum, c, idx) => {
              const cid = c.ma || ('root_' + idx);
              return sum + 1 + ((descCounts[cid] && descCounts[cid].total) || 0);
            }, 0)
          : countInfo.total,
        onToggle: () => this.toggleCollapse(ma)
      });

      const coupleItems = [mainCard];
      dsVoChong.forEach((vc, idx) => {
        const maVc = vc.ma || (path + '_vc_' + idx);
        coupleItems.push(
          h('div', { key: 'link_' + maVc, style: { width: linkWidth, height: 2, background: '#C9B896', alignSelf: 'center' } }),
          this.renderMemberCard(ms[maVc], { isVertical, hasChildren: false })
        );
      });

      const coupleRow = dsVoChong.length > 0
        ? h('div', { style: { display: 'flex', alignItems: isVertical ? 'stretch' : 'center' } }, coupleItems)
        : coupleItems[0];

      if (!hasChildren || isCollapsed) return coupleRow;

      const nextIsVertical = !!(verticalFromGen3 && (gen + 1) >= 3);
      const childPadX = nextIsVertical ? 4 : 10;
      const childPadTop = nextIsVertical ? 24 : 28;

      const childrenRow = h('div', { style: { display: 'flex', alignItems: 'flex-start' } },
        dsCon.map((con, idx) => {
          const childPath = path + '_' + idx;
          const isFirst = idx === 0;
          const isLast = idx === dsCon.length - 1;
          const horizontalLine = dsCon.length > 1
            ? h('div', {
                style: {
                  position: 'absolute', top: 0, height: 2, background: '#C9B896',
                  left: isFirst ? '50%' : 0,
                  right: isLast ? '50%' : 0
                }
              })
            : null;

          return h('div', {
            key: con.ma || childPath,
            style: {
              position: 'relative',
              padding: childPadTop + 'px ' + childPadX + 'px 0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }
          },
            horizontalLine,
            h('div', { style: { position: 'absolute', top: 0, left: '50%', width: 2, height: childPadTop, background: '#C9B896' } }),
            this.renderTreeNode(con, ms, childPath, null, gen + 1, verticalFromGen3, collapsedMap, descCounts)
          );
        })
      );

      return h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center' } },
        coupleRow,
        h('div', { style: { width: 2, height: 28, background: '#C9B896' } }),
        childrenRow
      );
    }

    openMember(k) {
      // Tránh mở nhầm drawer ngay sau khi vừa kéo chuột cuộn sơ đồ
      if (Date.now() - this._lastPanEnd < 180) return;
      this.setState({ selKey: k, drawerOpen: true });
    }

    selectBranch(branchId) {
      this.setState({ activeBranch: branchId }, () => {
        const el = this.treeRef.current;
        if (el) el.scrollTo({ top: 0, left: Math.max(0, (el.scrollWidth - el.clientWidth) / 2), behavior: 'smooth' });
      });
    }

    approve(r) {
      if (this.state.approvingId) return;
      this.setState({ approvingId: r.id });
      setTimeout(() => {
        this.setState(s => {
          const newPost = {
            id: Date.now(), type: 'ACHIEVEMENT', isNew: true, likes: 0,
            title: 'Bảng vàng Khuyến học: Vinh danh ' + r.name,
            body: 'Hội đồng Khuyến học trân trọng vinh danh ' + r.name + ' (Đời ' + r.gen + ') với thành tích: ' + r.achievement + '. Dòng họ đã trao thưởng ' + this.fmt(r.reward) + ' từ Quỹ Khuyến học 2026. Bài viết được hệ thống tạo tự động sau khi Admin phê duyệt.',
            author: 'Hệ thống Khuyến học (tự động)', time: '17/12/2026 · vừa xong'
          };
          const posts = s.posts.slice();
          posts.splice(1, 0, newPost);
          return {
            approvingId: null, showSuccess: true, lastApproved: r,
            funds: Object.assign({}, s.funds, { kh: s.funds.kh - r.reward }),
            requests: s.requests.map(x => x.id === r.id ? Object.assign({}, x, { status: 'APPROVED' }) : x),
            transactions: [{ by: 'Hệ thống (giao dịch ACID)', type: 'CHI', amount: r.reward, reason: 'Thưởng khuyến học — ' + r.name, at: '17/12/2026 17:40' }].concat(s.transactions),
            posts
          };
        });
      }, 1800);
    }

    renderConfetti() {
      const colors = ['#D4AF37', '#8B0000', '#2B2D42', '#E8C15A', '#B22222'];
      return React.createElement('div', { style: { position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', borderRadius: 18 } },
        Array.from({ length: 36 }, (_, i) => React.createElement('div', {
          key: i,
          style: {
            position: 'absolute', top: -24, left: ((i * 37) % 100) + '%',
            width: 8, height: i % 2 ? 13 : 8, background: colors[i % 5],
            borderRadius: i % 3 ? 2 : '50%',
            animation: 'confettiFall ' + (2 + (i % 5) * 0.45) + 's linear ' + ((i % 7) * 0.28) + 's infinite'
          }
        }))
      );
    }

    renderVals() {
      const s = this.state;
      const role = this.props.role || 'SUPER_ADMIN';
      const showCandles = this.props.showCandles !== false;
      const isSuper = role === 'SUPER_ADMIN';
      const canSeeSensitive = role !== 'MEMBER';
      const canEditTree = role !== 'MEMBER';
      const roleLabels = {
        SUPER_ADMIN: 'Quản trị tối cao (Super Admin)',
        BRANCH_ADMIN: 'Quản trị chi họ (Branch Admin)',
        MEMBER: 'Thành viên'
      };
      const roleShortLabels = {
        SUPER_ADMIN: 'Quản trị',
        BRANCH_ADMIN: 'Admin chi',
        MEMBER: 'Thành viên'
      };

      const giaPha = s.giaPha;
      const hasFamily = !!(giaPha && giaPha.cuTo);
      const meta = hasFamily
        ? this.buildTreeMeta(giaPha.cuTo)
        : { descCounts: {}, parentMap: {}, branchMap: {}, genMap: {} };
      const rawList = hasFamily ? this.flattenFamily(giaPha.cuTo) : [];
      const ms = {};
      let maxGen = 0;
      let directCount = 0;
      let spouseCount = 0;
      const searchHits = [];

      rawList.forEach(r => {
        if (r.gen > maxGen) maxGen = r.gen;
        if (r.isSpouse) spouseCount++;
        else directCount++;
        const enriched = this.enrich(r, s.q, showCandles);
        ms[r.k] = enriched;
        if (enriched.hit) searchHits.push(enriched);
      });

      const branchChildren = hasFamily ? (giaPha.cuTo.con || []) : [];
      const branchButtons = [
        {
          id: 'ALL',
          label: 'Tất cả (' + branchChildren.length + ' nhánh)',
          go: () => this.selectBranch('ALL'),
          style: 'min-height: 36px; padding: 0 13px; border-radius: 999px; font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap; flex-shrink: 0; font-family: \'Be Vietnam Pro\', sans-serif;' +
            (s.activeBranch === 'ALL'
              ? 'background: #8B0000; color: #FFFFFF; border: 1.5px solid #8B0000;'
              : 'background: #FFFFFF; color: #2B2D42; border: 1.5px solid #E5DED2;')
        }
      ].concat(branchChildren.map((child, idx) => {
        const cid = child.ma || ('root_' + idx);
        const active = s.activeBranch === cid;
        return {
          id: cid,
          label: child.chi || child.hoTen,
          go: () => this.selectBranch(cid),
          style: 'min-height: 36px; padding: 0 13px; border-radius: 999px; font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap; flex-shrink: 0; font-family: \'Be Vietnam Pro\', sans-serif;' +
            (active
              ? 'background: #8B0000; color: #FFFFFF; border: 1.5px solid #8B0000;'
              : 'background: #FFFFFF; color: #2B2D42; border: 1.5px solid #E5DED2;')
        };
      }));

      const searchResults = searchHits.slice(0, 15).map(m => ({
        label: m.name + (m.altName ? ' (' + m.altName + ')' : '') + ' · Đời ' + m.gen,
        open: () => this.openFromSearch(m.k, meta)
      }));

      const collapsedCount = Object.keys(s.collapsedMap).length;
      const emptySel = {
        k: '', name: s.loadingFamily ? 'Đang tải…' : 'Chưa có dữ liệu', altName: '', gender: '',
        isSpouse: false, gen: 0, born: '', died: '', deathDate: '', candle: false, badge: false,
        chi: '', rel: '', gio: '', grave: '', custodian: 'Chưa cập nhật',
        bio: '', note: '', phone: '', address: '', deceased: false, hit: false,
        initials: 'GP', borderColor: '#E5DED2', avatarBg: '#8B0000', avatarFilter: 'none',
        sub: '', verticalSub: '', genChi: '', statusLabel: s.loadingFamily ? 'Đang tải dữ liệu…' : 'Chưa nạp dữ liệu',
        statusBg: '#F5F1E8', statusColor: '#6C757D', gioDate: ''
      };
      const firstKey = rawList[0] ? rawList[0].k : 'root';
      const sel = ms[s.selKey] || ms[firstKey] || emptySel;
      const mask = '•••••••';
      const notice = s.importNotice;
      const isErrNotice = !!(notice && notice.type === 'err');

      const tabDefs = [
        { id: 'tree', label: 'Cây gia phả' }, { id: 'profile', label: 'Hồ sơ chi tiết' },
        { id: 'funds', label: 'Sổ thu chi' }, { id: 'feed', label: 'Bảng tin' }, { id: 'gold', label: 'Bảng vàng' }
      ];
      const tabs = tabDefs.map(t => ({
        label: t.label,
        go: () => this.setState({ screen: t.id, drawerOpen: false }),
        style: 'min-height: 52px; padding: 0 18px; border: none; background: none; cursor: pointer; font-family: \'Be Vietnam Pro\', sans-serif; font-size: 14px; white-space: nowrap;' +
          (s.screen === t.id
            ? 'color: #8B0000; font-weight: 700; border-bottom: 3px solid #8B0000;'
            : 'color: #6C757D; font-weight: 500; border-bottom: 3px solid transparent;')
      }));

      const selDrawerRows = [
        { label: 'Mã gia phả', value: sel.k },
        { label: 'Đời thứ', value: 'Đời ' + sel.gen },
        { label: 'Chi / Nhánh', value: sel.chi || '—' },
        { label: 'Vai vế', value: sel.rel || '—' }
      ];
      if (sel.altName) selDrawerRows.push({ label: 'Tên gọi khác', value: sel.altName });
      if (sel.gender) selDrawerRows.push({ label: 'Giới tính', value: sel.gender });
      selDrawerRows.push({
        label: sel.deceased ? 'Sinh – Mất' : 'Năm sinh',
        value: sel.deceased
          ? (sel.born || 'Chưa rõ') + ' – ' + (sel.deathDate || sel.died || 'Chưa rõ')
          : (sel.born ? String(sel.born) : 'Chưa rõ')
      });
      if (sel.note) selDrawerRows.push({ label: 'Ghi chú đối chiếu', value: sel.note });

      const selRows = sel.deceased ? [] : [
        { label: 'Mã gia phả', value: sel.k, ls: 'normal' },
        { label: 'Đời thứ', value: 'Đời ' + sel.gen, ls: 'normal' },
        { label: 'Chi / Nhánh', value: sel.chi || '—', ls: 'normal' },
        { label: 'Vai vế', value: sel.rel || '—', ls: 'normal' },
        { label: 'Tên gọi khác', value: sel.altName || '—', ls: 'normal' },
        { label: 'Giới tính', value: sel.gender || '—', ls: 'normal' },
        { label: 'Năm sinh', value: sel.born ? String(sel.born) : 'Chưa rõ', ls: 'normal' },
        { label: 'Ghi chú đối chiếu', value: sel.note || '—', ls: 'normal' },
        { label: 'Số điện thoại', value: canSeeSensitive ? (sel.phone || 'Chưa cập nhật') : mask, ls: canSeeSensitive ? 'normal' : '2px' },
        { label: 'Địa chỉ', value: canSeeSensitive ? (sel.address || 'Chưa cập nhật') : mask, ls: canSeeSensitive ? 'normal' : '2px' },
        { label: 'Đóng quỹ 2026', value: canSeeSensitive ? (sel.fund ? this.fmt(sel.fund) : 'Chưa cập nhật') : mask, ls: canSeeSensitive ? 'normal' : '2px' }
      ];

      const selCoreRows = sel.deceased ? [
        { label: 'Mã gia phả', value: sel.k },
        { label: 'Họ và tên', value: sel.name + (sel.altName ? ' (' + sel.altName + ')' : '') },
        { label: 'Đời thứ', value: 'Đời ' + sel.gen },
        { label: 'Chi / Nhánh', value: sel.chi || '—' },
        { label: 'Quan hệ trực hệ', value: sel.rel || '—' },
        { label: 'Năm sinh', value: sel.born ? String(sel.born) : 'Chưa rõ' },
        { label: 'Ngày / Năm mất', value: sel.deathDate || (sel.died ? String(sel.died) : 'Chưa rõ') },
        { label: 'Ngày giỗ', value: sel.gio || '—' },
        { label: 'An táng tại', value: sel.grave || 'Chưa cập nhật' }
      ] : [];

      const fundCards = [
        { name: 'Quỹ Dòng họ chung', amount: this.fmt(s.funds.chung), note: 'Giỗ Tổ, tu sửa nhà thờ, mộ phần', accent: '#8B0000' },
        { name: 'Quỹ Khuyến học 2026', amount: this.fmt(s.funds.kh), note: 'Khen thưởng con cháu đỗ đạt', accent: '#D4AF37' },
        { name: 'Quỹ Tương tế', amount: this.fmt(s.funds.tt), note: 'Hiếu hỷ, giúp đỡ gia đình khó khăn', accent: '#2B2D42' }
      ];

      const txRows = s.transactions.map((t, i) => ({
        no: String(i + 1).padStart(2, '0'),
        by: t.by,
        typeLabel: t.type === 'THU' ? 'THU' : 'CHI',
        typeColor: t.type === 'THU' ? '#1D5FA8' : '#8B0000',
        amountLabel: (t.type === 'THU' ? '+' : '−') + this.fmt(t.amount),
        reason: t.reason, at: t.at,
        rowBg: i === 0 && t.by.indexOf('ACID') >= 0 ? '#FDF6E3' : '#FFFFFF'
      }));

      const feedPosts = s.posts.map(p => {
        const isFuneral = p.type === 'FUNERAL';
        const isJoy = p.type === 'ACHIEVEMENT';
        const isAnnouncement = p.type === 'ANNOUNCEMENT';
        const liked = !!s.likedIds[p.id];
        return Object.assign({}, p, {
          isFuneral, isJoy, isAnnouncement,
          isNew: !!p.isNew,
          isRead: !!s.readIds[p.id],
          notRead: !s.readIds[p.id],
          likeCount: (p.likes || 0) + (liked ? 1 : 0),
          cardStyle: 'background: #FFFFFF; border-radius: 14px; overflow: hidden; box-shadow: 0 2px 10px rgba(43,45,66,0.06);' +
            (isFuneral ? 'border: 1px solid #2B2D42;' : isJoy ? 'border: 2px solid #D4AF37;' : 'border: 1px solid #E5DED2;'),
          titleStyle: 'margin: 8px 0 0; font-size: 18px; font-weight: 700; line-height: 1.4; color: #2B2D42;' +
            (isFuneral ? "font-family: 'Playfair Display', serif;" : ''),
          likeStyle: 'margin-top: 12px; min-height: 48px; border-radius: 999px; font-size: 13px; font-weight: 700; cursor: pointer; padding: 0 18px; font-family: \'Be Vietnam Pro\', sans-serif;' +
            (liked ? 'background: #8B0000; color: #FFFFFF; border: none;' : 'background: #FFFFFF; color: #8B0000; border: 1.5px solid #8B0000;'),
          toggleLike: () => this.setState(st => ({ likedIds: Object.assign({}, st.likedIds, { [p.id]: !st.likedIds[p.id] }) })),
          markRead: () => this.setState(st => ({ readIds: Object.assign({}, st.readIds, { [p.id]: true }) })),
          sendCond: () => {
            const text = this.state.condText.trim();
            if (!text) return;
            this.setState(st => ({
              condText: '',
              posts: st.posts.map(x => x.id === p.id ? Object.assign({}, x, { condolences: (x.condolences || []).concat([{ by: 'Bạn (Quản trị tối cao)', text }]) }) : x)
            }));
          },
          condolences: p.condolences || []
        });
      });

      const reqRows = s.requests.map(r => {
        const isLoading = s.approvingId === r.id;
        const pending = r.status === 'PENDING';
        return Object.assign({}, r, {
          rewardLabel: this.fmt(r.reward),
          isLoading,
          showActions: pending && role !== 'MEMBER',
          statusLabel: pending ? 'CHỜ DUYỆT' : (r.status === 'APPROVED' ? 'ĐÃ DUYỆT' : 'ĐÃ TỪ CHỐI'),
          badgeStyle: 'font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 999px; letter-spacing: 0.5px;' +
            (pending ? 'background: #FDF6E3; color: #8A6D1F; border: 1px solid #D4AF37;'
              : r.status === 'APPROVED' ? 'background: #EAF3E3; color: #4C7A2E; border: 1px solid #7BA05B;'
              : 'background: #F0EFED; color: #6C757D; border: 1px solid #D5D3CE;'),
          approveLabel: isLoading ? 'Đang xử lý liên thông…' : 'DUYỆT & CẤP THƯỞNG',
          approveStyle: 'min-height: 52px; border-radius: 12px; font-size: 13px; font-weight: 700; padding: 0 18px; font-family: \'Be Vietnam Pro\', sans-serif; border: 2px solid #D4AF37; background: #8B0000; color: #FFFFFF;' +
            (isLoading ? 'opacity: 0.85; cursor: wait;' : 'cursor: pointer;'),
          approve: () => { if (!isLoading && pending) this.approve(r); },
          reject: () => { if (pending && !isLoading) this.setState(st => ({ requests: st.requests.map(x => x.id === r.id ? Object.assign({}, x, { status: 'REJECTED' }) : x) })); }
        });
      });

      const la = s.lastApproved;
      const successLines = la ? [
        { text: 'Đã ghi nhận Bảng vàng Khuyến học cho ' + la.name + ' (Đời ' + la.gen + ').' },
        { text: 'Đã tự động xuất quỹ chi: −' + this.fmt(la.reward) + ' từ Quỹ Khuyến học 2026.' },
        { text: 'Đã tự động đăng bài vinh danh lên Bảng tin Dòng họ.' }
      ] : [];

      const bioDisplay = sel.bio || sel.note || 'Chưa có tiểu sử chi tiết. Bấm "Cập nhật tư liệu" hoặc "Sửa thông tin" để bổ sung.';

      return {
        uiZoom: s.fontBoost ? '120%' : '100%',
        toggleFont: () => this.setState(st => ({ fontBoost: !st.fontBoost })),
        fontBtnBg: s.fontBoost ? '#D4AF37' : 'rgba(255,255,255,0.12)',
        fontBtnColor: s.fontBoost ? '#5C4708' : '#FFFFFF',
        fontBtnBorder: s.fontBoost ? '#D4AF37' : 'rgba(212,175,55,0.6)',
        roleLabel: roleLabels[role] || role,
        roleShortLabel: roleShortLabels[role] || role,
        headerSubtitle: hasFamily
          ? ('Dòng họ ' + (giaPha.dongHo || '') + (giaPha.queQuan ? ' — ' + giaPha.queQuan : ''))
          : 'Dòng họ Nguyễn — Chi I - Nhánh II',
        treeStats: hasFamily
          ? (maxGen + ' đời · ' + directCount + ' trực hệ · ' + spouseCount + ' vợ/chồng (' + rawList.length + ' thẻ)')
          : (s.loadingFamily ? 'Đang tải dữ liệu từ ' + this.DATA_URL + '…' : 'Chưa nạp dữ liệu gia phả'),
        treeNodes: hasFamily
          ? this.renderTreeNode(giaPha.cuTo, ms, 'root', s.activeBranch, 1, s.verticalFromGen3, s.collapsedMap, meta.descCounts)
          : this.renderTreePlaceholder(s.loadingFamily, s.loadError),
        listNodes: hasFamily
          ? this.renderOutlineList(giaPha.cuTo, ms, s.activeBranch, s.collapsedMap, meta.descCounts)
          : this.renderTreePlaceholder(s.loadingFamily, s.loadError),
        isViewTree: s.viewMode === 'tree',
        isViewList: s.viewMode === 'list',
        setViewTree: () => this.setState({ viewMode: 'tree' }, () => this.scheduleCenterRoot()),
        setViewList: () => this.setState({ viewMode: 'list', treeFullscreen: false }),
        viewTreeBtnStyle: 'min-height: 36px; padding: 0 14px; border-radius: 8px; border: none; font-size: 12.5px; font-weight: 700; cursor: pointer; font-family: \'Be Vietnam Pro\', sans-serif;' +
          (s.viewMode === 'tree' ? 'background: #8B0000; color: #FFFFFF;' : 'background: transparent; color: #6C757D;'),
        viewListBtnStyle: 'min-height: 36px; padding: 0 14px; border-radius: 8px; border: none; font-size: 12.5px; font-weight: 700; cursor: pointer; font-family: \'Be Vietnam Pro\', sans-serif;' +
          (s.viewMode === 'list' ? 'background: #8B0000; color: #FFFFFF;' : 'background: transparent; color: #6C757D;'),
        toolsOpen: s.toolsOpen,
        toggleTools: () => this.setState(st => ({ toolsOpen: !st.toolsOpen })),
        toolsBtnLabel: s.toolsOpen ? 'Ẩn công cụ ▴' : 'Công cụ & Chú giải ▾',
        toolsBtnStyle: 'min-height: 38px; padding: 0 13px; border-radius: 10px; font-size: 12.5px; font-weight: 700; cursor: pointer; font-family: \'Be Vietnam Pro\', sans-serif;' +
          (s.toolsOpen
            ? 'background: #FDF6E3; color: #8A6D1F; border: 1.5px solid #D4AF37;'
            : 'background: #FFFFFF; color: #2B2D42; border: 1.5px solid #E5DED2;'),
        clearSearch: () => this.setState({ q: '' }),
        treeFullscreen: s.treeFullscreen,
        canvasShellClass: s.treeFullscreen ? 'gp-canvas-shell is-fullscreen' : 'gp-canvas-shell',
        toggleFullscreen: () => this.setState(st => ({ treeFullscreen: !st.treeFullscreen }), () => this.scheduleCenterRoot()),
        fullscreenBtnLabel: s.treeFullscreen ? 'Thu nhỏ' : '⛶',
        treeTransformOrigin: s.treeZoom > 1 ? 'top left' : 'top center',
        onTreeMouseDown: e => this.onTreeMouseDown(e),
        branchButtons,
        hasBranchButtons: branchChildren.length > 1,
        toggleVertical: () => this.setState(st => ({ verticalFromGen3: !st.verticalFromGen3 })),
        verticalBtnLabel: s.verticalFromGen3 ? 'Chữ dọc Đời 3+: Bật' : 'Chữ dọc Đời 3+: Tắt',
        verticalBtnStyle: 'min-height: 36px; padding: 0 12px; border-radius: 999px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: \'Be Vietnam Pro\', sans-serif;' +
          (s.verticalFromGen3
            ? 'background: #FDF6E3; color: #8A6D1F; border: 1.5px solid #D4AF37;'
            : 'background: #FFFFFF; color: #6C757D; border: 1.5px solid #E5DED2;'),
        collapseGen3: () => this.collapseFromGen(3),
        expandAll: () => this.expandAll(),
        hasCollapsed: collapsedCount > 0,
        expandAllLabel: collapsedCount > 0 ? 'Mở rộng tất cả (' + collapsedCount + ' nhánh đang đóng)' : 'Mở rộng tất cả',
        hasSearchQuery: !!(s.q && s.q.trim()),
        searchSummary: searchHits.length > 0
          ? 'Tìm thấy ' + searchHits.length + ' kết quả' + (searchHits.length > 15 ? ' (hiển thị 15 kết quả đầu — bấm để mở nhánh & xem hồ sơ)' : ' (bấm để mở nhánh & xem hồ sơ)')
          : 'Không tìm thấy thành viên nào khớp từ khóa "' + s.q.trim() + '"',
        searchResults,
        tabs,
        isTree: s.screen === 'tree', isProfile: s.screen === 'profile', isFunds: s.screen === 'funds',
        isFeed: s.screen === 'feed', isGold: s.screen === 'gold',
        q: s.q,
        onSearch: e => this.setState({ q: e.target.value }),
        treeZoom: s.treeZoom,
        zoomLabel: Math.round(s.treeZoom * 100) + '%',
        treeRef: this.treeRef,
        zoomIn: () => this.setState(st => ({ treeZoom: Math.min(1.6, +(st.treeZoom + 0.15).toFixed(2)) })),
        zoomOut: () => this.setState(st => ({ treeZoom: Math.max(0.25, +(st.treeZoom - 0.15).toFixed(2)) })),
        centerRoot: () => {
          const el = this.treeRef.current;
          if (el) el.scrollTo({ top: 0, left: Math.max(0, (el.scrollWidth - el.clientWidth) / 2), behavior: 'smooth' });
        },
        exportPdf: () => window.print(),
        canEditTree,
        canAddRelative: canEditTree && hasFamily && !sel.isSpouse,
        openEditSelected: () => this.openMemberModal('edit', sel.k),
        openAddChildSelected: () => this.openMemberModal('addChild', sel.k),
        openAddSpouseSelected: () => this.openMemberModal('addSpouse', sel.k),
        memberModal: s.memberModal ? this.renderMemberModal() : null,
        isCustomData: s.isCustomData,
        fileInputRef: this.fileInputRef,
        exportJson: () => this.exportJson(),
        triggerImportJson: () => { if (this.fileInputRef.current) this.fileInputRef.current.click(); },
        onImportJson: e => this.onImportJson(e),
        resetFamilyData: () => this.resetFamilyData(),
        hasNotice: !!notice,
        noticeText: notice ? notice.text : '',
        noticeBg: isErrNotice ? '#FDECEC' : '#EAF3E3',
        noticeBorder: isErrNotice ? '#E5A3A3' : '#7BA05B',
        noticeColor: isErrNotice ? '#8B0000' : '#2E5E1E',
        dismissNotice: () => this.setState({ importNotice: null }),
        drawerOpen: s.drawerOpen,
        closeDrawer: () => this.setState({ drawerOpen: false }),
        goProfile: () => this.setState({ drawerOpen: false, screen: 'profile' }),
        goTree: () => this.setState({ screen: 'tree' }),
        sel: Object.assign({}, sel, { bio: bioDisplay, custodian: sel.custodian || 'Chưa cập nhật' }),
        selDrawerRows, selRows, selCoreRows,
        selLiving: !sel.deceased, selDeceased: sel.deceased,
        canEditExtended: isSuper,
        maskNote: canSeeSensitive ? 'Bạn có quyền xem đầy đủ thông tin nhạy cảm (vai trò quản trị).' : 'Các trường nhạy cảm được che mờ vì bạn không thuộc cấp trực hệ có quyền xem.',
        canManageFunds: isSuper,
        fundCards, txRows, feedPosts,
        condText: s.condText,
        onCondChange: e => this.setState({ condText: e.target.value }),
        khBalance: this.fmt(s.funds.kh),
        reqRows,
        showSuccess: s.showSuccess,
        successLines,
        confetti: s.showSuccess ? this.renderConfetti() : null,
        closeSuccess: () => this.setState({ showSuccess: false, screen: 'feed' })
      };
    }
  };
};
