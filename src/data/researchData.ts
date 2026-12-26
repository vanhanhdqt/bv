export interface VersionNote {
  version: string;
  title: string;
  focus: string;
}

export const DOSSIER_URL =
  '/assets/aistudio/Ho_so_nghien_cuu_AI_tri_tue_gioi_han_va_quan_ly_V4_c2569934.md';

export const VERSION_NOTES: VersionNote[] = [
  {
    version: 'V1',
    title: 'Nền tảng khoa học & chính sách',
    focus:
      'Phân tích phát biểu Sam Altman (23–24/12/2026), đối chiếu bằng chứng AlphaDev, SciBench, IJCAI, Nature, HLE và rủi ro regulatory capture.'
  },
  {
    version: 'V2',
    title: 'Cơ chế sinh & giải mã',
    focus:
      'Bổ sung phân tích các bình luận về vòng lặp phát triển, temperature, model collapse, mechanistic interpretability và sandbox.'
  },
  {
    version: 'V3',
    title: 'Trách nhiệm & an ninh mạng',
    focus:
      'Mở rộng bốn cấp độ tự kiểm chứng, ẩn dụ “AI như cây tự lớn”, nghịch lý an ninh mạng AI và nguyên tắc mở rộng tương xứng năng lực.'
  },
  {
    version: 'V4',
    title: 'Giả thuyết đến thực nghiệm',
    focus:
      'Khoảng cách giữa tạo giả thuyết nhanh và kiểm chứng thực nghiệm, vòng lặp tự củng cố sai lầm, 6 cổng kiểm soát G1–G6 và tác động xã hội.'
  }
];

export interface BenchmarkEvidence {
  id: string;
  study: string;
  year: string;
  domain: string;
  finding: string;
  avoidClaim: string;
  link: string;
}

export const BENCHMARK_EVIDENCE: BenchmarkEvidence[] = [
  {
    id: 'alphadev',
    study: 'AlphaDev · Nature',
    year: '2023',
    domain: 'Khám phá thuật toán',
    finding:
      'Tìm được thuật toán sắp xếp mới cho chuỗi 3–5 phần tử, tích hợp vào LLVM libc++ (cải thiện tới ~70% chuỗi rất ngắn, ~1,7% chuỗi >250.000 phần tử trong điều kiện nghiên cứu).',
    avoidClaim: 'Không chứng minh AI đã có trí tuệ tổng quát hay ý thức.',
    link: 'https://www.nature.com/articles/s41586-023-06004-9'
  },
  {
    id: 'scibench',
    study: 'SciBench · PMLR',
    year: '2024',
    domain: 'Khoa học bậc đại học',
    finding:
      'Mô hình cao nhất trong nhóm thử nghiệm đạt 43,22% tổng thể trên toán, hóa và vật lý; không có chiến lược gợi ý nào cải thiện đồng đều mọi kỹ năng.',
    avoidClaim: 'Không suy rộng thành “mọi AI ngày nay chỉ đạt 43,22%”.',
    link: 'https://proceedings.mlr.press/v235/wang24z.html'
  },
  {
    id: 'ijcai',
    study: 'Gendron et al. · IJCAI',
    year: '2024',
    domain: 'Suy luận trừu tượng',
    finding:
      'Các mô hình được thử gặp khó khi nhận diện và áp dụng quy luật trừu tượng từ ít dữ liệu, kém xa năng lực ở tác vụ ngôn ngữ quen thuộc.',
    avoidClaim: 'Không khẳng định tuyệt đối rằng AI không thể suy luận.',
    link: 'https://ijcai.org/proceedings/2024/693'
  },
  {
    id: 'reliability',
    study: 'Reliability · Nature',
    year: '2024',
    domain: 'Độ tin cậy theo quy mô',
    finding:
      'Mở rộng kích thước và tăng khả năng làm theo chỉ dẫn không tự động tạo vùng hoạt động hoàn toàn đáng tin cậy hoặc dễ phát hiện lỗi.',
    avoidClaim: 'Không suy diễn “mô hình lớn luôn kém đáng tin hơn”.',
    link: 'https://www.nature.com/articles/s41586-024-07930-y'
  },
  {
    id: 'model-collapse',
    study: 'Model Collapse · Nature',
    year: '2024',
    domain: 'Dữ liệu tự sinh đệ quy',
    finding:
      'Huấn luyện thiếu kiểm soát trên dữ liệu do mô hình tạo ra qua nhiều thế hệ có thể làm mất đặc trưng phân phối gốc và tích tụ sai lệch.',
    avoidClaim: 'Không đồng nghĩa mọi dữ liệu tổng hợp đều có hại.',
    link: 'https://www.nature.com/articles/s41586-024-07566-y'
  },
  {
    id: 'hle',
    study: "Humanity's Last Exam · Nature",
    year: '2025',
    domain: 'Câu hỏi chuyên gia',
    finding:
      '2.500 câu từ gần 1.000 chuyên gia thuộc >100 lĩnh vực: mô hình tiên tiến còn sai nhiều nhưng vẫn tự tin cao (hiệu chỉnh độ tin cậy kém).',
    avoidClaim: 'HLE mang tính đối kháng; không phải thước đo duy nhất về trí tuệ.',
    link: 'https://www.nature.com/articles/s41586-025-09962-4'
  }
];

export interface ConceptDistinction {
  term: string;
  meaning: string;
  metric: string;
}

export const SIX_CONCEPTS: ConceptDistinction[] = [
  {
    term: 'Tốc độ tính toán',
    meaning: 'Xử lý phép tính và thông tin nhanh',
    metric: 'Thời gian, thông lượng, độ trễ'
  },
  {
    term: 'Năng lực tác vụ',
    meaning: 'Hoàn thành một công việc cụ thể',
    metric: 'Độ chính xác, tỷ lệ thành công, chi phí'
  },
  {
    term: 'Suy luận',
    meaning: 'Rút kết luận từ dữ kiện, quy tắc hoặc giả thuyết',
    metric: 'Bài toán mới, phản thực, nhiều bước'
  },
  {
    term: 'Hiểu biết',
    meaning: 'Mô hình hóa ý nghĩa, nhân quả và bối cảnh',
    metric: 'Giải thích, chuyển giao, dự báo, sửa mô hình'
  },
  {
    term: 'Trải nghiệm hiện thân',
    meaning: 'Học qua tương tác cảm giác — vận động',
    metric: 'Thử nghiệm vật lý, thao tác, cảm biến'
  },
  {
    term: 'Ý thức',
    meaning: 'Trải nghiệm chủ quan, cảm giác “là chính mình”',
    metric: 'Chưa có phép đo khoa học được đồng thuận'
  }
];

export interface VerificationLevel {
  step: string;
  title: string;
  description: string;
  example: string;
  limit: string;
}

export const VERIFICATION_LEVELS: VerificationLevel[] = [
  {
    step: '01',
    title: 'Tự rà soát nội bộ',
    description: 'Mô hình xem lại câu trả lời của chính mình để tìm mâu thuẫn.',
    example: 'Yêu cầu mô hình kiểm tra lại từng bước giải.',
    limit: 'Dễ lặp lại cùng một sai lầm và tự củng cố ảo giác.'
  },
  {
    step: '02',
    title: 'Kiểm tra bằng công cụ',
    description: 'Dùng trình chạy mã, máy tính, bộ giải hoặc truy vấn dữ liệu.',
    example: 'Chạy unit test tự động cho đoạn mã vừa sinh.',
    limit: 'Bộ kiểm tra có thể thiếu tình huống biên hoặc giả định sai.'
  },
  {
    step: '03',
    title: 'Kiểm chứng độc lập',
    description: 'Một hệ thống, bộ chứng minh hoặc nhóm chuyên gia khác đánh giá.',
    example: 'Bộ chứng minh định lý hình thức, kiểm toán bên thứ ba.',
    limit: 'Phạm vi vẫn giới hạn bởi tiêu chí kiểm tra ban đầu.'
  },
  {
    step: '04',
    title: 'Kiểm chứng thực nghiệm',
    description: 'Đối chiếu dự đoán có thể bác bỏ với thế giới vật lý hoặc đo đạc thực.',
    example: 'Thử nghiệm phòng thí nghiệm, đo nhiệt độ, vận hành robot.',
    limit: 'Tốn chi phí, thời gian và cần quy trình đạo đức / an toàn.'
  }
];

export interface ControlGate {
  code: string;
  stage: string;
  condition: string;
  owner: string;
  detail: string;
}

export const CONTROL_GATES: ControlGate[] = [
  {
    code: 'G1',
    stage: 'Đề xuất',
    condition: 'Giả thuyết có nguồn dẫn và nêu rõ mức bất định',
    owner: 'Mô hình & nhóm nghiên cứu',
    detail:
      'Tách bạch rõ đâu là mẫu hình thống kê, đâu là giả thuyết mới và đâu là dữ liệu trích từ tài liệu hiện hữu.'
  },
  {
    code: 'G2',
    stage: 'Sàng lọc',
    condition: 'Có lý do ưu tiên, tính khả thi và cách bác bỏ',
    owner: 'Chuyên gia lĩnh vực',
    detail:
      'Xếp hạng giả thuyết cạnh tranh để tránh ngập lụt đầu mối khiến chi phí sàng lọc vượt lợi ích nghiên cứu.'
  },
  {
    code: 'G3',
    stage: 'Phê duyệt',
    condition: 'Đạt chuẩn đạo đức, an toàn và pháp lý',
    owner: 'Hội đồng có thẩm quyền',
    detail:
      'Bắt buộc trước mọi thí nghiệm sinh học, y tế, hạ tầng thiết yếu hoặc thao tác có rủi ro lan rộng.'
  },
  {
    code: 'G4',
    stage: 'Thực nghiệm',
    condition: 'Có quy trình chuẩn, nhật ký và giới hạn thao tác',
    owner: 'Phòng thí nghiệm',
    detail:
      'Kiểm soát thiết bị và biến số trong môi trường thực tế; không để một tác nhân tự ý chạy không giám sát.'
  },
  {
    code: 'G5',
    stage: 'Phân tích',
    condition: 'Có kiểm tra độc lập và lưu nguyên trạng dữ liệu gốc',
    owner: 'Nhóm phân tích độc lập',
    detail:
      'Công bố cả kết quả âm tính và không tái lập để cắt đứt thiên lệch xác nhận và vòng lặp tự củng cố.'
  },
  {
    code: 'G6',
    stage: 'Công bố',
    condition: 'Truy nguyên được nguồn gốc và tái lập ở mức phù hợp',
    owner: 'Nhóm tác giả & tổ chức',
    detail:
      'Lưu provenance dữ liệu, phiên bản mô hình, cấu hình chạy và giới hạn áp dụng để cộng đồng phản biện.'
  }
];

export interface RegulatoryCheckItem {
  id: string;
  question: string;
  purpose: string;
}

export const REGULATORY_CHECKLIST: RegulatoryCheckItem[] = [
  { id: 'r1', question: 'Ngưỡng nào khiến hệ thống thuộc diện quản lý?', purpose: 'Tránh quy định mơ hồ' },
  { id: 'r2', question: 'Ngưỡng dựa trên năng lực hay quy mô công ty?', purpose: 'Tránh thiên vị doanh nghiệp' },
  { id: 'r3', question: 'Ai kiểm định và ai kiểm định người kiểm định?', purpose: 'Bảo đảm tính độc lập' },
  { id: 'r4', question: 'Phương pháp đo có được công khai không?', purpose: 'Cho phép cộng đồng phản biện' },
  { id: 'r5', question: 'Startup có lộ trình tuân thủ theo quy mô không?', purpose: 'Tránh hàng rào chi phí' },
  { id: 'r6', question: 'Mã nguồn mở được xử lý ra sao?', purpose: 'Cân bằng nghiên cứu & an toàn' },
  { id: 'r7', question: 'Có quyền khiếu nại và đánh giá lại không?', purpose: 'Tránh lạm quyền hành chính' },
  { id: 'r8', question: 'Quy định có thời hạn rà soát định kỳ không?', purpose: 'Tránh tiêu chuẩn lỗi thời' },
  { id: 'r9', question: 'Dữ liệu kiểm toán có được bảo vệ hợp lý không?', purpose: 'Tránh lộ bí mật kỹ thuật' },
  { id: 'r10', question: 'Tác động cạnh tranh có được công bố không?', purpose: 'Phát hiện tập trung thị trường' }
];

export const VERIFICATION_FLAGS_V4: string[] = [
  'Thông tin Anthropic chi 100 triệu USD để kiểm chứng giả thuyết sinh học từ AI: cần đối chiếu thông cáo chính thức, cấu phần ngân sách và đối tác.',
  'Phạm vi AI tham gia tạo giả thuyết: cần xác định rõ AI đề xuất giả thuyết mới, tổng hợp hay chỉ xếp hạng hướng nghiên cứu.',
  'Trường hợp “Levent Alpöge với Claude hay OpenAI”: chưa có đường dẫn nghiên cứu hoặc báo cáo kỹ thuật gốc đủ để xem là bằng chứng đã xác minh.',
  'Động cơ đề xuất quản lý của Sam Altman: cần phân biệt lo ngại an toàn thực tế với rủi ro regulatory capture qua bằng chứng quy trình soạn luật.',
  'Nhận định về thiết kế gây nghiện và nỗi lo AI: cần tách biệt bình luận xã hội–tâm lý với bằng chứng thực nghiệm và kết luận pháp lý.'
];

export const OPEN_QUESTIONS_CORE: string[] = [
  'Khi nào tổ hợp tri thức được xem là sáng tạo, khi nào là khám phá khoa học?',
  'Có thể đo “hiểu” bằng khả năng dự đoán và can thiệp vào thế giới thực không?',
  'Khi số lượng giả thuyết AI tạo ra tăng rất nhanh, tỷ lệ giả thuyết đúng có tăng tương ứng không?',
  'Cần bao nhiêu dữ liệu thực để ngăn dữ liệu tổng hợp làm suy giảm chất lượng mô hình?',
  'Làm sao bảo đảm tự kiểm chứng không trở thành vòng lặp tự xác nhận khép kín?',
  'Ai có quyền xác định ngưỡng AI tiên tiến cần quản lý mà không khóa cửa nghiên cứu mở?'
];
