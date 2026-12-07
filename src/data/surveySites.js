// Map points for the survey sites in the catalog: one point per project site, not per district.
//
// Addresses are copied from the cover/location page of each report (or the GEO_Database Excel)
// and keep the pre-2025 administrative names used there. Coordinates come from OpenStreetMap
// (industrial-park outlines and named streets) or Wikidata (pre-2025 commune points); `source`
// links to the exact object used. `precision` says what the point stands for:
//   site     – the street, plot or plant named in the report
//   zone     – the industrial park named in the report (centre of its outline)
//   commune  – a representative point of the commune/ward named in the report
//   district – only the district could be located; the commune still needs a source
// A site with `match` claims the documents of its zone whose relPath matches; a site without
// `match` takes the rest of its zone.

export const SITE_PRECISIONS = ["site", "zone", "commune", "district"];

export const SURVEY_SITES = [
  {
    key: "chau-duc", provinceSlug: "ba-ria-vung-tau", zone: "chau-duc",
    name: "KCN Châu Đức", address: "Lô 21, KCN Châu Đức, xã Suối Nghệ, huyện Châu Đức, Bà Rịa - Vũng Tàu",
    precision: "zone", lat: 10.5849, lng: 107.17389, source: "https://www.openstreetmap.org/relation/21324382"
  },
  {
    key: "phu-my-2", provinceSlug: "ba-ria-vung-tau", zone: "phu-my-2",
    name: "KCN Phú Mỹ II", address: "Lô 23, KCN Phú Mỹ II, phường Phú Mỹ, thị xã Phú Mỹ, Bà Rịa - Vũng Tàu",
    precision: "zone", lat: 10.55026, lng: 107.05113, source: "https://www.openstreetmap.org/way/1193514671",
    note: {
      vi: "Báo cáo Bao bì Hiệp Thành chỉ ghi thị xã Phú Mỹ; vị trí lấy theo thư mục KCN Phú Mỹ 2.",
      en: "The Hiep Thanh packaging report only names Phu My town; its point follows the Phu My 2 folder.",
      ja: "ヒエップタイン包装の報告書はフーミー町のみ記載。位置はフーミー2のフォルダに基づく。"
    }
  },
  {
    key: "bac-lieu-phuong-7", provinceSlug: "bac-lieu", zone: "cum-trung-tam-thuong-mai-bac-lieu",
    name: "Phường 7, TP. Bạc Liêu", address: "Phường 7, TP. Bạc Liêu, Bạc Liêu",
    precision: "commune", lat: 9.30194, lng: 105.71583, source: "https://www.wikidata.org/wiki/Q10806813"
  },
  {
    key: "ben-tre-binh-phu", provinceSlug: "ben-tre", zone: "bv-da-khoa-tinh-ben-tre",
    name: "BV Đa khoa tỉnh Bến Tre", address: "Xã Bình Phú, TP. Bến Tre, Bến Tre",
    precision: "commune", lat: 10.23878, lng: 106.35316, source: "https://www.openstreetmap.org/search?query=Ngh%C4%A9a%20Trang%20B%C3%ACnh%20Ph%C3%BA%2C%20B%E1%BA%BFn%20Tre",
    note: {
      vi: "Điểm tham chiếu trong xã Bình Phú (nghĩa trang Bình Phú), chưa phải vị trí bệnh viện.",
      en: "Reference point inside Binh Phu commune (Binh Phu cemetery), not the hospital itself.",
      ja: "ビンフー社内の参照点（ビンフー墓地）で、病院の位置ではない。"
    }
  },
  {
    key: "giao-long", provinceSlug: "ben-tre", zone: "giao-long",
    name: "KCN Giao Long", address: "KCN Giao Long, xã Giao Long, huyện Châu Thành, Bến Tre",
    precision: "zone", lat: 10.29861, lng: 106.40021, source: "https://www.openstreetmap.org/way/1041311776"
  },
  {
    key: "bau-bang", provinceSlug: "binh-duong", zone: "bau-bang",
    name: "KCN Bàu Bàng", address: "Lô A-5A-CN, KCN Bàu Bàng, xã Lai Uyên, huyện Bàu Bàng, Bình Dương",
    precision: "zone", lat: 11.25802, lng: 106.60293, source: "https://www.openstreetmap.org/way/790548272"
  },
  {
    key: "phu-tan", provinceSlug: "binh-duong", zone: "phu-tan",
    name: "KCN Phú Tân", address: "Lô D1–D5, KCN Phú Tân, phường Hòa Phú, TP. Thủ Dầu Một, Bình Dương",
    precision: "zone", lat: 11.09813, lng: 106.67911, source: "https://www.openstreetmap.org/way/1463022980"
  },
  {
    key: "phu-tho", provinceSlug: "binh-duong", zone: "phu-tho",
    name: "KDC Phú Thọ", address: "Phường Phú Thọ, TP. Thủ Dầu Một, Bình Dương",
    precision: "commune", lat: 10.9575, lng: 106.66556, source: "https://www.wikidata.org/wiki/Q10806124"
  },
  {
    key: "tan-binh", provinceSlug: "binh-duong", zone: "tan-binh",
    name: "KCN Tân Bình", address: "KCN Tân Bình, huyện Tân Uyên (nay Bắc Tân Uyên), Bình Dương",
    precision: "zone", lat: 11.20079, lng: 106.71321, source: "https://www.openstreetmap.org/way/790553092"
  },
  {
    key: "vsip-i", provinceSlug: "binh-duong", zone: "vsip-i",
    name: "KCN VSIP I", address: "KCN VSIP 1, phường Bình Hòa, TP. Thuận An, Bình Dương",
    precision: "zone", lat: 10.9314, lng: 106.72505, source: "https://www.openstreetmap.org/way/291267149"
  },
  {
    key: "vsip-ii-duong-so-5", provinceSlug: "binh-duong", zone: "vsip-ii", match: /KCN VSIP II\.pdf$/i,
    name: "VSIP II · Đường số 5", address: "Đường số 5, VSIP II, phường Hòa Phú, TP. Thủ Dầu Một, Bình Dương",
    precision: "site", lat: 11.08333, lng: 106.67898, source: "https://www.openstreetmap.org/way/235010532"
  },
  {
    key: "vsip-ii-vinh-tan", provinceSlug: "binh-duong", zone: "vsip-ii", match: /VSIPII Tan Uyen/i,
    name: "VSIP II-A · Vĩnh Tân", address: "KCN VSIP II, xã Vĩnh Tân, huyện Tân Uyên, Bình Dương",
    precision: "zone", lat: 11.15609, lng: 106.7047, source: "https://www.openstreetmap.org/node/7055177450"
  },
  {
    key: "becamex-binh-phuoc", provinceSlug: "binh-phuoc", zone: "becamex-binh-phuoc",
    name: "KCN Becamex Bình Phước", address: "Lô B5, KCN và dân cư Becamex - Bình Phước, huyện Chơn Thành, Bình Phước",
    precision: "zone", lat: 11.44957, lng: 106.64807, source: "https://www.openstreetmap.org/way/790558235"
  },
  {
    key: "minh-hung-sikico", provinceSlug: "binh-phuoc", zone: "minh-hung",
    name: "KCN Minh Hưng - Sikico", address: "KCN Minh Hưng - Sikico, xã Đồng Nơ, huyện Hớn Quản, Bình Phước",
    precision: "zone", lat: 11.51151, lng: 106.55968, source: "https://www.openstreetmap.org/way/1554776430"
  },
  {
    key: "ca-mau-phuong-1", provinceSlug: "ca-mau", zone: "tp-ca-mau-khom-5-phuong-1",
    name: "KĐT Khóm 5, Phường 1", address: "Khóm 5, Phường 1, TP. Cà Mau, Cà Mau",
    precision: "commune", lat: 9.19222, lng: 105.13056, source: "https://www.wikidata.org/wiki/Q10806562"
  },
  {
    key: "thot-not", provinceSlug: "can-tho", zone: "thot-not",
    name: "KCN Thốt Nốt", address: "KCN Thốt Nốt, quận Thốt Nốt, TP. Cần Thơ",
    precision: "zone", lat: 10.31661, lng: 105.49357, source: "https://www.openstreetmap.org/way/773079170"
  },
  {
    key: "an-phuoc", provinceSlug: "dong-nai", zone: "an-phuoc",
    name: "KCN An Phước", address: "KCN An Phước, xã An Phước, huyện Long Thành, Đồng Nai",
    precision: "commune", lat: 10.82861, lng: 106.955, source: "https://www.wikidata.org/wiki/Q2556936"
  },
  {
    key: "bien-hoa-2-nestle", provinceSlug: "dong-nai", zone: "bien-hoa", match: /NES+TLE/i,
    name: "Nestlé · KCN Biên Hòa II", address: "Số 7, Đường 17A, KCN Biên Hòa II, TP. Biên Hòa, Đồng Nai",
    precision: "site", lat: 10.92154, lng: 106.8757, source: "https://www.openstreetmap.org/way/836650558"
  },
  {
    key: "bien-hoa-2-west-lake", provinceSlug: "dong-nai", zone: "bien-hoa", match: /WEST LAKE/i,
    name: "West Lake · KCN Biên Hòa II", address: "Số 02, Đường 15A, KCN Biên Hòa 2, TP. Biên Hòa, Đồng Nai",
    precision: "site", lat: 10.91712, lng: 106.87051, source: "https://www.openstreetmap.org/way/294127394"
  },
  {
    key: "giang-dien", provinceSlug: "dong-nai", zone: "giang-dien",
    name: "KCN Giang Điền", address: "Đường số 8, KCN Giang Điền, xã Giang Điền, huyện Trảng Bom, Đồng Nai",
    precision: "zone", lat: 10.89554, lng: 106.9839, source: "https://www.openstreetmap.org/way/793350526"
  },
  {
    key: "nhon-trach-power", provinceSlug: "dong-nai", zone: "nhon-trach", match: /NHA MAY DIEN NHON TRACH 3-4/i,
    name: "Nhà máy điện Nhơn Trạch 3-4", address: "Ông Kèo, xã Phước Khánh, huyện Nhơn Trạch, Đồng Nai",
    precision: "site", lat: 10.6419, lng: 106.83583, source: "https://www.openstreetmap.org/way/1317937609"
  },
  {
    key: "nhon-trach-factory-6", provinceSlug: "dong-nai", zone: "nhon-trach", match: /FACTORY 6/i,
    name: "Factory 6 · Nhơn Trạch", address: "Góc đường D2 và Võ Văn Tần, KCN Nhơn Trạch, huyện Nhơn Trạch, Đồng Nai",
    precision: "site", lat: 10.7012, lng: 106.92995, source: "https://www.openstreetmap.org/way/148115172",
    note: {
      vi: "Báo cáo chỉ ghi huyện Nhơn Trạch; vị trí theo ranh giới mô tả: đường D2 (tây), Võ Văn Tần (bắc).",
      en: "The report only names Nhon Trach district; placed from its boundaries: road D2 (west), Vo Van Tan (north).",
      ja: "報告書はニョンチャック郡のみ記載。境界の記述（西：D2通り、北：ヴォーヴァンタン通り）から配置。"
    }
  },
  {
    key: "nhon-trach-1", provinceSlug: "dong-nai", zone: "nhon-trach", match: /IDICO NHON TRACH I/i,
    name: "IDICO · KCN Nhơn Trạch 1", address: "KCN Nhơn Trạch 1, huyện Nhơn Trạch, Đồng Nai",
    precision: "zone", lat: 10.71916, lng: 106.92288, source: "https://www.openstreetmap.org/way/366493800",
    note: {
      vi: "OpenStreetMap gộp các KCN Nhơn Trạch thành một khu; điểm là tâm cụm KCN.",
      en: "OpenStreetMap maps the Nhon Trach parks as one area; the point is the centre of that cluster.",
      ja: "OpenStreetMapではニョンチャックの工業団地が一つの区域。点はその中心。"
    }
  },
  {
    key: "cao-lanh-my-long", provinceSlug: "dong-thap", zone: "huyen-cao-lanh-xa-my-long",
    name: "Xã Mỹ Long, huyện Cao Lãnh", address: "Xã Mỹ Long, huyện Cao Lãnh, Đồng Tháp",
    precision: "district", lat: 10.44255, lng: 105.69499, source: "https://www.wikidata.org/wiki/Q10744220",
    note: {
      vi: "Chưa tìm được tọa độ xã Mỹ Long (cũ); điểm đang là trung tâm huyện Cao Lãnh.",
      en: "No coordinates found for the former My Long commune yet; the point is Cao Lanh district's centre.",
      ja: "旧ミーロン社の座標が未確認のため、点はカオラン郡の中心。"
    }
  },
  {
    key: "huu-thanh", provinceSlug: "long-an", zone: "huu-thanh",
    name: "KCN Hựu Thạnh", address: "KCN Hựu Thạnh, xã Hựu Thạnh, huyện Đức Hòa, Long An",
    precision: "zone", lat: 10.7681, lng: 106.45783, source: "https://www.openstreetmap.org/way/1183609957"
  },
  {
    key: "long-hau", provinceSlug: "long-an", zone: "long-hau",
    name: "KCN Long Hậu · Đường số 1", address: "Lô H.09, Đường số 1, KCN Long Hậu, xã Long Hậu, huyện Cần Giuộc, Long An",
    precision: "site", lat: 10.6328, lng: 106.72589, source: "https://www.openstreetmap.org/way/147456343"
  },
  {
    key: "thuan-dao", provinceSlug: "long-an", zone: "thuan-dao",
    name: "KCN Thuận Đạo (Cần Đước)", address: "KCN Thuận Đạo, xã Long Định, huyện Cần Đước, Long An",
    precision: "commune", lat: 10.60417, lng: 106.50056, source: "https://www.wikidata.org/wiki/Q10786979",
    note: {
      vi: "Báo cáo ghi KCN Thuận Đạo thuộc huyện Cần Đước; điểm là xã Long Định, phần KCN thuộc Cần Đước.",
      en: "The report places Thuan Dao IP in Can Duoc district; the point is Long Dinh commune, its Can Duoc part.",
      ja: "報告書はトゥアンダオ工業団地をカンドゥオック郡と記載。点はその部分のロンディン社。"
    }
  },
  {
    key: "xuyen-a", provinceSlug: "long-an", zone: "xuyen-a",
    name: "KCN Xuyên Á", address: "Đường số 1 và số 3, KCN Xuyên Á, xã Mỹ Hạnh Bắc, huyện Đức Hòa, Long An",
    precision: "zone", lat: 10.88786, lng: 106.52315, source: "https://www.openstreetmap.org/way/366287226"
  },
  {
    key: "linh-trung-3", provinceSlug: "tay-ninh", zone: "kcx-linh-trung-3",
    name: "KCX Linh Trung 3", address: "KCX Linh Trung 3, huyện Trảng Bàng, Tây Ninh",
    precision: "zone", lat: 11.00753, lng: 106.39434, source: "https://www.openstreetmap.org/way/1157345896"
  },
  {
    key: "my-tho-trung-an", provinceSlug: "tien-giang", zone: "tp-my-tho-xa-trung-an",
    name: "Bidiphar · xã Trung An", address: "Ấp 1, xã Trung An, TP. Mỹ Tho, Tiền Giang",
    precision: "commune", lat: 10.36594, lng: 106.32594, source: "https://www.wikidata.org/wiki/Q10828273"
  },
  {
    key: "hoa-phu", provinceSlug: "vinh-long", zone: "hoa-phu",
    name: "KCN Hòa Phú", address: "Lô A1, KCN Hòa Phú, xã Hòa Phú, huyện Long Hồ, Vĩnh Long",
    precision: "zone", lat: 10.1723, lng: 105.93735, source: "https://www.openstreetmap.org/way/1058062589"
  }
];

const SITE_BY_KEY = new Map(SURVEY_SITES.map((site) => [site.key, site]));

export function siteByKey(key) {
  return SITE_BY_KEY.get(key) ?? null;
}

/** The site a document belongs to: a matching site of its zone first, else the zone's catch-all. */
export function siteForDocument(doc) {
  const candidates = SURVEY_SITES.filter((site) => site.provinceSlug === doc.provinceSlug && site.zone === doc.zoneSlug);
  return candidates.find((site) => site.match?.test(doc.relPath ?? "")) ?? candidates.find((site) => !site.match) ?? null;
}

export function isAtSite(doc, site) {
  return siteForDocument(doc)?.key === site.key;
}
