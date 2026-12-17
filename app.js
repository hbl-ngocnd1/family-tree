// =============================================================================
// DỮ LIỆU CÂY GIA PHẢ MẶC ĐỊNH — DÒNG HỌ NGUYỄN (CHI I - NHÁNH II)
// Được xây dựng từ file CSV phả đồ gốc (7 đời · 198 thành viên trực hệ · 56 vợ/chồng)
// - Các đời sau tự động tăng +1 theo cấp lồng nhau trong mảng `con`
// - Thành viên mới tự kế thừa `chi` từ đời cha nếu không ghi đè
// - Trường `ma` có thể bỏ trống khi thêm người mới, hệ thống tự sinh mã
// =============================================================================
window.GIA_PHA_MAC_DINH = {
  "dongHo": "Nguyễn",
  "chiNhanh": "Chi I - Nhánh II",
  "queQuan": "Chi I - Nhánh II",
  "nguonDuLieu": "Gia phả Dòng họ Nguyễn - Chi I - Nhánh II V2 (CSV)",
  "cuTo": {
    "ma": "D01-001",
    "hoTen": "Nguyễn Văn Nhơn",
    "gioiTinh": "Nam",
    "thuBac": 1,
    "chi": "Gốc Chi I - Nhánh II",
    "vaiVe": "Thủy tổ Chi I - Nhánh II",
    "hauSu": {
      "ngayGio": "21/07",
      "namMat": "Chưa rõ",
      "ngayMat": "21/07/???"
    },
    "ghiChu": "Đọc rõ từ ảnh toàn cảnh và ảnh gốc",
    "voChong": {
      "ma": "D01-001-V1",
      "hoTen": "Phạm Thị Từ",
      "gioiTinh": "Nữ",
      "vaiVe": "Vợ của Nguyễn Văn Nhơn",
      "hauSu": {
        "ngayGio": "23/06",
        "namMat": "Chưa rõ",
        "ngayMat": "23/06/???"
      }
    },
    "con": [
      {
        "ma": "D02-001",
        "hoTen": "Nguyễn Văn Truy",
        "gioiTinh": "Nam",
        "thuBac": 1,
        "chi": "Nhánh 1 - Nguyễn Văn Truy",
        "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Nhơn",
        "hauSu": {
          "ngayGio": "21/01",
          "namMat": "Chưa rõ",
          "ngayMat": "21/01/???"
        },
        "ghiChu": "Đọc rõ từ ảnh cận cảnh",
        "voChong": {
          "ma": "D02-001-V1",
          "hoTen": "Phạm Thị Phức",
          "gioiTinh": "Nữ",
          "vaiVe": "Vợ của Nguyễn Văn Truy",
          "hauSu": {
            "ngayGio": "09/12",
            "namMat": "Chưa rõ",
            "ngayMat": "09/12/???"
          }
        },
        "con": [
          {
            "ma": "D03-001",
            "hoTen": "Nguyễn Văn Lạc",
            "gioiTinh": "Nam",
            "thuBac": 1,
            "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Truy",
            "hauSu": {
              "ngayGio": "09/03",
              "namMat": "Chưa rõ",
              "ngayMat": "09/03/???"
            },
            "ghiChu": "Cần đối chiếu ngày mất của ông Lạc và bà Nghĩa",
            "voChong": {
              "ma": "D03-001-V1",
              "hoTen": "Phạm Thị Nghĩa",
              "gioiTinh": "Nữ",
              "vaiVe": "Vợ của Nguyễn Văn Lạc",
              "hauSu": {
                "ngayGio": "28/09",
                "namMat": "1996?",
                "ngayMat": "28/09/1996?"
              }
            },
            "con": [
              {
                "ma": "D04-001",
                "hoTen": "Nguyễn Văn Dư",
                "tenGoiKhac": "Ô. Hòa",
                "gioiTinh": "Nam",
                "thuBac": 1,
                "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Lạc",
                "namSinh": "1933?",
                "hauSu": {
                  "ngayGio": "19/09",
                  "namMat": "2013?",
                  "ngayMat": "19/09/2013?"
                },
                "ghiChu": "Đã gộp đúng vợ Nguyễn Thị Minh trong cùng 1 ô",
                "voChong": {
                  "ma": "D04-001-V1",
                  "hoTen": "Nguyễn Thị Minh",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Dư",
                  "namSinh": 1937
                },
                "con": [
                  {
                    "ma": "D05-001",
                    "hoTen": "Nguyễn Thị Biển",
                    "gioiTinh": "Nữ",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Dư",
                    "namSinh": 1959,
                    "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                  },
                  {
                    "ma": "D05-002",
                    "hoTen": "Nguyễn Thị Lý",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Dư",
                    "namSinh": 1963,
                    "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                  },
                  {
                    "ma": "D05-003",
                    "hoTen": "Nguyễn Văn Thông",
                    "gioiTinh": "Nam",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Dư",
                    "namSinh": 1966,
                    "ghiChu": "Cần đối chiếu năm sinh vợ",
                    "voChong": {
                      "ma": "D05-003-V1",
                      "hoTen": "Nguyễn Thị Lam",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Văn Thông",
                      "namSinh": "1969?"
                    },
                    "con": [
                      {
                        "ma": "D06-001",
                        "hoTen": "Nguyễn Thị Bích Vân",
                        "gioiTinh": "Nữ",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Thông",
                        "namSinh": 1992,
                        "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                      },
                      {
                        "ma": "D06-002",
                        "hoTen": "Nguyễn Đức Ngọc",
                        "gioiTinh": "Nam",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Thông",
                        "namSinh": 1996,
                        "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-004",
                    "hoTen": "Nguyễn Văn Danh",
                    "gioiTinh": "Nam",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nam) của Nguyễn Văn Dư",
                    "namSinh": 1969,
                    "ghiChu": "Đọc rõ từ ảnh cận cảnh",
                    "voChong": {
                      "ma": "D05-004-V1",
                      "hoTen": "Phạm Thị Lam",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Văn Danh",
                      "namSinh": 1972
                    },
                    "con": [
                      {
                        "ma": "D06-003",
                        "hoTen": "Nguyễn Thị Hương",
                        "gioiTinh": "Nữ",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Danh",
                        "namSinh": 1994,
                        "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                      },
                      {
                        "ma": "D06-004",
                        "hoTen": "Nguyễn Hoàng Đức",
                        "gioiTinh": "Nam",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Danh",
                        "namSinh": 1996,
                        "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                      },
                      {
                        "ma": "D06-005",
                        "hoTen": "Nguyễn Duy Long",
                        "gioiTinh": "Nam",
                        "thuBac": 3,
                        "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Danh",
                        "namSinh": 2007,
                        "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-005",
                    "hoTen": "Nguyễn Ngọc Sơn",
                    "gioiTinh": "Nam",
                    "thuBac": 5,
                    "vaiVe": "Con thứ 5 (Nam) của Nguyễn Văn Dư",
                    "namSinh": 1971,
                    "ghiChu": "Đã nối đúng 2 con Đời 6",
                    "voChong": {
                      "ma": "D05-005-V1",
                      "hoTen": "Nguyễn Thị Hà",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Ngọc Sơn",
                      "namSinh": 1973
                    },
                    "con": [
                      {
                        "ma": "D06-006",
                        "hoTen": "Nguyễn Thị Thu Trang",
                        "gioiTinh": "Nữ",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nữ) của Nguyễn Ngọc Sơn",
                        "namSinh": 2001,
                        "ghiChu": "Đã nối đúng cha Nguyễn Ngọc Sơn (con ông Dư)"
                      },
                      {
                        "ma": "D06-007",
                        "hoTen": "Nguyễn Việt Khánh",
                        "gioiTinh": "Nam",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nam) của Nguyễn Ngọc Sơn",
                        "namSinh": 2006,
                        "ghiChu": "Đã nối đúng cha Nguyễn Ngọc Sơn (con ông Dư)"
                      }
                    ]
                  },
                  {
                    "ma": "D05-006",
                    "hoTen": "Nguyễn Văn Thắng",
                    "gioiTinh": "Nam",
                    "thuBac": 6,
                    "vaiVe": "Con thứ 6 (Nam) của Nguyễn Văn Dư",
                    "namSinh": 1975,
                    "ghiChu": "Đã nối đúng 3 con Đời 6; đối chiếu năm sinh vợ",
                    "voChong": {
                      "ma": "D05-006-V1",
                      "hoTen": "Đặng Thị Trâm",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Văn Thắng",
                      "namSinh": "1978?"
                    },
                    "con": [
                      {
                        "ma": "D06-008",
                        "hoTen": "Nguyễn Thị Trung Huyền",
                        "gioiTinh": "Nữ",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Thắng",
                        "namSinh": "1996?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Thắng; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-009",
                        "hoTen": "Nguyễn Việt Cường",
                        "gioiTinh": "Nam",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Thắng",
                        "namSinh": 2007,
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Thắng"
                      },
                      {
                        "ma": "D06-010",
                        "hoTen": "Nguyễn Việt Phong",
                        "gioiTinh": "Nam",
                        "thuBac": 3,
                        "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Thắng",
                        "namSinh": 2012,
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Thắng"
                      }
                    ]
                  }
                ]
              },
              {
                "ma": "D04-002",
                "hoTen": "Nguyễn Thị Hợp",
                "gioiTinh": "Nữ",
                "thuBac": 2,
                "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Lạc",
                "hauSu": {
                  "ngayGio": "06/08",
                  "namMat": "Chưa rõ",
                  "ngayMat": "06/08/???"
                },
                "ghiChu": "Cần đối chiếu ngày mất"
              }
            ]
          },
          {
            "ma": "D03-002",
            "hoTen": "Nguyễn Văn Trác",
            "tenGoiKhac": "Ô. Hiền",
            "gioiTinh": "Nam",
            "thuBac": 2,
            "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Truy",
            "hauSu": {
              "ngayGio": "21/12",
              "namMat": "Chưa rõ",
              "ngayMat": "21/12/???"
            },
            "ghiChu": "Đã nối đúng 8 con Đời 4; cần đối chiếu năm mất",
            "voChong": {
              "ma": "D03-002-V1",
              "hoTen": "Bạch Thị Châu",
              "gioiTinh": "Nữ",
              "vaiVe": "Vợ của Nguyễn Văn Trác",
              "namSinh": 1914,
              "hauSu": {
                "ngayGio": "28/01",
                "namMat": "Chưa rõ",
                "ngayMat": "28/01/???"
              }
            },
            "con": [
              {
                "ma": "D04-003",
                "hoTen": "Nguyễn Thị Hiền",
                "gioiTinh": "Nữ",
                "thuBac": 1,
                "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Trác",
                "namSinh": "1937?",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Trác; đối chiếu năm sinh"
              },
              {
                "ma": "D04-004",
                "hoTen": "Nguyễn Thị Quế",
                "gioiTinh": "Nữ",
                "thuBac": 2,
                "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Trác",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Trác; năm sinh mờ"
              },
              {
                "ma": "D04-005",
                "hoTen": "Nguyễn Thị Hồng",
                "gioiTinh": "Nữ",
                "thuBac": 3,
                "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Văn Trác",
                "namSinh": "1953?",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Trác; đối chiếu năm sinh"
              },
              {
                "ma": "D04-006",
                "hoTen": "Nguyễn Thị Hoe",
                "gioiTinh": "Nữ",
                "thuBac": 4,
                "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Trác",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Trác"
              },
              {
                "ma": "D04-007",
                "hoTen": "Nguyễn Văn Liên",
                "gioiTinh": "Nam",
                "thuBac": 5,
                "vaiVe": "Con thứ 5 (Nam) của Nguyễn Văn Trác",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Trác; không có đường nối con"
              },
              {
                "ma": "D04-008",
                "hoTen": "Nguyễn Thị Phượng",
                "gioiTinh": "Nữ",
                "thuBac": 6,
                "vaiVe": "Con thứ 6 (Nữ) của Nguyễn Văn Trác",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Trác"
              },
              {
                "ma": "D04-009",
                "hoTen": "Nguyễn Văn Hoàng",
                "gioiTinh": "Nam",
                "thuBac": 7,
                "vaiVe": "Con thứ 7 (Nam) của Nguyễn Văn Trác",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Trác; không có đường nối con"
              },
              {
                "ma": "D04-010",
                "hoTen": "Không rõ tên",
                "gioiTinh": "Không rõ",
                "thuBac": 8,
                "vaiVe": "Con thứ 8 của Nguyễn Văn Trác",
                "ghiChu": "Ghi chú trên phả đồ gốc: Không rõ tên"
              }
            ]
          },
          {
            "ma": "D03-003",
            "hoTen": "Nguyễn Quốc Việt",
            "tenGoiKhac": "Ô. Liêm",
            "gioiTinh": "Nam",
            "thuBac": 3,
            "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Truy",
            "namSinh": 1918,
            "hauSu": {
              "ngayGio": "25/02",
              "namMat": "2002?",
              "ngayMat": "25/02/2002?"
            },
            "ghiChu": "Đã nối đúng 10 con Đời 4; cần đối chiếu tháng mất",
            "voChong": {
              "ma": "D03-003-V1",
              "hoTen": "Hoàng Thị Kiu",
              "gioiTinh": "Nữ",
              "vaiVe": "Vợ của Nguyễn Quốc Việt",
              "namSinh": 1921,
              "hauSu": {
                "ngayGio": "03/08",
                "namMat": "2012?",
                "ngayMat": "03/08/2012?"
              }
            },
            "con": [
              {
                "ma": "D04-011",
                "hoTen": "Nguyễn Thị Thư",
                "gioiTinh": "Nữ",
                "thuBac": 1,
                "vaiVe": "Con trưởng (Nữ) của Nguyễn Quốc Việt",
                "hauSu": {
                  "ngayGio": "18/06",
                  "namMat": "1988?",
                  "ngayMat": "18/06/1988?"
                },
                "ghiChu": "Đã nối đúng cha Nguyễn Quốc Việt; đối chiếu năm mất"
              },
              {
                "ma": "D04-012",
                "hoTen": "Không rõ tên",
                "gioiTinh": "Không rõ",
                "thuBac": 2,
                "vaiVe": "Con thứ 2 của Nguyễn Quốc Việt",
                "hauSu": {
                  "ngayGio": "17/05",
                  "namMat": "1945?",
                  "ngayMat": "17/05/1945?"
                },
                "ghiChu": "Đã nối đúng cha Nguyễn Quốc Việt; ngày mất mờ"
              },
              {
                "ma": "D04-013",
                "hoTen": "Không rõ tên",
                "gioiTinh": "Không rõ",
                "thuBac": 3,
                "vaiVe": "Con thứ 3 của Nguyễn Quốc Việt",
                "hauSu": {
                  "namMat": "1945?",
                  "ngayMat": "??/??/1945?"
                },
                "ghiChu": "Đã nối đúng cha Nguyễn Quốc Việt; ngày mất mờ"
              },
              {
                "ma": "D04-014",
                "hoTen": "Nguyễn Thị Cư",
                "gioiTinh": "Nữ",
                "thuBac": 4,
                "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Quốc Việt",
                "namSinh": "1940?",
                "ghiChu": "Đã nối đúng cha Nguyễn Quốc Việt; đối chiếu năm sinh"
              },
              {
                "ma": "D04-015",
                "hoTen": "Nguyễn Xuân Tư",
                "gioiTinh": "Nam",
                "thuBac": 5,
                "vaiVe": "Con thứ 5 (Nam) của Nguyễn Quốc Việt",
                "namSinh": "1951?",
                "ghiChu": "Đã nối đúng cha Nguyễn Quốc Việt và 5 con Đời 5",
                "voChong": {
                  "ma": "D04-015-V1",
                  "hoTen": "Phạm Thị Anh Mão",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Xuân Tư"
                },
                "con": [
                  {
                    "ma": "D05-007",
                    "hoTen": "Nguyễn Ngọc Sơn",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Xuân Tư",
                    "namSinh": 1972,
                    "ghiChu": "Đã nối đúng cha Xuân Tư và 3 con Đời 6 (1999-2009)",
                    "voChong": {
                      "ma": "D05-007-V1",
                      "hoTen": "Phạm Thị Anh",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Ngọc Sơn",
                      "namSinh": 1973
                    },
                    "con": [
                      {
                        "ma": "D06-011",
                        "hoTen": "Nguyễn Anh Tuấn",
                        "gioiTinh": "Nam",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nam) của Nguyễn Ngọc Sơn",
                        "namSinh": 1999,
                        "ghiChu": "Đã nối đúng cha Nguyễn Ngọc Sơn (con ông Xuân Tư)"
                      },
                      {
                        "ma": "D06-012",
                        "hoTen": "Nguyễn Anh Tú",
                        "gioiTinh": "Nam",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nam) của Nguyễn Ngọc Sơn",
                        "namSinh": 2002,
                        "ghiChu": "Đã nối đúng cha Nguyễn Ngọc Sơn (con ông Xuân Tư)"
                      },
                      {
                        "ma": "D06-013",
                        "hoTen": "Nguyễn Phương Thảo",
                        "gioiTinh": "Nữ",
                        "thuBac": 3,
                        "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Ngọc Sơn",
                        "namSinh": 2009,
                        "ghiChu": "Đã nối đúng cha Nguyễn Ngọc Sơn (con ông Xuân Tư)"
                      }
                    ]
                  },
                  {
                    "ma": "D05-008",
                    "hoTen": "Nguyễn Thị Hải Hà",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Xuân Tư",
                    "namSinh": 1983,
                    "ghiChu": "Đã nối đúng cha Nguyễn Xuân Tư"
                  },
                  {
                    "ma": "D05-009",
                    "hoTen": "Nguyễn Thị Hồng Vân",
                    "gioiTinh": "Nữ",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Xuân Tư",
                    "namSinh": 1985,
                    "ghiChu": "Đã nối đúng cha Nguyễn Xuân Tư"
                  },
                  {
                    "ma": "D05-010",
                    "hoTen": "Nguyễn Thị Hồng Dung",
                    "gioiTinh": "Nữ",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Xuân Tư",
                    "namSinh": 1988,
                    "ghiChu": "Đã nối đúng cha Nguyễn Xuân Tư"
                  },
                  {
                    "ma": "D05-011",
                    "hoTen": "Nguyễn Thị Yến Ngọc",
                    "gioiTinh": "Nữ",
                    "thuBac": 5,
                    "vaiVe": "Con thứ 5 (Nữ) của Nguyễn Xuân Tư",
                    "namSinh": 1992,
                    "ghiChu": "Đã nối đúng cha Nguyễn Xuân Tư"
                  }
                ]
              },
              {
                "ma": "D04-016",
                "hoTen": "Nguyễn Đức Thuận",
                "gioiTinh": "Nam",
                "thuBac": 6,
                "vaiVe": "Con thứ 6 (Nam) của Nguyễn Quốc Việt",
                "namSinh": "1946?",
                "ghiChu": "Đã nối đúng cha Nguyễn Quốc Việt và 4 con Đời 5",
                "voChong": {
                  "ma": "D04-016-V1",
                  "hoTen": "Hoàng Thị Hòa",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Đức Thuận",
                  "namSinh": "1948?/1951?"
                },
                "con": [
                  {
                    "ma": "D05-012",
                    "hoTen": "Nguyễn Thị Minh Hải",
                    "gioiTinh": "Nữ",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nữ) của Nguyễn Đức Thuận",
                    "namSinh": "1982?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Đức Thuận; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-013",
                    "hoTen": "Nguyễn Thị Hằng Phượng",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Đức Thuận",
                    "namSinh": "1985?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Đức Thuận; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-014",
                    "hoTen": "Nguyễn Thị Hương",
                    "gioiTinh": "Nữ",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Đức Thuận",
                    "namSinh": "1988?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Đức Thuận; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-015",
                    "hoTen": "Nguyễn Đức Dương",
                    "gioiTinh": "Nam",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nam) của Nguyễn Đức Thuận",
                    "namSinh": "1992?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Đức Thuận; không có đường nối con"
                  }
                ]
              },
              {
                "ma": "D04-017",
                "hoTen": "Không rõ tên",
                "gioiTinh": "Không rõ",
                "thuBac": 7,
                "vaiVe": "Con thứ 7 của Nguyễn Quốc Việt",
                "ghiChu": "Ghi chú trên phả đồ gốc: Không rõ tên"
              },
              {
                "ma": "D04-018",
                "hoTen": "Nguyễn Văn Hùng",
                "gioiTinh": "Nam",
                "thuBac": 8,
                "vaiVe": "Con thứ 8 (Nam) của Nguyễn Quốc Việt",
                "ghiChu": "Đã nối đúng cha Nguyễn Quốc Việt và 2 con Đời 5",
                "voChong": {
                  "ma": "D04-018-V1",
                  "hoTen": "Nguyễn Thị Loan",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Hùng"
                },
                "con": [
                  {
                    "ma": "D05-016",
                    "hoTen": "Nguyễn Hồng Hạnh",
                    "gioiTinh": "Nữ",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Hùng",
                    "namSinh": "1988?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hùng; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-017",
                    "hoTen": "Nguyễn Thúy Hằng",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Hùng",
                    "namSinh": 1991,
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hùng"
                  }
                ]
              },
              {
                "ma": "D04-019",
                "hoTen": "Nguyễn Thị Sỹ",
                "gioiTinh": "Nữ",
                "thuBac": 9,
                "vaiVe": "Con thứ 9 (Nữ) của Nguyễn Quốc Việt",
                "namSinh": "1951?",
                "ghiChu": "Đã nối đúng cha Nguyễn Quốc Việt; đối chiếu năm sinh"
              },
              {
                "ma": "D04-020",
                "hoTen": "Nguyễn Thị Nông",
                "gioiTinh": "Nữ",
                "thuBac": 10,
                "vaiVe": "Con thứ 10 (Nữ) của Nguyễn Quốc Việt",
                "namSinh": "1953?",
                "ghiChu": "Đã nối đúng cha Nguyễn Quốc Việt; đối chiếu năm sinh"
              }
            ]
          },
          {
            "ma": "D03-004",
            "hoTen": "Nguyễn Văn Thuyết",
            "tenGoiKhac": "Ô. Cố Hoàn?",
            "gioiTinh": "Nam",
            "thuBac": 4,
            "vaiVe": "Con thứ 4 (Nam) của Nguyễn Văn Truy",
            "hauSu": {
              "ngayGio": "09/06",
              "namMat": "1968?",
              "ngayMat": "09/06/1968?"
            },
            "ghiChu": "Đã nối đúng 4 con Đời 4; cần đối chiếu tên vợ và ngày mất",
            "voChong": {
              "ma": "D03-004-V1",
              "hoTen": "Nguyễn Thị Cịu?",
              "gioiTinh": "Nữ",
              "vaiVe": "Vợ của Nguyễn Văn Thuyết",
              "namSinh": "1916?",
              "hauSu": {
                "ngayGio": "17/02",
                "namMat": "2001?",
                "ngayMat": "17/02/2001?"
              }
            },
            "con": [
              {
                "ma": "D04-021",
                "hoTen": "Nguyễn Văn Hoàn",
                "gioiTinh": "Nam",
                "thuBac": 1,
                "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Thuyết",
                "ghiChu": "1 ô 3 tên (chồng + 2 vợ); nối đúng cha Thuyết và 7 con Đời 5",
                "voChong": [
                  {
                    "ma": "D04-021-V1",
                    "hoTen": "Trương Thị Lý",
                    "gioiTinh": "Nữ",
                    "vaiVe": "Vợ cả của Nguyễn Văn Hoàn",
                    "hauSu": {
                      "namMat": "1975?",
                      "ngayMat": "1975?"
                    }
                  },
                  {
                    "ma": "D04-021-V2",
                    "hoTen": "Hoàng Thị Mai",
                    "gioiTinh": "Nữ",
                    "vaiVe": "Vợ thứ 2 của Nguyễn Văn Hoàn"
                  }
                ],
                "con": [
                  {
                    "ma": "D05-018",
                    "hoTen": "Nguyễn Trọng Hải",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Hoàn",
                    "namSinh": 1968,
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hoàn",
                    "voChong": {
                      "ma": "D05-018-V1",
                      "hoTen": "Nguyễn Thị Lan",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Trọng Hải",
                      "namSinh": 1971
                    },
                    "con": [
                      {
                        "ma": "D06-014",
                        "hoTen": "Nguyễn Trọng Chính",
                        "gioiTinh": "Nam",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nam) của Nguyễn Trọng Hải",
                        "namSinh": 1993,
                        "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                      },
                      {
                        "ma": "D06-015",
                        "hoTen": "Nguyễn Trọng Chiến",
                        "gioiTinh": "Nam",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nam) của Nguyễn Trọng Hải",
                        "namSinh": 1996,
                        "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-019",
                    "hoTen": "Nguyễn Thị Bình",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Hoàn",
                    "namSinh": "1971?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hoàn; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-020",
                    "hoTen": "Nguyễn Văn Hùng",
                    "gioiTinh": "Nam",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Hoàn",
                    "namSinh": "1976?",
                    "hauSu": {
                      "ngayGio": "13/01",
                      "namMat": "1995?",
                      "ngayMat": "13/01/1995?"
                    },
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hoàn; đối chiếu ngày mất"
                  },
                  {
                    "ma": "D05-021",
                    "hoTen": "Nguyễn Thị Minh",
                    "gioiTinh": "Nữ",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Hoàn",
                    "namSinh": "1981?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hoàn; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-022",
                    "hoTen": "Nguyễn Thị Mận",
                    "gioiTinh": "Nữ",
                    "thuBac": 5,
                    "vaiVe": "Con thứ 5 (Nữ) của Nguyễn Văn Hoàn",
                    "namSinh": "1986?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hoàn; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-023",
                    "hoTen": "Nguyễn Văn Tuấn",
                    "gioiTinh": "Nam",
                    "thuBac": 6,
                    "vaiVe": "Con thứ 6 (Nam) của Nguyễn Văn Hoàn",
                    "namSinh": 1989,
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hoàn"
                  },
                  {
                    "ma": "D05-024",
                    "hoTen": "Nguyễn Văn Anh",
                    "gioiTinh": "Nam",
                    "thuBac": 7,
                    "vaiVe": "Con thứ 7 (Nam) của Nguyễn Văn Hoàn",
                    "namSinh": 1992,
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hoàn"
                  }
                ]
              },
              {
                "ma": "D04-022",
                "hoTen": "Nguyễn Văn Toàn",
                "gioiTinh": "Nam",
                "thuBac": 2,
                "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Thuyết",
                "namSinh": "1941?",
                "hauSu": {
                  "ngayGio": "26/03",
                  "namMat": "2003?",
                  "ngayMat": "26/03/2003?"
                },
                "ghiChu": "Nối đúng cha Thuyết và 4 con Đời 5; đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-022-V1",
                  "hoTen": "Nguyễn Thị Kiểm",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Toàn",
                  "namSinh": "1954?"
                },
                "con": [
                  {
                    "ma": "D05-025",
                    "hoTen": "Nguyễn Văn Dũng",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Toàn",
                    "namSinh": "1975?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Toàn; đối chiếu ngày mất vợ",
                    "voChong": {
                      "ma": "D05-025-V1",
                      "hoTen": "Phạm Thị Quyến",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Văn Dũng",
                      "namSinh": "1977?",
                      "hauSu": {
                        "ngayGio": "12/01",
                        "namMat": "2017?",
                        "ngayMat": "12/01/2017?"
                      }
                    },
                    "con": [
                      {
                        "ma": "D06-016",
                        "hoTen": "Nguyễn Mạnh Dũng",
                        "gioiTinh": "Nam",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Dũng",
                        "namSinh": 1996,
                        "ghiChu": "Đọc rõ từ ảnh cận cảnh (sửa từ Hùng thành Dũng)"
                      },
                      {
                        "ma": "D06-017",
                        "hoTen": "Nguyễn Thị Thu Huyền",
                        "gioiTinh": "Nữ",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Dũng",
                        "namSinh": "1998?",
                        "ghiChu": "Cần đối chiếu năm sinh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-026",
                    "hoTen": "Nguyễn Thị Vân",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Toàn",
                    "namSinh": 1977,
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Toàn"
                  },
                  {
                    "ma": "D05-027",
                    "hoTen": "Nguyễn Văn Thanh",
                    "gioiTinh": "Nam",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Toàn",
                    "namSinh": "1980?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Toàn; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-028",
                    "hoTen": "Nguyễn Thị Vinh",
                    "gioiTinh": "Nữ",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Toàn",
                    "namSinh": 1983,
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Toàn"
                  }
                ]
              },
              {
                "ma": "D04-023",
                "hoTen": "Nguyễn Văn Tý",
                "gioiTinh": "Nam",
                "thuBac": 3,
                "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Thuyết",
                "ghiChu": "Nối đúng cha Thuyết và 7 con Đời 5",
                "voChong": {
                  "ma": "D04-023-V1",
                  "hoTen": "Phạm Thị Xuân",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Tý"
                },
                "con": [
                  {
                    "ma": "D05-029",
                    "hoTen": "Nguyễn Thị Thanh",
                    "gioiTinh": "Nữ",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Tý",
                    "namSinh": "1972?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Tý; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-030",
                    "hoTen": "Nguyễn Thị Thủy",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Tý",
                    "namSinh": "1975?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Tý; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-031",
                    "hoTen": "Nguyễn Thị Thu",
                    "gioiTinh": "Nữ",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Văn Tý",
                    "namSinh": "1977?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Tý; không có đường nối con"
                  },
                  {
                    "ma": "D05-032",
                    "hoTen": "Nguyễn Diệu Thọ",
                    "gioiTinh": "Nam",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nam) của Nguyễn Văn Tý",
                    "namSinh": "1984?",
                    "ghiChu": "Đã nối đúng cha Văn Tý và 2 con Đời 6 (Cẩm Ly; Bảo Yến)",
                    "voChong": {
                      "ma": "D05-032-V1",
                      "hoTen": "Nguyễn Thị Chung",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Diệu Thọ",
                      "namSinh": "1986?"
                    },
                    "con": [
                      {
                        "ma": "D06-018",
                        "hoTen": "Nguyễn Thị Cẩm Ly",
                        "gioiTinh": "Nữ",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nữ) của Nguyễn Diệu Thọ",
                        "namSinh": "2012?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Diệu Thọ; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-019",
                        "hoTen": "Nguyễn Thị Bảo Yến",
                        "gioiTinh": "Nữ",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Diệu Thọ",
                        "namSinh": "2014?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Diệu Thọ; đối chiếu năm sinh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-033",
                    "hoTen": "Nguyễn Thị Thơ",
                    "gioiTinh": "Nữ",
                    "thuBac": 5,
                    "vaiVe": "Con thứ 5 (Nữ) của Nguyễn Văn Tý",
                    "namSinh": "1987?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Tý; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-034",
                    "hoTen": "Nguyễn Văn Thuận",
                    "gioiTinh": "Nam",
                    "thuBac": 6,
                    "vaiVe": "Con thứ 6 (Nam) của Nguyễn Văn Tý",
                    "namSinh": "1992?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Tý; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-035",
                    "hoTen": "Nguyễn Thị Thảo",
                    "gioiTinh": "Nữ",
                    "thuBac": 7,
                    "vaiVe": "Con thứ 7 (Nữ) của Nguyễn Văn Tý",
                    "namSinh": "1995?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Tý; đối chiếu năm sinh"
                  }
                ]
              },
              {
                "ma": "D04-024",
                "hoTen": "Nguyễn Thị Sửu",
                "gioiTinh": "Nữ",
                "thuBac": 4,
                "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Thuyết",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Thuyết"
              }
            ]
          },
          {
            "ma": "D03-005",
            "hoTen": "Nguyễn Văn Nghị",
            "gioiTinh": "Nam",
            "thuBac": 5,
            "vaiVe": "Con thứ 5 (Nam) của Nguyễn Văn Truy",
            "hauSu": {
              "ngayGio": "28/09",
              "namMat": "Chưa rõ",
              "ngayMat": "28/09/???"
            },
            "ghiChu": "Không có vợ/con ghi trên phả đồ"
          },
          {
            "ma": "D03-006",
            "hoTen": "Nguyễn Thị Mạn",
            "gioiTinh": "Nữ",
            "thuBac": 6,
            "vaiVe": "Con thứ 6 (Nữ) của Nguyễn Văn Truy",
            "hauSu": {
              "ngayGio": "23/01",
              "namMat": "1973?",
              "ngayMat": "23/01/1973?"
            },
            "ghiChu": "Không có con ghi trên phả đồ"
          }
        ]
      },
      {
        "ma": "D02-002",
        "hoTen": "Nguyễn Văn Trai",
        "gioiTinh": "Nam",
        "thuBac": 2,
        "chi": "Nhánh 2 - Nguyễn Văn Trai",
        "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Nhơn",
        "hauSu": {
          "ngayGio": "30/03",
          "namMat": "Chưa rõ",
          "ngayMat": "30/03/???"
        },
        "ghiChu": "Đọc rõ từ ảnh cận cảnh",
        "voChong": {
          "ma": "D02-002-V1",
          "hoTen": "Lương Thị Hướng",
          "gioiTinh": "Nữ",
          "vaiVe": "Vợ của Nguyễn Văn Trai",
          "hauSu": {
            "ngayGio": "03/04",
            "namMat": "Chưa rõ",
            "ngayMat": "03/04/???"
          }
        },
        "con": [
          {
            "ma": "D03-007",
            "hoTen": "Nguyễn Văn Đông",
            "gioiTinh": "Nam",
            "thuBac": 1,
            "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Trai",
            "hauSu": {
              "ngayGio": "02/03",
              "namMat": "1996?",
              "ngayMat": "02/03/1996?"
            },
            "ghiChu": "1 ô 3 tên (chồng + 2 vợ); đã nối đúng 4 con Đời 4",
            "voChong": [
              {
                "ma": "D03-007-V1",
                "hoTen": "Nguyễn Thị Tần",
                "gioiTinh": "Nữ",
                "vaiVe": "Vợ cả của Nguyễn Văn Đông",
                "hauSu": {
                  "ngayGio": "05/09",
                  "namMat": "Chưa rõ",
                  "ngayMat": "05/09/???"
                }
              },
              {
                "ma": "D03-007-V2",
                "hoTen": "Phạm Thị Tình",
                "gioiTinh": "Nữ",
                "vaiVe": "Vợ thứ 2 của Nguyễn Văn Đông",
                "hauSu": {
                  "ngayGio": "25/10",
                  "namMat": "Chưa rõ",
                  "ngayMat": "25/10/???"
                }
              }
            ],
            "con": [
              {
                "ma": "D04-025",
                "hoTen": "Nguyễn Đình Vỹ",
                "tenGoiKhac": "Ô. Tường",
                "gioiTinh": "Nam",
                "thuBac": 1,
                "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Đông",
                "namSinh": "1945?",
                "hauSu": {
                  "namMat": "1995?",
                  "ngayMat": "1995?"
                },
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Đông; đối chiếu năm sinh/mất",
                "voChong": {
                  "ma": "D04-025-V1",
                  "hoTen": "Phạm Thị Tuần",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Đình Vỹ",
                  "tenGoiKhac": "Bà Tường",
                  "namSinh": "1948?"
                },
                "con": [
                  {
                    "ma": "D05-036",
                    "hoTen": "Nguyễn Văn Tường",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Đình Vỹ",
                    "namSinh": "1966?",
                    "ghiChu": "Đã nối đúng 4 con Đời 6 (Văn Anh; Thảo; Việt; Linh)",
                    "voChong": {
                      "ma": "D05-036-V1",
                      "hoTen": "Nguyễn Thị Lý",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Văn Tường",
                      "namSinh": "1968?"
                    },
                    "con": [
                      {
                        "ma": "D06-020",
                        "hoTen": "Nguyễn Văn Anh",
                        "gioiTinh": "Nam",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Tường",
                        "namSinh": "1986?",
                        "ghiChu": "Đã nối đúng cha Văn Tường; đối chiếu năm sinh vợ chồng",
                        "voChong": {
                          "ma": "D06-020-V1",
                          "hoTen": "Hoàng Thị Linh",
                          "gioiTinh": "Nữ",
                          "vaiVe": "Vợ của Nguyễn Văn Anh",
                          "namSinh": "1990?"
                        },
                        "con": [
                          {
                            "ma": "D07-001",
                            "hoTen": "Nguyễn Minh Quân",
                            "gioiTinh": "Nam",
                            "thuBac": 1,
                            "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Anh",
                            "namSinh": "2012?",
                            "ghiChu": "Cần đối chiếu năm sinh (2012 hay 2013)"
                          },
                          {
                            "ma": "D07-002",
                            "hoTen": "Nguyễn Khánh Chi",
                            "gioiTinh": "Nữ",
                            "thuBac": 2,
                            "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Anh",
                            "namSinh": "2015?",
                            "ghiChu": "Cần đối chiếu năm sinh (2015 hay 2016)"
                          }
                        ]
                      },
                      {
                        "ma": "D06-021",
                        "hoTen": "Nguyễn Thị Thảo",
                        "gioiTinh": "Nữ",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Tường",
                        "namSinh": "1987?",
                        "hauSu": {
                          "ngayGio": "07/04",
                          "namMat": "2018?",
                          "ngayMat": "07/04/2018?"
                        },
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Tường; đối chiếu ngày mất"
                      },
                      {
                        "ma": "D06-022",
                        "hoTen": "Nguyễn Văn Việt",
                        "gioiTinh": "Nam",
                        "thuBac": 3,
                        "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Tường",
                        "namSinh": "1987?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Tường; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-023",
                        "hoTen": "Nguyễn Văn Linh",
                        "gioiTinh": "Nam",
                        "thuBac": 4,
                        "vaiVe": "Con thứ 4 (Nam) của Nguyễn Văn Tường",
                        "namSinh": "1990?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Tường; đối chiếu năm sinh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-037",
                    "hoTen": "Nguyễn Văn Dũng",
                    "gioiTinh": "Nam",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nam) của Nguyễn Đình Vỹ",
                    "namSinh": "1962?",
                    "hauSu": {
                      "ngayGio": "18/05",
                      "namMat": "1969?",
                      "ngayMat": "18/05/1969?"
                    },
                    "ghiChu": "Ô 1 tên (mất sớm; không có vợ/con); cần đối chiếu ngày mất"
                  },
                  {
                    "ma": "D05-038",
                    "hoTen": "Nguyễn Văn Minh",
                    "gioiTinh": "Nam",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nam) của Nguyễn Đình Vỹ",
                    "namSinh": "1965?",
                    "ghiChu": "Đã nối đúng 4 con Đời 6 (Chung; Thủy; Hà; Đông)",
                    "voChong": {
                      "ma": "D05-038-V1",
                      "hoTen": "Phạm Thị Lý",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Văn Minh",
                      "namSinh": "1968?"
                    },
                    "con": [
                      {
                        "ma": "D06-024",
                        "hoTen": "Nguyễn Văn Chung",
                        "gioiTinh": "Nam",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Minh",
                        "namSinh": "1988?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Minh; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-025",
                        "hoTen": "Nguyễn Thị Thủy",
                        "gioiTinh": "Nữ",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Minh",
                        "namSinh": "1990?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Minh; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-026",
                        "hoTen": "Nguyễn Thị Hà",
                        "gioiTinh": "Nữ",
                        "thuBac": 3,
                        "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Văn Minh",
                        "namSinh": "1993?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Minh; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-027",
                        "hoTen": "Nguyễn Văn Đông",
                        "gioiTinh": "Nam",
                        "thuBac": 4,
                        "vaiVe": "Con thứ 4 (Nam) của Nguyễn Văn Minh",
                        "namSinh": "2001?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Minh; bỏ dòng thừa Nguyễn Thị Hoa"
                      }
                    ]
                  },
                  {
                    "ma": "D05-039",
                    "hoTen": "Nguyễn Văn Quang",
                    "gioiTinh": "Nam",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nam) của Nguyễn Đình Vỹ",
                    "namSinh": "1970?",
                    "ghiChu": "Đã nối đúng 3 con Đời 6 (An; Giang; Thành)",
                    "voChong": {
                      "ma": "D05-039-V1",
                      "hoTen": "Nguyễn Thị Nhàn",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Văn Quang",
                      "namSinh": "1972?"
                    },
                    "con": [
                      {
                        "ma": "D06-028",
                        "hoTen": "Nguyễn Thị An",
                        "gioiTinh": "Nữ",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Quang",
                        "namSinh": "1995?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Quang; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-029",
                        "hoTen": "Nguyễn Thị Giang",
                        "gioiTinh": "Nữ",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Quang",
                        "namSinh": "1999?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Quang; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-030",
                        "hoTen": "Nguyễn Văn Thành",
                        "gioiTinh": "Nam",
                        "thuBac": 3,
                        "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Quang",
                        "namSinh": "2002?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Quang; đối chiếu năm sinh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-040",
                    "hoTen": "Nguyễn Văn Tuyền",
                    "gioiTinh": "Nam",
                    "thuBac": 5,
                    "vaiVe": "Con thứ 5 (Nam) của Nguyễn Đình Vỹ",
                    "namSinh": "1974?",
                    "ghiChu": "Đã nối đúng 2 con Đời 6 (Đức; Hạnh)",
                    "voChong": {
                      "ma": "D05-040-V1",
                      "hoTen": "Phạm Thị Loan",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Văn Tuyền",
                      "namSinh": "1978?"
                    },
                    "con": [
                      {
                        "ma": "D06-031",
                        "hoTen": "Nguyễn Văn Đức",
                        "gioiTinh": "Nam",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Tuyền",
                        "namSinh": "2002?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Tuyền; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-032",
                        "hoTen": "Nguyễn Thị Hạnh",
                        "gioiTinh": "Nữ",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Tuyền",
                        "namSinh": "2006?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Văn Tuyền; đối chiếu năm sinh"
                      }
                    ]
                  }
                ]
              },
              {
                "ma": "D04-026",
                "hoTen": "Nguyễn Thị Tuần",
                "gioiTinh": "Nữ",
                "thuBac": 2,
                "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Đông",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Đông"
              },
              {
                "ma": "D04-027",
                "hoTen": "Nguyễn Thị Lương",
                "gioiTinh": "Nữ",
                "thuBac": 3,
                "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Văn Đông",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Đông"
              },
              {
                "ma": "D04-028",
                "hoTen": "Nguyễn Thị Thanh",
                "gioiTinh": "Nữ",
                "thuBac": 4,
                "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Đông",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Đông"
              }
            ]
          },
          {
            "ma": "D03-008",
            "hoTen": "Nguyễn Thị Xin",
            "gioiTinh": "Nữ",
            "thuBac": 2,
            "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Trai",
            "ghiChu": "Không có đường nối con"
          },
          {
            "ma": "D03-009",
            "hoTen": "Nguyễn Thị Liên",
            "gioiTinh": "Nữ",
            "thuBac": 3,
            "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Văn Trai",
            "ghiChu": "Không có đường nối con"
          }
        ]
      },
      {
        "ma": "D02-003",
        "hoTen": "Nguyễn Văn Cận",
        "gioiTinh": "Nam",
        "thuBac": 3,
        "chi": "Nhánh 3 - Nguyễn Văn Cận",
        "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Nhơn",
        "ghiChu": "Không ghi năm sinh/mất trên phả đồ",
        "voChong": {
          "ma": "D02-003-V1",
          "hoTen": "Không rõ tên",
          "gioiTinh": "Nữ",
          "vaiVe": "Vợ của Nguyễn Văn Cận"
        },
        "con": [
          {
            "ma": "D03-010",
            "hoTen": "Nguyễn Văn Kịu",
            "tenGoiKhac": "Ô. Hòe",
            "gioiTinh": "Nam",
            "thuBac": 1,
            "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Cận",
            "namSinh": 1919,
            "ghiChu": "Đã nối đúng 8 con Đời 4; cần đối chiếu năm sinh bà Thuận",
            "voChong": {
              "ma": "D03-010-V1",
              "hoTen": "Nguyễn Thị Thuận",
              "gioiTinh": "Nữ",
              "vaiVe": "Vợ của Nguyễn Văn Kịu",
              "tenGoiKhac": "Bà Hòe",
              "namSinh": "1926?"
            },
            "con": [
              {
                "ma": "D04-029",
                "hoTen": "Nguyễn Thị Hòe",
                "gioiTinh": "Nữ",
                "thuBac": 1,
                "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Kịu",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Kịu"
              },
              {
                "ma": "D04-030",
                "hoTen": "Nguyễn Văn Quế",
                "gioiTinh": "Nam",
                "thuBac": 2,
                "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Kịu",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Kịu"
              },
              {
                "ma": "D04-031",
                "hoTen": "Nguyễn Đức Vinh",
                "gioiTinh": "Nam",
                "thuBac": 3,
                "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Kịu",
                "namSinh": "1954?",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Kịu; đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-031-V1",
                  "hoTen": "Nguyễn Thị Chương",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Đức Vinh",
                  "namSinh": "1956?"
                },
                "con": [
                  {
                    "ma": "D05-041",
                    "hoTen": "Nguyễn Tuấn Anh",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Đức Vinh",
                    "namSinh": "1981?",
                    "ghiChu": "Đã nối đúng 1 con Đời 6 (Anh Thư)",
                    "voChong": {
                      "ma": "D05-041-V1",
                      "hoTen": "Võ Thị Quỳnh",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Tuấn Anh",
                      "namSinh": "1983?"
                    },
                    "con": [
                      {
                        "ma": "D06-033",
                        "hoTen": "Nguyễn Anh Thư",
                        "gioiTinh": "Nữ",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nữ) của Nguyễn Tuấn Anh",
                        "namSinh": 2013,
                        "ghiChu": "Đã nối đúng cha Nguyễn Tuấn Anh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-042",
                    "hoTen": "Nguyễn Trung Dũng",
                    "gioiTinh": "Nam",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nam) của Nguyễn Đức Vinh",
                    "namSinh": "1983?",
                    "ghiChu": "Đã nối đúng 2 con Đời 6 (Phương Chi; Minh Quân)",
                    "voChong": {
                      "ma": "D05-042-V1",
                      "hoTen": "Lương Thị Minh Huệ",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Trung Dũng",
                      "namSinh": "1985?"
                    },
                    "con": [
                      {
                        "ma": "D06-034",
                        "hoTen": "Nguyễn Phương Chi",
                        "gioiTinh": "Nữ",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nữ) của Nguyễn Trung Dũng",
                        "namSinh": "2010?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Trung Dũng; đối chiếu năm sinh"
                      },
                      {
                        "ma": "D06-035",
                        "hoTen": "Nguyễn Minh Quân",
                        "gioiTinh": "Nam",
                        "thuBac": 2,
                        "vaiVe": "Con thứ 2 (Nam) của Nguyễn Trung Dũng",
                        "namSinh": "2012?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Trung Dũng; đối chiếu năm sinh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-043",
                    "hoTen": "Nguyễn Đức Mạnh",
                    "gioiTinh": "Nam",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nam) của Nguyễn Đức Vinh",
                    "namSinh": "1985?",
                    "ghiChu": "Đã nối đúng 1 con Đời 6 (Đức Hưng); đối chiếu tên vợ",
                    "voChong": {
                      "ma": "D05-043-V1",
                      "hoTen": "Ngô Thị Nữ",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Đức Mạnh",
                      "namSinh": "1987?"
                    },
                    "con": [
                      {
                        "ma": "D06-036",
                        "hoTen": "Nguyễn Đức Hưng",
                        "gioiTinh": "Nam",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nam) của Nguyễn Đức Mạnh",
                        "namSinh": "2013?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Đức Mạnh; đối chiếu năm sinh"
                      }
                    ]
                  }
                ]
              },
              {
                "ma": "D04-032",
                "hoTen": "Nguyễn Thị An",
                "gioiTinh": "Nữ",
                "thuBac": 4,
                "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Kịu",
                "namSinh": "1956?",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Kịu; đối chiếu năm sinh"
              },
              {
                "ma": "D04-033",
                "hoTen": "Nguyễn Viết Xuân",
                "gioiTinh": "Nam",
                "thuBac": 5,
                "vaiVe": "Con thứ 5 (Nam) của Nguyễn Văn Kịu",
                "namSinh": "1958?",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Kịu; đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-033-V1",
                  "hoTen": "Nguyễn Thị Thông",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Viết Xuân",
                  "namSinh": "1961?"
                },
                "con": [
                  {
                    "ma": "D05-044",
                    "hoTen": "Nguyễn Trung Hiếu",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Viết Xuân",
                    "namSinh": "1984?",
                    "ghiChu": "Đã nối đúng 1 con Đời 6 (Minh Nhật)",
                    "voChong": {
                      "ma": "D05-044-V1",
                      "hoTen": "Đoàn Thị Lam",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Trung Hiếu",
                      "namSinh": "1986?"
                    },
                    "con": [
                      {
                        "ma": "D06-037",
                        "hoTen": "Nguyễn Minh Nhật",
                        "gioiTinh": "Nam",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nam) của Nguyễn Trung Hiếu",
                        "namSinh": "2012?",
                        "ghiChu": "Đã nối đúng cha Nguyễn Trung Hiếu; đối chiếu năm sinh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-045",
                    "hoTen": "Nguyễn Trung Hòa",
                    "gioiTinh": "Nam",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nam) của Nguyễn Viết Xuân",
                    "namSinh": "1986?",
                    "ghiChu": "Không có đường nối con"
                  },
                  {
                    "ma": "D05-046",
                    "hoTen": "Nguyễn Thị Sương",
                    "gioiTinh": "Nữ",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Viết Xuân",
                    "namSinh": "1992?",
                    "ghiChu": "Không có đường nối con"
                  }
                ]
              },
              {
                "ma": "D04-034",
                "hoTen": "Nguyễn Thị Lan",
                "gioiTinh": "Nữ",
                "thuBac": 6,
                "vaiVe": "Con thứ 6 (Nữ) của Nguyễn Văn Kịu",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Kịu"
              },
              {
                "ma": "D04-035",
                "hoTen": "Nguyễn Xuân Dũng",
                "gioiTinh": "Nam",
                "thuBac": 7,
                "vaiVe": "Con thứ 7 (Nam) của Nguyễn Văn Kịu",
                "namSinh": "1966?",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Kịu; đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-035-V1",
                  "hoTen": "Trần Thị Hoa",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Xuân Dũng",
                  "namSinh": "1968?"
                },
                "con": [
                  {
                    "ma": "D05-047",
                    "hoTen": "Nguyễn Anh Tuấn",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Xuân Dũng",
                    "namSinh": "1989?",
                    "ghiChu": "Không có đường nối con"
                  },
                  {
                    "ma": "D05-048",
                    "hoTen": "Nguyễn Anh Tú",
                    "gioiTinh": "Không rõ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 của Nguyễn Xuân Dũng",
                    "namSinh": "1994?",
                    "ghiChu": "Không có đường nối con"
                  }
                ]
              },
              {
                "ma": "D04-036",
                "hoTen": "Nguyễn Văn Thanh",
                "gioiTinh": "Nam",
                "thuBac": 8,
                "vaiVe": "Con thứ 8 (Nam) của Nguyễn Văn Kịu",
                "namSinh": "1973?",
                "ghiChu": "Đã nối đúng cha Nguyễn Văn Kịu; đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-036-V1",
                  "hoTen": "Trần Thị Lĩnh",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Thanh",
                  "namSinh": "1976?"
                },
                "con": [
                  {
                    "ma": "D05-049",
                    "hoTen": "Nguyễn Thành Trung",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Thanh",
                    "namSinh": "1994?",
                    "ghiChu": "Không có đường nối con"
                  },
                  {
                    "ma": "D05-050",
                    "hoTen": "Nguyễn Thành Sơn",
                    "gioiTinh": "Nam",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Thanh",
                    "namSinh": "1998?",
                    "ghiChu": "Cần đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-051",
                    "hoTen": "Nguyễn Thị Thu",
                    "gioiTinh": "Nữ",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Văn Thanh",
                    "namSinh": "2005?",
                    "ghiChu": "Cần đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-052",
                    "hoTen": "Nguyễn Thị Thảo",
                    "gioiTinh": "Nữ",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Thanh",
                    "namSinh": "2005?",
                    "ghiChu": "Cần đối chiếu năm sinh"
                  }
                ]
              }
            ]
          },
          {
            "ma": "D03-011",
            "hoTen": "Nguyễn Văn Cứng",
            "gioiTinh": "Nam",
            "thuBac": 2,
            "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Cận",
            "ghiChu": "Không có đường nối con"
          },
          {
            "ma": "D03-012",
            "hoTen": "Nguyễn Văn Kỵ",
            "gioiTinh": "Nam",
            "thuBac": 3,
            "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Cận",
            "ghiChu": "Không có đường nối con"
          },
          {
            "ma": "D03-013",
            "hoTen": "Nguyễn Thị Hoe",
            "gioiTinh": "Nữ",
            "thuBac": 4,
            "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Cận",
            "ghiChu": "Không có đường nối con"
          }
        ]
      },
      {
        "ma": "D02-004",
        "hoTen": "Nguyễn Văn Cánh",
        "gioiTinh": "Nam",
        "thuBac": 4,
        "chi": "Nhánh 4 - Nguyễn Văn Cánh",
        "vaiVe": "Con thứ 4 (Nam) của Nguyễn Văn Nhơn",
        "ghiChu": "Không có đường nối con",
        "voChong": {
          "ma": "D02-004-V1",
          "hoTen": "Nguyễn Thị Duyệt",
          "gioiTinh": "Nữ",
          "vaiVe": "Vợ của Nguyễn Văn Cánh"
        }
      },
      {
        "ma": "D02-005",
        "hoTen": "Nguyễn Văn Thành",
        "gioiTinh": "Nam",
        "thuBac": 5,
        "chi": "Nhánh 5 - Nguyễn Văn Thành",
        "vaiVe": "Con thứ 5 (Nam) của Nguyễn Văn Nhơn",
        "hauSu": {
          "ngayGio": "24/03",
          "namMat": 1945,
          "ngayMat": "24/03/1945"
        },
        "ghiChu": "Đọc rõ từ ảnh cận cảnh",
        "voChong": {
          "ma": "D02-005-V1",
          "hoTen": "Nguyễn Thị Lương",
          "gioiTinh": "Nữ",
          "vaiVe": "Vợ của Nguyễn Văn Thành",
          "hauSu": {
            "ngayGio": "01/03",
            "namMat": 1945,
            "ngayMat": "01/03/1945"
          }
        },
        "con": [
          {
            "ma": "D03-014",
            "hoTen": "Nguyễn Văn Lương",
            "gioiTinh": "Nam",
            "thuBac": 1,
            "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Thành",
            "hauSu": {
              "namMat": 1945,
              "ngayMat": "??/??/1945"
            },
            "ghiChu": "Không có đường nối con; mất năm 1945"
          },
          {
            "ma": "D03-015",
            "hoTen": "Nguyễn Văn Giao",
            "gioiTinh": "Nam",
            "thuBac": 2,
            "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Thành",
            "hauSu": {
              "ngayGio": "19/08",
              "namMat": "2010?",
              "ngayMat": "19/08/2010?"
            },
            "ghiChu": "Cần đối chiếu tháng mất (06 hay 08)",
            "voChong": {
              "ma": "D03-015-V1",
              "hoTen": "Nguyễn Thị Rớt",
              "gioiTinh": "Nữ",
              "vaiVe": "Vợ của Nguyễn Văn Giao",
              "tenGoiKhac": "Bà Giao"
            },
            "con": [
              {
                "ma": "D04-037",
                "hoTen": "Nguyễn Văn Hồng",
                "gioiTinh": "Nam",
                "thuBac": 1,
                "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Giao",
                "namSinh": "1962?",
                "ghiChu": "Cần đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-037-V1",
                  "hoTen": "Phạm Thị Dung",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Hồng",
                  "namSinh": "1963?"
                },
                "con": [
                  {
                    "ma": "D05-053",
                    "hoTen": "Nguyễn Văn Cường",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Hồng",
                    "namSinh": 1985,
                    "hauSu": {
                      "namMat": 1985,
                      "ngayMat": "1985"
                    },
                    "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                  },
                  {
                    "ma": "D05-054",
                    "hoTen": "Nguyễn Ánh Minh",
                    "gioiTinh": "Không rõ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 của Nguyễn Văn Hồng",
                    "namSinh": 1987,
                    "ghiChu": "Không có đường nối con; đối chiếu giới tính"
                  },
                  {
                    "ma": "D05-055",
                    "hoTen": "Nguyễn Thị Hoa",
                    "gioiTinh": "Nữ",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Văn Hồng",
                    "namSinh": "1990?",
                    "ghiChu": "Cần đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-056",
                    "hoTen": "Nguyễn Văn Sáng",
                    "gioiTinh": "Nam",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nam) của Nguyễn Văn Hồng",
                    "namSinh": "1993?",
                    "ghiChu": "Cần đối chiếu năm sinh"
                  }
                ]
              },
              {
                "ma": "D04-038",
                "hoTen": "Nguyễn Thị Hiền",
                "gioiTinh": "Nữ",
                "thuBac": 2,
                "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Giao",
                "namSinh": "1964?",
                "ghiChu": "Cần đối chiếu năm sinh"
              },
              {
                "ma": "D04-039",
                "hoTen": "Nguyễn Văn Hiển",
                "gioiTinh": "Nam",
                "thuBac": 3,
                "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Giao",
                "namSinh": "1969?",
                "ghiChu": "Cần đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-039-V1",
                  "hoTen": "Phạm Thị Toàn",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Hiển",
                  "namSinh": "1973?"
                },
                "con": [
                  {
                    "ma": "D05-057",
                    "hoTen": "Nguyễn Thị Thu",
                    "gioiTinh": "Nữ",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Hiển",
                    "namSinh": "1994?",
                    "ghiChu": "Cần đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-058",
                    "hoTen": "Nguyễn Văn Thắng",
                    "gioiTinh": "Nam",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Hiển",
                    "namSinh": "1998?",
                    "ghiChu": "Cần đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-059",
                    "hoTen": "Nguyễn Văn Chiến",
                    "gioiTinh": "Nam",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Hiển",
                    "namSinh": "2000?",
                    "ghiChu": "Cần đối chiếu năm sinh"
                  }
                ]
              },
              {
                "ma": "D04-040",
                "hoTen": "Nguyễn Thị Vân",
                "gioiTinh": "Nữ",
                "thuBac": 4,
                "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Giao",
                "namSinh": "1971?",
                "ghiChu": "Cần đối chiếu năm sinh (1971 hay 1972)"
              },
              {
                "ma": "D04-041",
                "hoTen": "Nguyễn Văn Hải",
                "gioiTinh": "Nam",
                "thuBac": 5,
                "vaiVe": "Con thứ 5 (Nam) của Nguyễn Văn Giao",
                "namSinh": "1973?",
                "ghiChu": "Đã nối đúng 2 con Đời 5; đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-041-V1",
                  "hoTen": "Phạm Thị Bình",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Hải",
                  "namSinh": "1982?"
                },
                "con": [
                  {
                    "ma": "D05-060",
                    "hoTen": "Nguyễn Thị Kim Nhung",
                    "gioiTinh": "Nữ",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Hải",
                    "namSinh": "2004?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hải; đối chiếu năm sinh"
                  },
                  {
                    "ma": "D05-061",
                    "hoTen": "Nguyễn Trung Nguyên",
                    "gioiTinh": "Nam",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Hải",
                    "namSinh": "2006?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Hải; đối chiếu năm sinh"
                  }
                ]
              },
              {
                "ma": "D04-042",
                "hoTen": "Nguyễn Thị Tuyết",
                "gioiTinh": "Nữ",
                "thuBac": 6,
                "vaiVe": "Con thứ 6 (Nữ) của Nguyễn Văn Giao",
                "namSinh": "1977?",
                "ghiChu": "Cần đối chiếu năm sinh"
              }
            ]
          },
          {
            "ma": "D03-016",
            "hoTen": "8 người khác",
            "gioiTinh": "Không rõ",
            "thuBac": 3,
            "vaiVe": "Các con khác của Nguyễn Văn Thành",
            "hauSu": {
              "namMat": 1945,
              "ngayMat": "1945"
            },
            "ghiChu": "Ghi chú trên phả đồ gốc: 8 người khác mất năm 1945"
          }
        ]
      },
      {
        "ma": "D02-006",
        "hoTen": "Nguyễn Văn Công",
        "gioiTinh": "Nam",
        "thuBac": 6,
        "chi": "Nhánh 6 - Nguyễn Văn Công",
        "vaiVe": "Con thứ 6 (Nam) của Nguyễn Văn Nhơn",
        "hauSu": {
          "ngayGio": "20/10",
          "namMat": 1945,
          "ngayMat": "20/10/1945"
        },
        "ghiChu": "Đọc rõ từ ảnh cận cảnh",
        "voChong": {
          "ma": "D02-006-V1",
          "hoTen": "Nguyễn Thị Cưu",
          "gioiTinh": "Nữ",
          "vaiVe": "Vợ của Nguyễn Văn Công",
          "hauSu": {
            "ngayGio": "19/04",
            "namMat": 1945,
            "ngayMat": "19/04/1945"
          }
        },
        "con": [
          {
            "ma": "D03-017",
            "hoTen": "Nguyễn Thị Châu",
            "gioiTinh": "Nữ",
            "thuBac": 1,
            "vaiVe": "Con trưởng (Nữ) của Nguyễn Văn Công",
            "namSinh": 1928,
            "ghiChu": "Không có đường nối con"
          },
          {
            "ma": "D03-018",
            "hoTen": "Nguyễn Thị Chất",
            "gioiTinh": "Nữ",
            "thuBac": 2,
            "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Công",
            "namSinh": 1932,
            "ghiChu": "Không có đường nối con"
          },
          {
            "ma": "D03-019",
            "hoTen": "Nguyễn Xuân Dung",
            "tenGoiKhac": "Ô. Thung",
            "gioiTinh": "Nam",
            "thuBac": 3,
            "vaiVe": "Con thứ 3 (Nam) của Nguyễn Văn Công",
            "namSinh": 1933,
            "hauSu": {
              "ngayGio": "16/06",
              "namMat": 1997,
              "ngayMat": "16/06/1997"
            },
            "ghiChu": "Đọc rõ từ ảnh cận cảnh",
            "voChong": {
              "ma": "D03-019-V1",
              "hoTen": "Lương Thị Thư",
              "gioiTinh": "Nữ",
              "vaiVe": "Vợ của Nguyễn Xuân Dung",
              "namSinh": 1934,
              "hauSu": {
                "ngayGio": "18/02",
                "namMat": 2004,
                "ngayMat": "18/02/2004"
              }
            },
            "con": [
              {
                "ma": "D04-043",
                "hoTen": "Nguyễn Thị Thung",
                "gioiTinh": "Nữ",
                "thuBac": 1,
                "vaiVe": "Con trưởng (Nữ) của Nguyễn Xuân Dung",
                "namSinh": "1958?",
                "ghiChu": "Cần đối chiếu năm sinh"
              },
              {
                "ma": "D04-044",
                "hoTen": "Nguyễn Thị Xuân",
                "gioiTinh": "Nữ",
                "thuBac": 2,
                "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Xuân Dung",
                "namSinh": "1959?",
                "ghiChu": "Cần đối chiếu năm sinh"
              },
              {
                "ma": "D04-045",
                "hoTen": "Nguyễn Tiến Châu",
                "gioiTinh": "Nam",
                "thuBac": 3,
                "vaiVe": "Con thứ 3 (Nam) của Nguyễn Xuân Dung",
                "namSinh": "1963?",
                "ghiChu": "Đã nối đúng 4 con Đời 5; đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-045-V1",
                  "hoTen": "Nguyễn Thị Nhì",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Tiến Châu",
                  "namSinh": "1964?"
                },
                "con": [
                  {
                    "ma": "D05-062",
                    "hoTen": "Nguyễn Mạnh Hùng",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Tiến Châu",
                    "namSinh": "1986?",
                    "ghiChu": "Đã nối đúng cha Tiến Châu và 1 con Đời 6 (Trà My)",
                    "voChong": {
                      "ma": "D05-062-V1",
                      "hoTen": "Phạm Xuân Thúy",
                      "gioiTinh": "Nữ",
                      "vaiVe": "Vợ của Nguyễn Mạnh Hùng",
                      "namSinh": "1989?"
                    },
                    "con": [
                      {
                        "ma": "D06-038",
                        "hoTen": "Nguyễn Thị Trà My",
                        "gioiTinh": "Nữ",
                        "thuBac": 1,
                        "vaiVe": "Con trưởng (Nữ) của Nguyễn Mạnh Hùng",
                        "namSinh": 2012,
                        "ghiChu": "Đọc rõ từ ảnh cận cảnh"
                      }
                    ]
                  },
                  {
                    "ma": "D05-063",
                    "hoTen": "Nguyễn Quang Khánh",
                    "gioiTinh": "Nam",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nam) của Nguyễn Tiến Châu",
                    "namSinh": "1987?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Tiến Châu"
                  },
                  {
                    "ma": "D05-064",
                    "hoTen": "Nguyễn Thị Diệu Linh",
                    "gioiTinh": "Nữ",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Tiến Châu",
                    "namSinh": "1990?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Tiến Châu"
                  },
                  {
                    "ma": "D05-065",
                    "hoTen": "Nguyễn Thị Minh Kiều",
                    "gioiTinh": "Nữ",
                    "thuBac": 4,
                    "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Tiến Châu",
                    "namSinh": "1996?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Tiến Châu"
                  }
                ]
              },
              {
                "ma": "D04-046",
                "hoTen": "Nguyễn Hồng Chương",
                "gioiTinh": "Nam",
                "thuBac": 4,
                "vaiVe": "Con thứ 4 (Nam) của Nguyễn Xuân Dung",
                "namSinh": "1966?",
                "hauSu": {
                  "ngayGio": "28/08",
                  "namMat": "2013?",
                  "ngayMat": "28/08/2013?"
                },
                "ghiChu": "Đã nối đúng 3 con Đời 5; đối chiếu ngày mất",
                "voChong": {
                  "ma": "D04-046-V1",
                  "hoTen": "Phạm Thị Sỹ",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Hồng Chương",
                  "namSinh": "1971?"
                },
                "con": [
                  {
                    "ma": "D05-066",
                    "hoTen": "Nguyễn Thị Phương Hiền",
                    "gioiTinh": "Nữ",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nữ) của Nguyễn Hồng Chương",
                    "namSinh": "1992?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Hồng Chương"
                  },
                  {
                    "ma": "D05-067",
                    "hoTen": "Nguyễn Hoàng Hải",
                    "gioiTinh": "Nam",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nam) của Nguyễn Hồng Chương",
                    "namSinh": "1995?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Hồng Chương"
                  },
                  {
                    "ma": "D05-068",
                    "hoTen": "Nguyễn Thị Mai Hiền",
                    "gioiTinh": "Nữ",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Hồng Chương",
                    "namSinh": "2001?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Hồng Chương"
                  }
                ]
              },
              {
                "ma": "D04-047",
                "hoTen": "Nguyễn Ngọc Hiển",
                "gioiTinh": "Nam",
                "thuBac": 5,
                "vaiVe": "Con thứ 5 (Nam) của Nguyễn Xuân Dung",
                "namSinh": "1969?",
                "ghiChu": "Đã nối đúng 3 con Đời 5 (có Nguyễn Phan Trường Tú)",
                "voChong": {
                  "ma": "D04-047-V1",
                  "hoTen": "Phan Thị Kỳ",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Ngọc Hiển",
                  "namSinh": "1970?"
                },
                "con": [
                  {
                    "ma": "D05-069",
                    "hoTen": "Nguyễn Thị Hồng Lê",
                    "gioiTinh": "Nữ",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nữ) của Nguyễn Ngọc Hiển",
                    "namSinh": "1993?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Ngọc Hiển"
                  },
                  {
                    "ma": "D05-070",
                    "hoTen": "Nguyễn Thị Ngọc Anh",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Ngọc Hiển",
                    "namSinh": "1996?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Ngọc Hiển"
                  },
                  {
                    "ma": "D05-071",
                    "hoTen": "Nguyễn Phan Trường Tú",
                    "gioiTinh": "Nam",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nam) của Nguyễn Ngọc Hiển",
                    "namSinh": "2004?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Ngọc Hiển (mẹ Phan Thị Kỳ)"
                  }
                ]
              },
              {
                "ma": "D04-048",
                "hoTen": "Nguyễn Thị Lan",
                "gioiTinh": "Nữ",
                "thuBac": 6,
                "vaiVe": "Con thứ 6 (Nữ) của Nguyễn Xuân Dung",
                "namSinh": "1972?",
                "ghiChu": "Cần đối chiếu năm sinh"
              },
              {
                "ma": "D04-049",
                "hoTen": "Nguyễn Thị Hường",
                "gioiTinh": "Nữ",
                "thuBac": 7,
                "vaiVe": "Con thứ 7 (Nữ) của Nguyễn Xuân Dung",
                "namSinh": "1975?",
                "ghiChu": "Cần đối chiếu năm sinh"
              }
            ]
          },
          {
            "ma": "D03-020",
            "hoTen": "Nguyễn Văn Tân",
            "gioiTinh": "Nam",
            "thuBac": 4,
            "vaiVe": "Con thứ 4 (Nam) của Nguyễn Văn Công",
            "namSinh": 1938,
            "hauSu": {
              "ngayGio": "26/05",
              "namMat": "2001?",
              "ngayMat": "26/05/2001?"
            },
            "ghiChu": "Cần đối chiếu tháng mất (05 hay 09)",
            "voChong": {
              "ma": "D03-020-V1",
              "hoTen": "Nguyễn Thị Thu",
              "gioiTinh": "Nữ",
              "vaiVe": "Vợ của Nguyễn Văn Tân",
              "tenGoiKhac": "Bà Trung",
              "namSinh": 1938
            },
            "con": [
              {
                "ma": "D04-050",
                "hoTen": "Nguyễn Văn Trung",
                "gioiTinh": "Nam",
                "thuBac": 1,
                "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Tân",
                "namSinh": "1960?",
                "ghiChu": "Đã nối đúng 2 con Đời 5; đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-050-V1",
                  "hoTen": "Nguyễn Thị Đào",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Trung",
                  "namSinh": "1962?"
                },
                "con": [
                  {
                    "ma": "D05-072",
                    "hoTen": "Nguyễn Văn Thanh",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Trung",
                    "namSinh": "1988?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Trung"
                  },
                  {
                    "ma": "D05-073",
                    "hoTen": "Nguyễn Thị Thương",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Trung",
                    "namSinh": "1991?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Trung"
                  }
                ]
              },
              {
                "ma": "D04-051",
                "hoTen": "Nguyễn Văn Bình",
                "gioiTinh": "Nam",
                "thuBac": 2,
                "vaiVe": "Con thứ 2 (Nam) của Nguyễn Văn Tân",
                "namSinh": "1964?",
                "ghiChu": "Đã nối đúng 3 con Đời 5; đối chiếu năm sinh",
                "voChong": {
                  "ma": "D04-051-V1",
                  "hoTen": "Phạm Thị Huy",
                  "gioiTinh": "Nữ",
                  "vaiVe": "Vợ của Nguyễn Văn Bình",
                  "namSinh": "1965?"
                },
                "con": [
                  {
                    "ma": "D05-074",
                    "hoTen": "Nguyễn Đức Phương",
                    "gioiTinh": "Nam",
                    "thuBac": 1,
                    "vaiVe": "Con trưởng (Nam) của Nguyễn Văn Bình",
                    "namSinh": "1987?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Bình"
                  },
                  {
                    "ma": "D05-075",
                    "hoTen": "Nguyễn Thị Hà",
                    "gioiTinh": "Nữ",
                    "thuBac": 2,
                    "vaiVe": "Con thứ 2 (Nữ) của Nguyễn Văn Bình",
                    "namSinh": "1990?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Bình"
                  },
                  {
                    "ma": "D05-076",
                    "hoTen": "Nguyễn Thị Hồng Hạnh",
                    "gioiTinh": "Nữ",
                    "thuBac": 3,
                    "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Văn Bình",
                    "namSinh": "1992?",
                    "ghiChu": "Đã nối đúng cha Nguyễn Văn Bình"
                  }
                ]
              },
              {
                "ma": "D04-052",
                "hoTen": "Nguyễn Thị Hoa",
                "gioiTinh": "Nữ",
                "thuBac": 3,
                "vaiVe": "Con thứ 3 (Nữ) của Nguyễn Văn Tân",
                "namSinh": "1967?",
                "ghiChu": "Không có đường nối con"
              },
              {
                "ma": "D04-053",
                "hoTen": "Nguyễn Thị Mai",
                "gioiTinh": "Nữ",
                "thuBac": 4,
                "vaiVe": "Con thứ 4 (Nữ) của Nguyễn Văn Tân",
                "namSinh": "1973?",
                "ghiChu": "Cần đối chiếu năm sinh (1973 hay 1975)"
              },
              {
                "ma": "D04-054",
                "hoTen": "Nguyễn Thị Lam",
                "gioiTinh": "Nữ",
                "thuBac": 5,
                "vaiVe": "Con thứ 5 (Nữ) của Nguyễn Văn Tân",
                "namSinh": "1974?",
                "ghiChu": "Cần đối chiếu năm sinh (1974 hay 1979)"
              }
            ]
          },
          {
            "ma": "D03-021",
            "hoTen": "Nguyễn Thị Kỳ",
            "gioiTinh": "Nữ",
            "thuBac": 5,
            "vaiVe": "Con thứ 5 (Nữ) của Nguyễn Văn Công",
            "namSinh": 1940,
            "hauSu": {
              "namMat": 2010,
              "ngayMat": "2010"
            },
            "ghiChu": "Không có đường nối con"
          }
        ]
      }
    ]
  }
};

// =============================================================================
// LOGIC ỨNG DỤNG GIA PHẢ SỐ
// =============================================================================
window.createGiaPhaComponent = function (DCLogic, React) {
  return class Component extends DCLogic {
    constructor(props) {
      super(props);
      this.treeRef = React.createRef();
      this.fileInputRef = React.createRef();
      this.STORAGE_KEY = 'gia_pha_so_nguyen_c1_n2_v2';

      const loaded = this.loadInitialFamily();
      this.state = {
        screen: 'tree',
        selKey: (loaded.data.cuTo && loaded.data.cuTo.ma) || 'root',
        drawerOpen: false,
        fontBoost: false,
        q: '',
        activeBranch: 'ALL',
        verticalFromGen3: true,
        collapsedMap: {},
        treeZoom: 1,
        giaPha: loaded.data,
        isCustomData: loaded.isCustom,
        importNotice: null,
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

    fmt(n) {
      return n.toLocaleString('vi-VN') + ' \u20ab';
    }

    duLieuGiaPhaMacDinh() {
      return JSON.parse(JSON.stringify(window.GIA_PHA_MAC_DINH));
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

    loadInitialFamily() {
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
      return { data: this.duLieuGiaPhaMacDinh(), isCustom: false };
    }

    exportJson() {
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
          text: 'Đã tải xuống file gia-pha.json. Bạn có thể mở chỉnh sửa rồi bấm "Nhập JSON" để cập nhật lại.'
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
          try {
            if (window.localStorage) window.localStorage.setItem(this.STORAGE_KEY, JSON.stringify(parsed));
          } catch (storageErr) {}

          const ds = this.flattenFamily(parsed.cuTo);
          let maxGen = 0;
          ds.forEach(x => { if (x.gen > maxGen) maxGen = x.gen; });

          this.setState({
            giaPha: parsed,
            isCustomData: true,
            activeBranch: 'ALL',
            collapsedMap: {},
            selKey: (parsed.cuTo && parsed.cuTo.ma) || 'root',
            drawerOpen: false,
            importNotice: {
              type: 'ok',
              text: 'Đã cập nhật cây gia phả từ "' + file.name + '" (' + maxGen + ' đời · ' + ds.length + ' thẻ thành viên) và tự động lưu trên trình duyệt.'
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
      const def = this.duLieuGiaPhaMacDinh();
      this.setState({
        giaPha: def,
        isCustomData: false,
        activeBranch: 'ALL',
        collapsedMap: {},
        selKey: (def.cuTo && def.cuTo.ma) || 'root',
        drawerOpen: false,
        importNotice: { type: 'ok', text: 'Đã khôi phục dữ liệu gia phả mặc định.' }
      });
    }

    layDanhSachVoChong(nguoi) {
      if (!nguoi.voChong) return [];
      return Array.isArray(nguoi.voChong) ? nguoi.voChong : [nguoi.voChong];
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

      // ===== THẺ CHỮ DỌC (TỪ ĐỜI 3 TRỞ ĐI) =====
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

      // ===== THẺ CHỮ NGANG (ĐỜI 1, ĐỜI 2 HOẶC KHI TẮT CHẾ ĐỘ CHỮ DỌC) =====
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
            transactions: [{ by: 'Hệ thống (giao dịch ACID)', type: 'CHI', amount: r.reward, reason: 'Thưởng khuyến học — ' + r.name, at: '17/12/2026 16:51' }].concat(s.transactions),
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
      const roleLabels = {
        SUPER_ADMIN: 'Quản trị tối cao (Super Admin)',
        BRANCH_ADMIN: 'Quản trị chi họ (Branch Admin)',
        MEMBER: 'Thành viên'
      };

      const giaPha = s.giaPha;
      const meta = this.buildTreeMeta(giaPha.cuTo);
      const rawList = this.flattenFamily(giaPha.cuTo);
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

      const branchChildren = (giaPha.cuTo && giaPha.cuTo.con) || [];
      const branchButtons = [
        {
          id: 'ALL',
          label: 'Tất cả (' + branchChildren.length + ' nhánh)',
          go: () => this.selectBranch('ALL'),
          style: 'min-height: 36px; padding: 0 12px; border-radius: 999px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: \'Be Vietnam Pro\', sans-serif;' +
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
          style: 'min-height: 36px; padding: 0 12px; border-radius: 999px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: \'Be Vietnam Pro\', sans-serif;' +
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
      const firstKey = rawList[0] ? rawList[0].k : 'root';
      const sel = ms[s.selKey] || ms[firstKey];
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
        { label: 'Địa chỉ', value: canSeeSensitive ? (sel.address || 'Chưa cập nhật') : mask, ls: canSeeSensitive ? 'normal' : '2px' }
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

      const bioDisplay = sel.bio || sel.note || 'Chưa có tiểu sử chi tiết. Có thể bổ sung trong tệp gia-pha.json.';

      return {
        uiZoom: s.fontBoost ? '120%' : '100%',
        toggleFont: () => this.setState(st => ({ fontBoost: !st.fontBoost })),
        fontBtnBg: s.fontBoost ? '#D4AF37' : 'rgba(255,255,255,0.12)',
        fontBtnColor: s.fontBoost ? '#5C4708' : '#FFFFFF',
        fontBtnBorder: s.fontBoost ? '#D4AF37' : 'rgba(212,175,55,0.6)',
        roleLabel: roleLabels[role] || role,
        headerSubtitle: 'Dòng họ ' + (giaPha.dongHo || '') + (giaPha.queQuan ? ' — ' + giaPha.queQuan : ''),
        treeStats: maxGen + ' đời · ' + directCount + ' thành viên trực hệ · ' + spouseCount + ' vợ/chồng (Tổng ' + rawList.length + ' thẻ)',
        treeNodes: this.renderTreeNode(giaPha.cuTo, ms, 'root', s.activeBranch, 1, s.verticalFromGen3, s.collapsedMap, meta.descCounts),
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
        canEditTree: role !== 'MEMBER',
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
