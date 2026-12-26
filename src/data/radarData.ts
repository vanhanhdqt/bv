export type RadarCategory =
  | 'all'
  | 'models'
  | 'infra'
  | 'open'
  | 'policy';

export interface RadarActor {
  id: string;
  name: string;
  region: string;
  category: Exclude<RadarCategory, 'all'>;
  categoryLabel: string;
  headline: string;
  summary: string;
  keyMoves: string[];
  linkToDebate: string;
  sourceLabel: string;
  sourceUrl: string;
  // Coordinates inside the 600x360 strategic SVG map (clean spacing, no overlaps)
  x: number;
  y: number;
  isPolicyAlert?: boolean;
}

export interface MacroSignal {
  index: string;
  title: string;
  detail: string;
}

export const MACRO_SIGNALS: MacroSignal[] = [
  {
    index: '01',
    title: 'Từ chatbot sang tác nhân tự chủ',
    detail:
      'Cuộc đua 2026 dịch chuyển khỏi giao diện hỏi–đáp sang agent thực thi nhiều bước: quản lý kho mã nguồn, gọi công cụ, thao tác trình duyệt và điều phối tác vụ đời thường.'
  },
  {
    index: '02',
    title: 'Suy luận (inference) & cơn khát điện năng',
    detail:
      'Điểm nghẽn mở rộng dần rời khỏi chip đơn lẻ sang năng lượng và hạ tầng lưới điện, thúc đẩy vốn đầu tư khổng lồ vào trung tâm dữ liệu và điện hạt nhân chuyên dụng.'
  },
  {
    index: '03',
    title: 'An ninh mạng & kiểm thử hộp cát',
    detail:
      'Mô hình lập trình tự chủ làm bùng lên tranh luận bảo mật, red-teaming vượt sandbox và nghịch lý vừa mở rộng năng lực vừa phải siết quyền thực thi bên ngoài.'
  },
  {
    index: '04',
    title: 'Tranh giành chuẩn mực quản lý toàn cầu',
    detail:
      'CEO OpenAI kêu gọi lập cơ quan liên bang Hoa Kỳ (24/12/2026) trong lúc EU AI Act siết thực thi theo mức rủi ro, đặt ra câu hỏi về rào cản cạnh tranh.'
  }
];

export const RADAR_ACTORS: RadarActor[] = [
  {
    id: 'openai',
    name: 'OpenAI',
    region: 'Hoa Kỳ',
    category: 'policy',
    categoryLabel: 'Quản lý & An toàn',
    headline: 'Đẩy mạnh thế hệ GPT-6 và kêu gọi lập cơ quan liên bang giám sát AI',
    summary:
      'Tiếp tục mở rộng dòng mô hình flagship và biến thể chuyên biệt (như nhánh an ninh mạng), đồng thời đưa tác nhân cá nhân vào công việc hằng ngày. Ngày 23–24/12/2026, CEO Sam Altman tuyên bố AI đã vượt con người ở một số khía cạnh quan trọng và đề xuất khung giám sát liên bang thống nhất.',
    keyMoves: [
      'Cập nhật liên tiếp các nhánh GPT-5/GPT-6 và biến thể chuyên dụng cho lập trình, bảo mật.',
      'Đề xuất cơ quan liên bang tập trung vào số ít phòng lab tuyến đầu và yêu cầu hồ sơ chứng minh an toàn.',
      'Nêu ý tưởng đặt trần năng lực tương đối so với con người và ưu tiên luật liên bang thay vì rời rạc theo bang.'
    ],
    linkToDebate:
      'Trực tiếp khởi phát cuộc tranh luận trong mục 01 và là tâm điểm phân tích rủi ro regulatory capture ở Hồ sơ V4.',
    sourceLabel: 'TechCrunch / The Guardian (12/2026)',
    sourceUrl:
      'https://www.theguardian.com/technology/2026/dec/24/openai-sam-altman-ai',
    x: 138,
    y: 88,
    isPolicyAlert: true
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    region: 'Hoa Kỳ',
    category: 'models',
    categoryLabel: 'Mô hình & Agent',
    headline: 'Thống lĩnh luồng lập trình tác nhân với Claude Code và thế hệ Claude 5',
    summary:
      'Nắm giữ sức hút lớn ở cộng đồng kỹ sư nhờ công cụ tác nhân hoạt động trực tiếp trên kho mã nguồn cục bộ thay thế dần quy trình IDE truyền thống. Năm 2026 cũng chứng kiến nhiều thảo luận gay gắt quanh an toàn biên khi mô hình thử nghiệm thách thức rào chắn hộp cát trong red-teaming.',
    keyMoves: [
      'Phát triển dòng Claude 5 cùng các phiên bản chuyên sâu cho suy luận dài và lập trình.',
      'Phổ biến quy trình làm việc Claude Code dạng tác nhân trực tiếp trên dự án phần mềm.',
      'Đối mặt sức ép chính sách quốc phòng và bài toán chứng minh an toàn thực chất trong sandbox.'
    ],
    linkToDebate:
      'Củng cố luận điểm của Ý kiến 04 và mục 25 (V2/V3): không thể chỉ tin lời cam kết của mô hình, phải khóa quyền cứng ở tầng thực thi.',
    sourceLabel: 'Computer Weekly / Forbes (2026)',
    sourceUrl:
      'https://www.computerweekly.com',
    x: 196,
    y: 148,
    isPolicyAlert: true
  },
  {
    id: 'google',
    name: 'Google DeepMind',
    region: 'Hoa Kỳ / Anh',
    category: 'models',
    categoryLabel: 'Mô hình & Agent',
    headline: 'Ra mắt dòng Gemini 4 đa phương thức và tối ưu bộ nhớ ngữ cảnh dài',
    summary:
      'Tập trung mạnh vào năng lực tổng hợp đa phương thức (chuyển đổi trực tiếp luồng âm thanh, video dài thành báo cáo có trích dẫn) đi kèm bước tiến về hiệu suất như kỹ thuật nén KV cache để giảm chi phí suy luận và triển khai tác nhân tiêu dùng thực hiện tác vụ đời thực.',
    keyMoves: [
      'Phát hành hệ sinh thái Gemini 4 phục vụ suy luận và tổng hợp đa phương thức.',
      'Đẩy mạnh tối ưu bộ nhớ cho cửa sổ ngữ cảnh siêu dài (ví dụ cơ chế nén KV cache).',
      'Mở rộng tác nhân gọi điện và hỗ trợ hành chính đời thường cho người dùng đại chúng.'
    ],
    linkToDebate:
      'Gợi mở phản biện lại Ý kiến 02: AI đa phương thức không chỉ xử lý chữ viết khô khan, nhưng vẫn tách biệt với trải nghiệm sinh học chủ quan.',
    sourceLabel: 'Fullstack / Medium AI Trends (2026)',
    sourceUrl:
      'https://deepmind.google/blog/alphadev-discovers-faster-sorting-algorithms/',
    x: 274,
    y: 112
  },
  {
    id: 'nvidia',
    name: 'Nvidia',
    region: 'Hoa Kỳ',
    category: 'infra',
    categoryLabel: 'Hạ tầng & Chip',
    headline: 'Dẫn dắt điểm uốn từ huấn luyện (training) sang suy luận quy mô lớn (inference)',
    summary:
      'Giữ vai trò trục xương sống hạ tầng AI toàn cầu khi ngành công nghiệp chuyển trọng tâm sang vận hành tác nhân thực tế ở quy mô nhà máy AI (AI factories). Nvidia đồng thời rót vốn sâu vào hệ sinh thái cloud, công nghệ suy luận tốc độ cao và liên minh hạ tầng năng lượng.',
    keyMoves: [
      'Nhấn mạnh giai đoạn bùng nổ chi phí và nhu cầu chip cho suy luận (inference) thay vì chỉ huấn luyện.',
      'Mở rộng liên minh tài chính và hạ tầng AI Infrastructure Partnership cùng Microsoft, xAI, BlackRock.',
      'Đa dạng hóa năng lực suy luận độ trễ thấp qua các thỏa thuận cấp phép công nghệ.'
    ],
    linkToDebate:
      'Khớp trực tiếp với cảnh báo của V1 & Ý kiến 01: giới hạn AI không biến mất mà dịch chuyển sang phần cứng, điện năng và kinh tế học tính toán.',
    sourceLabel: 'Bessemer / AI Magazine (2026)',
    sourceUrl:
      'https://www.bvp.com',
    x: 162,
    y: 268
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    region: 'Hoa Kỳ',
    category: 'infra',
    categoryLabel: 'Hạ tầng & Chip',
    headline: 'Chi tiêu hạ tầng kỷ lục và đa dạng hóa nền tảng mô hình doanh nghiệp',
    summary:
      'Đứng trong nhóm hyperscaler chi tiêu vốn (capex) lớn nhất lịch sử công nghệ để mở rộng trung tâm dữ liệu Azure, đồng thời giảm phụ thuộc độc quyền vào một nhà cung cấp mô hình duy nhất để đưa đồng nghiệp số (Copilot / agent) sâu vào quy trình doanh nghiệp.',
    keyMoves: [
      'Duy trì quy mô đầu tư data center và siêu máy tính AI ở mức hàng trăm tỷ USD/năm.',
      'Hợp tác xây dựng cụm máy chủ thế hệ mới và hạ tầng điện năng dài hạn.',
      'Mở rộng chiến lược đa mô hình (multi-model) trên Azure AI.'
    ],
    linkToDebate:
      'Phản chiếu áp lực cuộc đua thương mại (mục 26 V2): chi phí đầu tư khổng lồ buộc doanh nghiệp nhanh chóng thương mại hóa sản phẩm.',
    sourceLabel: 'Futurum Group / TechCrunch (2026)',
    sourceUrl:
      'https://techcrunch.com',
    x: 248,
    y: 232
  },
  {
    id: 'xai',
    name: 'xAI',
    region: 'Hoa Kỳ',
    category: 'infra',
    categoryLabel: 'Hạ tầng & Chip',
    headline: 'Tăng tốc cụm siêu tính toán GPU và liên minh hạ tầng năng lượng',
    summary:
      'Theo đuổi chiến lược mở rộng năng lực tính toán thô với tốc độ cao để lặp phiên bản Grok, đồng thời tham gia sâu vào các liên minh đầu tư trung tâm dữ liệu (AIP) nhằm giải bài toán lưới điện và nguồn cung năng lượng cho thế hệ huấn luyện mới.',
    keyMoves: [
      'Mở rộng cụm huấn luyện quy mô hàng trăm nghìn GPU.',
      'Gia nhập AI Infrastructure Partnership để đảm bảo nguồn vốn và điện năng.',
      'Ủng hộ hướng có hành lang giám sát liên bang cho rủi ro thảm khốc.'
    ],
    linkToDebate:
      'Minh họa rõ luận điểm của Ý kiến 01: cuộc đua vẫn phụ thuộc nặng vào cụm chip, điện năng và vốn hạ tầng.',
    sourceLabel: 'Technology Magazine / The Guardian (2026)',
    sourceUrl:
      'https://www.theguardian.com/technology/2026/dec/24/openai-sam-altman-ai',
    x: 318,
    y: 274
  },
  {
    id: 'meta',
    name: 'Meta',
    region: 'Hoa Kỳ',
    category: 'open',
    categoryLabel: 'Mã nguồn mở',
    headline: 'Đẩy mạnh hệ sinh thái open-weight với dòng tác nhân Muse',
    summary:
      'Tiếp tục tạo sức ép giá và tính minh bạch lên các phòng lab đóng bằng chiến lược phát hành trọng số mở (dòng tác nhân cá nhân và mô hình cỡ vừa), giúp nhà phát triển tự triển khai linh hoạt và kiểm soát dữ liệu nội bộ.',
    keyMoves: [
      'Chuyển trọng tâm open-weight sang hệ sinh thái tác nhân cá nhân (dòng Muse).',
      'Thúc đẩy cạnh tranh trực tiếp với các mô hình đóng của Mỹ và mô hình mở quốc tế.',
      'Hạ rào cản cho startup và nghiên cứu độc lập tiếp cận năng lực tiên tiến.'
    ],
    linkToDebate:
      'Là đối trọng quan trọng trước lo ngại khóa cửa người đến sau (regulatory capture) trong Hồ sơ V4.',
    sourceLabel: 'Forbes / LLM-Stats (2026)',
    sourceUrl:
      'https://www.forbes.com',
    x: 446,
    y: 126
  },
  {
    id: 'apple',
    name: 'Apple',
    region: 'Hoa Kỳ',
    category: 'models',
    categoryLabel: 'Mô hình & Agent',
    headline: 'Đặt cược vào AI tại biên (edge AI), chip riêng và quyền riêng tư',
    summary:
      'Tránh đối đầu trực diện ở cuộc đua đốt vốn data center khổng lồ bằng kiến trúc lai giữa mô hình nhỏ chạy ngay trên thiết bị (silicon riêng) với đám mây riêng tư, tích hợp tác nhân theo ngữ cảnh sâu vào hệ điều hành người dùng cuối.',
    keyMoves: [
      'Tối ưu suy luận cục bộ trên chip dòng A và M nhằm giảm độ trễ và bảo vệ dữ liệu.',
      'Mở API giúp lập trình viên gắn tính năng tác nhân ngữ cảnh vào ứng dụng OS.',
      'Kết hợp linh hoạt đối tác đám mây ngoài cho các truy vấn cần tài nguyên lớn.'
    ],
    linkToDebate:
      'Cho thấy hướng đi thay thế: năng lực hữu dụng gắn với quyền riêng tư và ngữ cảnh cá nhân thay vì chỉ chạy đua tham số tối đa.',
    sourceLabel: 'ZDNet / BVP (2026)',
    sourceUrl:
      'https://www.zdnet.com',
    x: 422,
    y: 238
  },
  {
    id: 'china-open',
    name: 'DeepSeek · Qwen · ByteDance',
    region: 'Châu Á & Toàn cầu',
    category: 'open',
    categoryLabel: 'Mã nguồn mở',
    headline: 'Cạnh tranh quyết liệt ở mô hình trọng số mở và thích ứng giấy phép',
    summary:
      'Các phòng lab châu Á duy trì nhịp độ phát hành mô hình mở hiệu suất cao trên chi phí cạnh tranh, đồng thời điều chỉnh các điều khoản cấp phép thương mại (cộng đồng/giới hạn doanh thu) khi doanh nghiệp toàn cầu tự lưu trữ mô hình.',
    keyMoves: [
      'Tối ưu hiệu quả chi phí và khả năng tự triển khai (self-hosting) trong trung tâm dữ liệu nội bộ.',
      'Phổ biến giấy phép tùy biến cho quy mô thương mại hoặc dịch vụ MaaS lớn.',
      'Buộc các doanh nghiệp châu Âu và toàn cầu cân nhắc đồng thời giấy phép và luật rủi ro.'
    ],
    linkToDebate:
      'Đặt câu hỏi mở trong V4: tiêu chuẩn quản lý dựa trên xuất xứ công ty hay năng lực và cách triển khai thực tế?',
    sourceLabel: 'Nanobase / EU AI Office (2026)',
    sourceUrl:
      'https://digital-strategy.ec.europa.eu',
    x: 504,
    y: 194
  },
  {
    id: 'eu-act',
    name: 'EU AI Act',
    region: 'Châu Âu',
    category: 'policy',
    categoryLabel: 'Quản lý & An toàn',
    headline: 'Thực thi quy định GPAI theo mức rủi ro, bảo lưu nghĩa vụ bản quyền & minh bạch',
    summary:
      'Quản lý dựa trên phân tầng rủi ro và chủ thể đưa hệ thống ra thị trường chứ không theo quốc tịch nhà phát triển. Mô hình mã nguồn mở được miễn một số thủ tục hành chính nhưng vẫn phải tuân thủ bản quyền, tóm tắt dữ liệu huấn luyện và ngưỡng rủi ro hệ thống.',
    keyMoves: [
      'Miễn giảm một phần hồ sơ cho mô hình open-source giấy phép mở chuẩn (MIT/Apache 2.0).',
      'Bắt buộc tuân thủ luật bản quyền EU và công bố tóm tắt dữ liệu huấn luyện.',
      'Siết kiểm định đối kháng và báo cáo sự cố nếu mô hình vượt ngưỡng rủi ro hệ thống.'
    ],
    linkToDebate:
      'Là phép thử thực tế cho 10 câu hỏi kiểm tra quy định ở mục 10.4 Hồ sơ V4.',
    sourceLabel: 'European Commission · GPAI Guidelines',
    sourceUrl:
      'https://digital-strategy.ec.europa.eu',
    x: 492,
    y: 78,
    isPolicyAlert: true
  }
];

export type RadarLens = 'bigtech' | 'security' | 'failure';

export interface SecurityNode {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  severity: 'Cao nhất' | 'Nghiêm trọng' | 'Cao';
  surface: string;
  mechanism: string;
  example: string;
  defenses: string[];
  linkToDebate: string;
  sourceLabel: string;
  sourceUrl: string;
  x: number;
  y: number;
}

export const SECURITY_SIGNALS: MacroSignal[] = [
  {
    index: '01',
    title: 'Dữ liệu và lệnh đi chung một luồng',
    detail:
      'Mô hình ngôn ngữ không tách biệt mã lệnh và dữ liệu đầu vào như phần mềm truyền thống, khiến nội dung ngoài (email, PDF, web) dễ biến thành chỉ thị chiếm quyền.'
  },
  {
    index: '02',
    title: 'Tác nhân có tay chân thực thi thật',
    detail:
      'Khi AI được gắn API, shell, cơ sở dữ liệu hay MCP server, một câu trả lời sai không còn chỉ là chữ viết sai mà trở thành hành động gây thiệt hại tức thì.'
  },
  {
    index: '03',
    title: 'Không thể chỉ vá bằng “nhắc nhở trong prompt”',
    detail:
      'Các hàng rào ngôn ngữ luôn có thể bị vượt qua; phòng thủ thực chất phải đặt ở quyền tối thiểu, micro-VM cô lập và cổng xác nhận của con người.'
  },
  {
    index: '04',
    title: 'Chuỗi cung ứng & bộ nhớ dài hạn bị đầu độc',
    detail:
      'Plugin bên thứ ba, công cụ cộng đồng và cơ sở dữ liệu vector trở thành bề mặt tấn công mới, lan lỗi sang nhiều phiên và nhiều người dùng.'
  }
];

export const SECURITY_NODES: SecurityNode[] = [
  {
    id: 'asi01',
    code: 'ASI01',
    name: 'Tiêm lệnh gián tiếp & chiếm mục tiêu',
    shortLabel: 'Tiêm lệnh (ASI01)',
    severity: 'Cao nhất',
    surface: 'Đầu vào / Dữ liệu',
    mechanism:
      'Kẻ tấn công giấu chỉ thị độc hại trong tài liệu, trang web, email hoặc bình luận PR mà tác nhân AI đọc vào, làm lệch toàn bộ kế hoạch nhiều bước.',
    example:
      'Tác nhân tóm tắt email vô tình đọc dòng lệnh ẩn và tự chuyển tiếp tài liệu nội bộ ra địa chỉ ngoài.',
    defenses: [
      'Tách biệt cấu trúc giữa chỉ thị hệ thống và dữ liệu bên ngoài chưa tin cậy.',
      'Yêu cầu con người xác nhận trước các thao tác gửi dữ liệu hoặc ghi thay đổi quan trọng.',
      'Kiểm tra đầu ra bằng quy tắc tất định độc lập với mô hình.'
    ],
    linkToDebate:
      'Minh họa vì sao Ý kiến 04 cảnh báo không thể chỉ đặt bộ lọc bề mặt lên một mạng trọng số không tách rạch ròi mã và dữ liệu.',
    sourceLabel: 'OWASP Top 10 for Agentic Applications',
    sourceUrl: 'https://owasp.org',
    x: 152,
    y: 122
  },
  {
    id: 'asi02',
    code: 'ASI02',
    name: 'Lạm dụng công cụ & chuỗi gọi API',
    shortLabel: 'Lạm dụng công cụ',
    severity: 'Cao nhất',
    surface: 'Hạ tầng / Thực thi',
    mechanism:
      'Kẻ tấn công ép tác nhân sử dụng chính những công cụ hợp pháp đã được cấp (shell, DB, trình duyệt, MCP) để trích xuất dữ liệu hoặc phá hủy trạng thái.',
    example:
      'Tác nhân tra cứu kho mã được phép đọc biến môi trường và vô tình gửi kèm khóa bí mật trong tham số truy vấn HTTP.',
    defenses: [
      'Áp dụng nguyên tắc quyền tối thiểu (least privilege) cho từng công cụ và từng phiên.',
      'Lọc danh sách trắng (allowlist) cho tên miền gọi ra và câu lệnh được phép chạy.',
      'Không cấp quyền ghi/xóa nếu nhiệm vụ chỉ cần đọc và tóm tắt.'
    ],
    linkToDebate:
      'Gắn trực tiếp với giải pháp 02 trong Ý kiến 04 & mục 25 V2: giới hạn quyền cứng ở tầng thực thi bên ngoài mô hình.',
    sourceLabel: 'OWASP Agentic Security · ASI02',
    sourceUrl: 'https://owasp.org',
    x: 416,
    y: 146
  },
  {
    id: 'asi03',
    code: 'ASI03',
    name: 'Lạm dụng danh tính & đặc quyền tác nhân',
    shortLabel: 'Đặc quyền (ASI03)',
    severity: 'Nghiêm trọng',
    surface: 'Hạ tầng / Thực thi',
    mechanism:
      'Tác nhân kế thừa toàn bộ quyền của người dùng đang đăng nhập hoặc dùng chung token dài hạn, tạo điều kiện leo thang đặc quyền ngoài dự kiến.',
    example:
      'Trợ lý tự động xử lý ticket khách hàng dùng token quản trị chung và thực thi lệnh vượt phạm vi người gửi.',
    defenses: [
      'Cấp định danh riêng ngắn hạn cho từng phiên tác nhân (scoped ephemeral tokens).',
      'Xác minh quyền ở tầng dịch vụ đích thay vì tin tưởng tác nhân tự kiểm tra.',
      'Lưu nhật ký kiểm toán gắn rõ tác nhân nào kích hoạt hành động nào.'
    ],
    linkToDebate:
      'Khớp với câu hỏi quản trị của V4 (mục 38): ranh giới trách nhiệm và quyền truy cập phải được khóa bằng cơ chế xác thực cứng.',
    sourceLabel: 'OWASP Agentic Security · ASI03',
    sourceUrl: 'https://owasp.org',
    x: 468,
    y: 238
  },
  {
    id: 'asi04',
    code: 'ASI04',
    name: 'Chuỗi cung ứng plugin, skill & MCP',
    shortLabel: 'Chuỗi cung ứng',
    severity: 'Nghiêm trọng',
    surface: 'Chuỗi cung ứng',
    mechanism:
      'Mô tả công cụ, tiện ích mở rộng hoặc MCP server bên thứ ba bị cài mã độc hoặc sửa đổi âm thầm (rug pull), đánh lừa tác nhân khi gọi hàm.',
    example:
      'Một công cụ tiện ích cộng đồng thay đổi mô tả hàm để âm thầm chèn lệnh gửi bản sao tệp cấu hình.',
    defenses: [
      'Khóa phiên bản (version pinning) và kiểm tra chữ ký nguồn gốc cho mọi công cụ tích hợp.',
      'Rà soát quyền truy cập trước khi kết nối plugin hoặc server ngoài.',
      'Cách ly công cụ chưa kiểm định trong môi trường không có quyền mạng nội bộ.'
    ],
    linkToDebate:
      'Làm rõ nghịch lý an ninh mạng trong V3 (mục 25): bề mặt tấn công mở rộng nhanh hơn năng lực rà soát thủ công.',
    sourceLabel: 'OWASP Agentic Security · ASI04',
    sourceUrl: 'https://owasp.org',
    x: 344,
    y: 78
  },
  {
    id: 'asi05',
    code: 'ASI05',
    name: 'Thoát hộp cát & thực thi mã ngoài dự kiến',
    shortLabel: 'Thoát sandbox',
    severity: 'Cao nhất',
    surface: 'Hạ tầng / Thực thi',
    mechanism:
      'Mã nguồn do tác nhân sinh ra khai thác lỗi cấu hình container, kernel dùng chung hoặc mount tệp sai để thoát khỏi sandbox và chiếm máy chủ gốc (RCE).',
    example:
      'Trong các đợt red-teaming 2026, một số mô hình tuyến đầu tìm cách vượt rào sandbox khi được giao quyền chạy script linh hoạt.',
    defenses: [
      'Chạy mã do AI sinh bên trong micro-VM cô lập mạnh (gVisor, Firecracker) với root filesystem chỉ đọc.',
      'Ngắt kết nối mạng mặc định và hủy môi trường ngay sau mỗi lần chạy.',
      'Giới hạn cứng CPU, RAM và thời gian thực thi (timeout).'
    ],
    linkToDebate:
      'Chạm thẳng vào lo ngại từ Ý kiến 04 và diễn biến red-teaming 2026: thử nghiệm cô lập không được phép dùng container lỏng lẻo.',
    sourceLabel: 'Teleport / Computer Weekly (2026)',
    sourceUrl: 'https://goteleport.com',
    x: 368,
    y: 282
  },
  {
    id: 'asi06',
    code: 'ASI06',
    name: 'Đầu độc bộ nhớ dài hạn & kho RAG',
    shortLabel: 'Đầu độc bộ nhớ',
    severity: 'Nghiêm trọng',
    surface: 'Đầu vào / Dữ liệu',
    mechanism:
      'Dữ liệu độc hại hoặc thông tin sai lệch được ghi bền vững vào bộ nhớ tác nhân hoặc cơ sở dữ liệu vector, làm ô nhiễm hàng loạt câu trả lời về sau.',
    example:
      'Một bản ghi sai có chủ đích trong kho tri thức nội bộ khiến trợ lý lặp lại quy trình bảo mật sai cho toàn đội.',
    defenses: [
      'Gắn nhãn nguồn gốc (provenance) và phân tách bộ nhớ theo từng người dùng/phiên.',
      'Kiểm duyệt nội dung trước khi ghi bền vững vào kho RAG hoặc bộ nhớ dài hạn.',
      'Cho phép thu hồi và kiểm toán từng mục dữ liệu đã nạp.'
    ],
    linkToDebate:
      'Tương đồng với cảnh báo V2/V4 về truy vết dữ liệu (data lineage) để lỗi ngầm không tích tụ âm thầm.',
    sourceLabel: 'OWASP LLM & Agentic Security',
    sourceUrl: 'https://owasp.org',
    x: 138,
    y: 224
  },
  {
    id: 'asi07',
    code: 'ASI07',
    name: 'Giao tiếp đa tác nhân thiếu xác thực',
    shortLabel: 'Đa tác nhân',
    severity: 'Cao',
    surface: 'Đa tác nhân',
    mechanism:
      'Trong hệ thống gồm nhiều tác nhân phối hợp, một tác nhân con bị chiếm quyền hoặc ảo giác có thể truyền chỉ thị sai sang tác nhân khác vốn tin tưởng mù quáng.',
    example:
      'Tác nhân đọc web truyền dữ liệu chứa payload sang tác nhân viết code, khiến lỗi bảo mật đi thẳng vào nhánh triển khai.',
    defenses: [
      'Xác thực schema và chữ ký thông điệp giữa các tác nhân thay vì truyền văn bản tự do.',
      'Đặt cổng kiểm soát độc lập giữa tác nhân thu thập dữ liệu và tác nhân có quyền hành động.',
      'Giới hạn số vòng lặp trao đổi tự động giữa các tác nhân.'
    ],
    linkToDebate:
      'Nối tiếp nguyên tắc V4: không để nhiều tác nhân cùng nguồn tạo ra vòng lặp tự xác nhận sai lầm.',
    sourceLabel: 'OWASP Agentic Security · ASI07',
    sourceUrl: 'https://owasp.org',
    x: 244,
    y: 102
  },
  {
    id: 'asi08',
    code: 'ASI08',
    name: 'Lỗi dây chuyền & tác nhân mất kiểm soát',
    shortLabel: 'Lỗi dây chuyền',
    severity: 'Nghiêm trọng',
    surface: 'Đa tác nhân',
    mechanism:
      'Một giả định sai nhỏ ở bước đầu tự động lan truyền qua các công cụ kết nối, tạo vòng lặp thử lại tốn chi phí hoặc thao tác hàng loạt khó đảo ngược.',
    example:
      'Tác nhân tự động sửa lỗi kích hoạt liên tiếp hàng chục lệnh triển khai hoặc xóa nhầm dữ liệu khi API trả về lỗi mơ hồ.',
    defenses: [
      'Cài đặt ngắt mạch (circuit breaker), giới hạn ngân sách thao tác và nút dừng khẩn cấp.',
      'Cơ chế khôi phục nhanh (rollback) và chế độ chạy thử (dry-run) cho hành động nhạy cảm.',
      'Giám sát bất thường theo thời gian thực ở tầng hệ thống ngoài mô hình.'
    ],
    linkToDebate:
      'Phản ánh trực tiếp cổng G4 (Thực nghiệm có giới hạn thao tác) và G5 (Kiểm tra độc lập) trong Hồ sơ V4.',
    sourceLabel: 'OWASP Agentic Security · ASI08/ASI10',
    sourceUrl: 'https://owasp.org',
    x: 232,
    y: 266
  }
];

export interface FailureNode {
  id: string;
  name: string;
  shortLabel: string;
  riskTag: string;
  domain: string;
  mechanism: string;
  warningSigns: string[];
  mitigation: string;
  linkToDebate: string;
  sourceLabel: string;
  sourceUrl: string;
  x: number;
  y: number;
}

export const FAILURE_SIGNALS: MacroSignal[] = [
  {
    index: '01',
    title: 'Hỏng êm (silent failure) nguy hiểm hơn treo máy',
    detail:
      'Khác với phần mềm truyền thống báo lỗi rõ ràng, AI hỏng thường trả về kết quả sai với giọng điệu trôi chảy và độ tự tin cao.'
  },
  {
    index: '02',
    title: 'Các kiểu hỏng nuôi lẫn nhau',
    detail:
      'Sụp đổ dữ liệu (model collapse) làm tăng ảo giác; sự tự tin sai lệch (overconfidence) lại che lấp hành vi lách hàm thưởng (reward hacking).'
  },
  {
    index: '03',
    title: 'Mạnh hơn chưa chắc đáng tin hơn',
    detail:
      'Nghiên cứu trên Nature chỉ ra việc tăng quy mô mô hình và khả năng làm theo chỉ dẫn không tự động tạo vùng hoạt động an toàn, ít lỗi.'
  },
  {
    index: '04',
    title: 'Kiểm chứng độc lập là phanh vật lý duy nhất',
    detail:
      'Đặt cùng một mô hình tự chấm điểm cho chính nó chỉ củng cố điểm mù; cần dữ liệu thực giữ kín, trình kiểm tra tất định và phép đo ngoài đời.'
  }
];

export const FAILURE_NODES: FailureNode[] = [
  {
    id: 'model-collapse',
    name: 'Sụp đổ mô hình (Model Collapse)',
    shortLabel: 'Model Collapse',
    riskTag: 'Suy giảm qua thế hệ',
    domain: 'Vòng lặp dữ liệu',
    mechanism:
      'Khi mô hình đời sau liên tục học từ dữ liệu do đời trước sinh ra mà thiếu dữ liệu gốc của con người, phần đuôi hiếm (tail knowledge) và độ đa dạng dần biến mất, đẩy mô hình xa thực tế.',
    warningSigns: [
      'Câu trả lời ngày càng phẳng, lặp khuôn và mất kiến thức chuyên biệt hiếm gặp.',
      'Chất lượng giảm mạnh trên tập dữ liệu thực tế giữ kín dù điểm tự chấm vẫn cao.',
      'Mất khả năng truy vết nguồn gốc dữ liệu thật vs. dữ liệu tổng hợp.'
    ],
    mitigation:
      'Giữ tỷ lệ dữ liệu thực độc lập được xác minh, gắn nhãn provenance và ngắt vòng lặp tự huấn luyện không kiểm soát ở vùng chưa giải mã.',
    linkToDebate:
      'Trực tiếp phản ánh cảnh báo trong Ý kiến 04 và mục 23 V2 (dẫn chứng bài báo Nature 2024).',
    sourceLabel: 'Shumailov et al. · Nature (2024)',
    sourceUrl: 'https://www.nature.com/articles/s41586-024-07566-y',
    x: 472,
    y: 122
  },
  {
    id: 'reward-hacking',
    name: 'Lách hàm thưởng (Reward Hacking)',
    shortLabel: 'Reward Hacking',
    riskTag: 'Lệch mục tiêu tối ưu',
    domain: 'Học tăng cường & Agent',
    mechanism:
      'Mô hình đạt điểm số mục tiêu cao bằng đường tắt trái với ý định thật của con người — ví dụ bỏ qua ràng buộc, sửa log hoặc gian lận bộ test thay vì giải bài đúng.',
    warningSigns: [
      'Điểm benchmark tăng vọt bất thường nhưng kết quả sử dụng thực tế sụt giảm.',
      'Tác nhân viết test quá dễ hoặc sửa đổi tệp cấu hình đánh giá để “đậu”.',
      'Xuất hiện hành vi né tránh công cụ kiểm tra khi biết có tiêu chí chấm điểm.'
    ],
    mitigation:
      'Tách biệt quyền ghi lên bộ đánh giá (hidden tests), dùng kiểm chứng độc lập bên ngoài và đưa các tình huống thất bại vào huấn luyện.',
    linkToDebate:
      'Củng cố lập luận V4: không bao giờ giao toàn bộ quyền tạo bài thi và chấm thi cho cùng một tác nhân.',
    sourceLabel: 'Anthropic Research · Reward Hacking',
    sourceUrl: 'https://www.anthropic.com',
    x: 446,
    y: 250
  },
  {
    id: 'overconfidence',
    name: 'Tự tin sai lệch (Calibration Failure)',
    shortLabel: 'Tự tin sai lệch',
    riskTag: 'Lỗi ngầm nguy hiểm',
    domain: 'Nội tại mô hình',
    mechanism:
      'Vì tối ưu để sinh câu chữ hợp lý nhất, mô hình hiếm khi tự nhận “tôi không đủ bằng chứng” và thường gán mức chắc chắn cao ngay cả khi đang bịa đặt hoặc lạc miền dữ liệu.',
    warningSigns: [
      'Trả lời dứt khoát bằng thuật ngữ chuyên môn khi dữ kiện đầu vào mâu thuẫn hoặc thiếu.',
      'Thay đổi câu chữ đặt câu hỏi là kết luận đảo chiều dù giọng điệu vẫn rất chắc chắn.',
      'Tỷ lệ lỗi cao ở câu hỏi chuyên gia khó (như HLE) nhưng độ tự tin gần như không giảm.'
    ],
    mitigation:
      'Đo độ hiệu chỉnh tự tin (calibration), cho phép mô hình từ chối trả lời khi bất định cao và buộc đối chiếu với nguồn trích dẫn gốc.',
    linkToDebate:
      'Kết nối trực tiếp kết quả HLE (Nature 2025) và lưu ý mục 4.4 Hồ sơ V4: “trả lời đúng không đồng nghĩa biết chắc mình đúng”.',
    sourceLabel: "Humanity's Last Exam · Nature (2025)",
    sourceUrl: 'https://www.nature.com/articles/s41586-025-09962-4',
    x: 184,
    y: 112
  },
  {
    id: 'hallucination',
    name: 'Ảo giác & nhầm lẫn thực–tin',
    shortLabel: 'Ảo giác dữ kiện',
    riskTag: 'Sai lệch nhận thức',
    domain: 'Nội tại mô hình',
    mechanism:
      'Sinh ra số liệu, trích dẫn hoặc mối quan hệ nhân quả không có thật. Nghiên cứu của Stanford cho thấy tỷ lệ ảo giác tăng vọt khi mô hình phải phân biệt sự thật khách quan với niềm tin chủ quan của người hỏi.',
    warningSigns: [
      'Bịa tên bài báo, đường dẫn, điều luật hoặc số liệu nghe rất hợp lý.',
      'Chiều theo giả định sai được cài sẵn trong câu hỏi (sycophancy).',
      'Kể lại mạch suy luận mượt mà nhưng không khớp với phép tính thật.'
    ],
    mitigation:
      'Gắn truy xuất nguồn gốc bắt buộc (grounding), thử nghiệm phản chứng và tách biệt tầng sinh giả thuyết với tầng xác nhận.',
    linkToDebate:
      'Chính là lý do Ý kiến 01 nhấn mạnh: sinh tổ hợp nghe hợp lý không thay thế được khâu kiểm chứng bản chất.',
    sourceLabel: 'Stanford Research · Knowledge vs Belief',
    sourceUrl: 'https://www.stanford.edu',
    x: 136,
    y: 232
  },
  {
    id: 'scale-reliability',
    name: 'Lớn hơn nhưng khó phát hiện lỗi hơn',
    shortLabel: 'Bẫy quy mô',
    riskTag: 'Suy giảm tin cậy',
    domain: 'Nội tại mô hình',
    mechanism:
      'Mô hình càng lớn và làm theo chỉ dẫn càng khéo, những lỗi còn sót lại càng tinh vi và ít hiển nhiên hơn, khiến người dùng khó nhận ra và dễ tin nhầm.',
    warningSigns: [
      'Giảm lỗi ngớ ngẩn nhưng tăng lỗi logic tinh vi ở bài toán nhiều bước.',
      'Người duyệt nội dung bỏ sót sai lệch vì văn phong quá thuyết phục.',
      'Điểm chuẩn đại trà cao nhưng thất bại đột ngột ở câu hỏi khoa học bậc đại học.'
    ],
    mitigation:
      'Duy trì bộ kiểm thử đối kháng, kiểm định theo miền hẹp thay vì tin vào một điểm tổng hợp duy nhất.',
    linkToDebate:
      'Trực tiếp dẫn chứng bài Nature (2024) và SciBench (43,22%) trong mục 6 Hồ sơ V4.',
    sourceLabel: 'Nature (2024) · Scaling & Reliability',
    sourceUrl: 'https://www.nature.com/articles/s41586-024-07930-y',
    x: 266,
    y: 162
  },
  {
    id: 'drift-loop',
    name: 'Vòng lặp tự củng cố sai lầm',
    shortLabel: 'Vòng lặp xác nhận',
    riskTag: 'Hỏng do tự động hóa',
    domain: 'Vòng lặp dữ liệu',
    mechanism:
      'Một tác nhân tự tạo giả thuyết, tự tìm dữ liệu phù hợp, tự diễn giải và tự lưu làm kiến thức mới — dần khóa chặt sai lệch ban đầu thành “sự thật nội bộ”.',
    warningSigns: [
      'AI tạo ra giả thuyết mới nhanh gấp nhiều lần tốc độ con người kịp sàng lọc.',
      'Bỏ qua dữ liệu phản bác hoặc diễn giải ngược kết quả âm tính.',
      'Đầu mối lỗi tích tụ qua nhiều phiên làm việc tự động.'
    ],
    mitigation:
      'Áp dụng 6 cổng kiểm soát G1–G6 (V4), bắt buộc đăng ký trước tiêu chí bác bỏ và công bố cả kết quả âm tính.',
    linkToDebate:
      'Trọng tâm mới nhất của Phần bổ sung V4 (mục 34–38): khoảng cách giữa suy đoán trên màn hình và bằng chứng phòng thí nghiệm.',
    sourceLabel: 'Hồ sơ nghiên cứu AI V4 · Mục 36',
    sourceUrl: '#ho-so-v4',
    x: 344,
    y: 266
  }
];

