export interface DebateComment {
  id: string;
  indexLabel: string;
  timestamp: string;
  sortOrder: number;
  likes: number;
  replyTo?: string;
  title: string;
  stanceLabel: string;
  paragraphs: string[];
  coreThesis: string;
  keyDistinction: {
    leftLabel: string;
    rightLabel: string;
    summary: string;
  };
  marginNotes: {
    heading: string;
    body: string;
  }[];
  openQuestion: string;
  highlightQuote: string;
}

export const DEBATE_COMMENTS: DebateComment[] = [
  {
    id: 'c1-scaling-limit',
    indexLabel: 'Ý kiến 01',
    timestamp: '1h trước',
    sortOrder: 4,
    likes: 4,
    replyTo: 'Thái Thông',
    title: 'Mở rộng quy mô tính toán không tự sinh ra năng lực tự hiểu',
    stanceLabel: 'Hoài nghi kỹ thuật',
    paragraphs: [
      'Lớn lên từng ngày nhưng vẫn là lớn trên cùng một cơ chế nạp dữ liệu, tăng tham số và đốt phần cứng, chứ chưa hề tự đẻ ra năng lực tự kiểm chứng hay tự hiểu bản chất. Ngay cả mấy ca ồn ào kiểu Levent Alpöge với Claude hay OpenAI cũng phải kéo theo hàng triệu dòng kiểm chứng, đổi nhánh theo phản hồi và đốt cụm chip để dò xác suất, chứ chẳng có chuyện tự chốt được đáp án. Gọi chuyện bị trói trong vòng lặp tính toán là "không bị giới hạn" thì nghe giống niềm tin hơn là lập luận.'
    ],
    coreThesis:
      'Tiến bộ hiện tại của AI vẫn dựa trên việc mở rộng dữ liệu, tham số và phần cứng; chưa xuất hiện cơ chế tự kiểm chứng độc lập bên trong mô hình.',
    keyDistinction: {
      leftLabel: 'Dò tìm bằng cụm chip',
      rightLabel: 'Tự kiểm chứng bản chất',
      summary: 'Kết quả phức tạp vẫn đòi hỏi nhánh kiểm chứng bên ngoài và vòng phản hồi tốn kém.'
    },
    marginNotes: [
      {
        heading: 'Điểm mạnh của lập luận',
        body: 'Phân biệt rạch ròi giữa năng lực sinh giả thuyết nhờ tìm kiếm quy mô lớn với năng lực tự xác nhận tính đúng đắn nội tại.'
      },
      {
        heading: 'Giả định ngầm cần xét lại',
        body: 'Một số bài toán toán học hoặc kỹ thuật khó của con người cũng dựa vào thử-sai, kiểm tra phản chứng và phản hồi từ cộng đồng — không phải lúc nào cũng "tự chốt" ngay.'
      }
    ],
    openQuestion:
      'Nếu hệ thống kết hợp bộ sinh xác suất với bộ kiểm chứng hình thức bên ngoài (như Lean hay trình biên dịch), ranh giới thực tiễn còn nằm ở đâu?',
    highlightQuote:
      'Gọi chuyện bị trói trong vòng lặp tính toán là "không bị giới hạn" thì nghe giống niềm tin hơn là lập luận.'
  },
  {
    id: 'c2-embodied-craft',
    indexLabel: 'Ý kiến 02',
    timestamp: '4h trước',
    sortOrder: 3,
    likes: 5,
    title: 'Tốc độ ghép tổ hợp không đồng nghĩa với trí tuệ va chạm đời thật',
    stanceLabel: 'Phê phán xã hội & triết học',
    paragraphs: [
      'Khi người ta ca tụng AI "thông minh hơn con người ở một số khía cạnh" mà chẳng nêu nổi khía cạnh nào rồi vội lái sang quản lý, đó là tư duy thật hay chỉ là đổi "tốc độ nhanh hơn" thành "thông minh hơn"? Máy chỉ dùng cơ bắp cụm chip để tìm, so và ráp mảnh dữ liệu có sẵn nhanh gấp tỷ lần, rồi vẫn phải chờ lớp khác kiểm chứng đúng sai.',
      'Sẽ có người vặn lại rằng AI vẫn đưa ra ý tưởng mới, giải bài chưa từng có nguyên bản. Con người cũng dùng lại tri thức cũ, nhưng khác ở chỗ người hiểu ý nghĩa và va chạm đời thật, còn máy chỉ lấy sức chứa và tốc độ ghép ký hiệu thành tổ hợp chưa ai thử. Nếu người có đủ thời gian ráp từng mảnh như máy, đó là trí tuệ hay sức bền cơ học? Mà ghép xong xác suất, nó có tự hiểu vì sao đúng không?',
      'Người ta khoe AI tự tạo ý tưởng hay AI đời 1 tối ưu cho đời 2 đọc chữ viết tay, khẩu hình. Nhưng cỗ máy chưa từng chạm đời sống, hơi ấm hay nỗi sợ làm sao tự mọc giác quan, hay chỉ đang mượn năng lực nén xác suất của đời trước phóng to khuôn mẫu cũ? Nông dân không qua trường lớp, không nạp sẵn dữ liệu như máy, vẫn nhờ va chạm đời thật mà tự chế máy móc, tàu ngầm mini hay xe bọc thép từ phế thải. Còn máy, dù qua mấy thế hệ, vẫn bị khóa trong vòng lặp tính toán.',
      'Nghe họ vừa run rẩy cảnh báo mối họa AI vừa hối hả xin ghế trọng tài, rốt cuộc đang lo cho nhân loại hay kê sẵn luật khóa cửa người đến sau? Gọi cơ bắp tổ hợp là "vượt con người", họ đang cảnh báo nhân loại hay định giá lại chỗ đứng của mình?'
    ],
    coreThesis:
      'Con người sáng tạo nhờ trải nghiệm sống và tiếp xúc vật lý; còn AI tối ưu ký hiệu bằng năng lực tổ hợp. Cảnh báo quá mức cũng có thể phục vụ lợi ích định hình luật chơi.',
    keyDistinction: {
      leftLabel: 'Sức bền tổ hợp ký hiệu',
      rightLabel: 'Trí tuệ nhập thân đời thật',
      summary: 'Ẩn dụ người nông dân tự chế máy móc làm nổi bật tri thức hình thành từ va chạm thực tế.'
    },
    marginNotes: [
      {
        heading: 'Hai tầng phê phán song song',
        body: 'Nửa đầu chất vấn định nghĩa trí tuệ (epistemology); đoạn cuối đặt câu hỏi về lợi ích nhóm và rủi ro độc quyền pháp lý (regulatory capture).'
      },
      {
        heading: 'Điểm giao thoa cần lưu ý',
        body: 'Dù AI không có cảm giác sinh học, các mô hình đa phương thức vẫn có thể học cấu trúc không gian và nhân quả thống kê từ dữ liệu thế giới thực.'
      }
    ],
    openQuestion:
      'Tiêu chí nào giúp tách biệt mối lo an toàn thực chất khỏi nỗ lực "khóa cửa" các đối thủ đi sau bằng quy định?',
    highlightQuote:
      'Khi người ta ca tụng AI "thông minh hơn con người" mà chẳng nêu nổi khía cạnh nào, đó là tư duy thật hay chỉ đổi "tốc độ nhanh hơn" thành "thông minh hơn"?'
  },
  {
    id: 'c3-probability-depth',
    indexLabel: 'Ý kiến 03',
    timestamp: '20:10 23/12',
    sortOrder: 2,
    likes: 0,
    replyTo: 'wtjxdd7brb',
    title: 'Xác suất có trọng số không phải là sự đoán mò ngẫu nhiên',
    stanceLabel: 'Giải thích cơ chế',
    paragraphs: [
      'Câu hỏi của bạn rất sâu, nhưng cả góc nhìn của con người lẫn suy luận của AI thực ra đều không phải là sự ngẫu nhiên. Với con người, cùng nhìn một tảng đá nhưng mỗi người thấy khác nhau là do trải nghiệm, nền tảng và độ sâu lắng của từng người. Ai chỉ lướt qua sẽ thấy bề mặt, còn người từng trải qua va vấp và công phu chiêm nghiệm mới nhìn ra được tầng sâu bên trong.',
      'Còn với AI, nó không suy nghĩ bằng trải nghiệm mà vận hành bằng xác suất có trọng số. Khi bạn hỏi, mô hình biến câu chữ thành các con số rồi tính qua hàng tỷ trọng số để dự đoán từ tiếp theo hợp lý nhất. Đôi khi AI trả lời khác nhau cho cùng một câu hỏi là vì người thiết kế chủ động cho thêm một độ lệch nhỏ (thường gọi là temperature) để câu chữ tự nhiên hơn, chứ không phải nó đoán mò. Điều khiến giới chuyên gia lo ngại không phải là sự ngẫu nhiên, mà là dù ta hiểu rõ công thức toán học, sự phức tạp của hàng tỷ con số vẫn khiến con người chưa giải mã hết mạch suy luận bên trong nó.'
    ],
    coreThesis:
      'Cả con người và AI đều không vận hành ngẫu nhiên; khác biệt nằm ở cơ chế (trải nghiệm sống vs. trọng số toán học). Rủi ro lớn nhất là tính khó giải mã, không phải sự may rủi.',
    keyDistinction: {
      leftLabel: 'Đoán mò ngẫu nhiên',
      rightLabel: 'Temperature trên trọng số',
      summary: 'Độ lệch lấy mẫu giúp câu chữ tự nhiên nhưng công thức bên dưới vẫn mang tính xác định.'
    },
    marginNotes: [
      {
        heading: 'Chỉnh lại hiểu lầm phổ biến',
        body: 'Câu trả lời khác nhau ở mỗi lần hỏi không chứng tỏ AI "không nhất quán về bản chất" mà xuất phát từ tham số temperature khi lấy mẫu xác suất.'
      },
      {
        heading: 'Điểm nối với ý kiến 04',
        body: 'Câu kết ("chưa giải mã hết mạch suy luận") mở thẳng sang giải pháp Mechanistic Interpretability ở ý kiến lúc 18:45.'
      }
    ],
    openQuestion:
      'Ta có thể xem việc hiểu rõ công thức toán học (nhân ma trận, softmax) là đã "hiểu" hệ thống khi chưa đọc được biểu diễn ngữ nghĩa bên trong nó không?',
    highlightQuote:
      'Điều khiến giới chuyên gia lo ngại không phải là sự ngẫu nhiên, mà là sự phức tạp của hàng tỷ con số khiến ta chưa giải mã hết mạch suy luận bên trong.'
  },
  {
    id: 'c4-software-vs-weights',
    indexLabel: 'Ý kiến 04',
    timestamp: '18:45 23/12',
    sortOrder: 1,
    likes: 8,
    replyTo: 'Thái Thông',
    title: 'AI giống cái cây tự lớn hơn là phần mềm đóng khung',
    stanceLabel: 'Góc độ kỹ thuật hệ thống',
    paragraphs: [
      'Dưới góc độ lập trình, nhiều người đang nhầm lẫn khi so sánh AI với phần mềm hay game truyền thống. Phần mềm hay game truyền thống đều có logic đóng khung: từng dòng code do kỹ sư viết ra, sai ở đâu mở ra sửa (debug) ở đó. Còn AI giống một cái cây tự lớn: kỹ sư chỉ đặt khung huấn luyện, hành vi thật nằm trong hàng tỷ trọng số tự tối ưu hóa nên không ai đọc trực tiếp mà hiểu hết mạch suy luận bên trong.',
      'Nguy hiểm ở chỗ ngành công nghệ bấy lâu vẫn quen sửa phần ngọn, thấy sai thì đặt thêm bộ lọc bề mặt. Khi thế hệ AI này tự sinh dữ liệu cho thế hệ sau, những sai lệch ngầm chưa kịp phát hiện sẽ tự nhân bản, không còn dòng code gốc nào để vá.',
      'Muốn làm chủ thực sự, ngành kỹ thuật cần ba giải pháp gốc rễ. Thứ nhất, giải mã cơ chế bên trong (Mechanistic Interpretability) kèm truy vết nguồn gốc dữ liệu để biết cụm nơ-ron nào tạo ra kết luận nào. Thứ hai, kiểm thử tình huống biên trong hộp cát cô lập (sandbox) thay vì chỉ nhìn điểm chuẩn, kết hợp giới hạn quyền cứng và xác minh chặt ở tầng thực thi bên ngoài. Thứ ba, ngắt vòng lặp tự huấn luyện không giám sát ở vùng chưa giải mã được, giữ nguồn kiểm chứng độc lập do con người quyết định.',
      'Thực ra lãnh đạo các tập đoàn lớn đều thừa hiểu điều này. Điểm nghẽn không nằm ở tri thức mà ở áp lực cuộc đua: ai chậm lại để soi kỹ bộ rễ sẽ lập tức bị đối thủ bỏ lại, nên cả ngành đành chấp nhận vá bề mặt để đổi lấy tốc độ trước mắt.'
    ],
    coreThesis:
      'Không thể quản trị AI bằng tư duy vá code truyền thống; cần giải mã cơ chế, hộp cát giới hạn quyền cứng, và ngắt vòng lặp tự huấn luyện thiếu giám sát.',
    keyDistinction: {
      leftLabel: 'Code đóng khung (debug)',
      rightLabel: 'Trọng số tự tối ưu (giải mã)',
      summary: 'Khi không còn dòng code gốc nào gây lỗi, việc đặt bộ lọc bề mặt chỉ che đi sai lệch tích tụ.'
    },
    marginNotes: [
      {
        heading: 'Ẩn dụ trung tâm',
        body: 'So sánh "cái cây tự lớn" làm sáng tỏ vì sao mô hình khác phần mềm tất định: kỹ sư thiết kế đất trồng và luật tăng trưởng, không viết từng chiếc lá.'
      },
      {
        heading: 'Áp lực kinh tế chính trị',
        body: 'Cả Ý kiến 02 và Ý kiến 04 đều chạm tới động lực cuộc đua thương mại — người đi chậm chịu bất lợi thị trường dù biết rõ rủi ro kỹ thuật.'
      }
    ],
    openQuestion:
      'Trong bối cảnh cạnh tranh gay gắt, cơ chế nào đủ mạnh để buộc các phòng lab chấp nhận chi phí "soi kỹ bộ rễ" thay vì vá nhanh bề mặt?',
    highlightQuote:
      'Điểm nghẽn không nằm ở tri thức mà ở áp lực cuộc đua: ai chậm lại để soi kỹ bộ rễ sẽ lập tức bị đối thủ bỏ lại.'
  }
];

export interface TemperaturePreset {
  id: string;
  label: string;
  prompt: string;
  tokens: { token: string; logit: number; note: string }[];
}

export const TEMPERATURE_PRESETS: TemperaturePreset[] = [
  {
    id: 'stone',
    label: 'Ẩn dụ tảng đá',
    prompt: 'Cùng nhìn một tảng đá, con người thấy',
    tokens: [
      { token: 'chiều sâu', logit: 3.1, note: 'Phổ biến nhất, gắn với chiêm nghiệm' },
      { token: 'ký ức', logit: 2.75, note: 'Nghiêng về trải nghiệm cá nhân' },
      { token: 'bề mặt', logit: 2.4, note: 'Đối lập quan sát nông' },
      { token: 'hình khối', logit: 1.95, note: 'Góc nhìn vật lý, thị giác' },
      { token: 'lịch sử', logit: 1.45, note: 'Góc nhìn địa chất, thời gian' },
      { token: 'sự im lặng', logit: 0.9, note: 'Liên tưởng văn chương hiếm' }
    ]
  },
  {
    id: 'nature',
    label: 'Bản chất AI',
    prompt: 'Điều khiến chuyên gia lo ngại nhất là',
    tokens: [
      { token: 'hộp đen', logit: 3.2, note: 'Khó giải mã mạch suy luận' },
      { token: 'sai lệch', logit: 2.8, note: 'Tích tụ khi tự huấn luyện' },
      { token: 'tốc độ', logit: 2.35, note: 'Áp lực cuộc đua thị trường' },
      { token: 'kiểm chứng', logit: 1.9, note: 'Thiếu xác minh độc lập' },
      { token: 'quyền lực', logit: 1.35, note: 'Rủi ro khóa cửa pháp lý' },
      { token: 'ngẫu nhiên', logit: 0.45, note: 'Thường bị hiểu nhầm' }
    ]
  },
  {
    id: 'fix',
    label: 'Cách làm chủ',
    prompt: 'Thay vì vá bộ lọc bề mặt, kỹ sư cần',
    tokens: [
      { token: 'giải mã', logit: 3.15, note: 'Mechanistic Interpretability' },
      { token: 'cô lập', logit: 2.7, note: 'Hộp cát và giới hạn quyền' },
      { token: 'truy vết', logit: 2.25, note: 'Nguồn gốc dữ liệu huấn luyện' },
      { token: 'kiểm thử', logit: 1.85, note: 'Đánh giá tình huống biên' },
      { token: 'ngắt vòng lặp', logit: 1.3, note: 'Hạn chế tự sinh dữ liệu' },
      { token: 'tạm dừng', logit: 0.6, note: 'Lựa chọn khó vì cạnh tranh' }
    ]
  }
];

export interface RootSolution {
  id: string;
  number: string;
  title: string;
  englishTerm: string;
  summary: string;
  mechanism: string;
  raceBottleneck: string;
  skepticPushback: string;
}

export const ROOT_SOLUTIONS: RootSolution[] = [
  {
    id: 'interpretability',
    number: '01',
    title: 'Giải mã cơ chế & truy vết dữ liệu',
    englishTerm: 'Mechanistic Interpretability & Data Lineage',
    summary:
      'Ánh xạ xem cụm nơ-ron và tập dữ liệu nào thực sự kích hoạt một kết luận cụ thể bên trong mạng trọng số.',
    mechanism:
      'Thay vì chỉ đọc đầu ra rồi đoán lý do, kỹ sư phân tách các đặc trưng (features) và lần ngược lại mẫu dữ liệu nguồn để phát hiện lối tắt sai lệch trước khi triển khai.',
    raceBottleneck:
      'Chi phí nghiên cứu và tính toán cao, khó chuyển hóa ngay thành điểm chuẩn tiếp thị hoặc sản phẩm mới.',
    skepticPushback:
      'Ngay cả khi đọc được cụm trọng số nào kích hoạt, điều đó vẫn chứng minh cấu trúc nén thống kê chứ chưa hẳn là "hiểu nghĩa" như con người (Ý kiến 01 & 02).'
  },
  {
    id: 'sandbox',
    number: '02',
    title: 'Hộp cát cô lập & giới hạn quyền cứng',
    englishTerm: 'Sandboxing & External Execution Verification',
    summary:
      'Không chỉ chấm điểm trên benchmark tĩnh; phải kiểm thử tình huống biên và chặn quyền ở tầng thực thi bên ngoài mô hình.',
    mechanism:
      'Mọi hành động có tác động thực tế đều phải đi qua lớp xác minh tất định bên ngoài (quyền truy cập tối thiểu, trình kiểm tra hợp lệ, phê duyệt của con người).',
    raceBottleneck:
      'Rào cản xác minh chặt làm chậm trải nghiệm tự động hóa "một chạm" mà nhiều doanh nghiệp đang quảng bá.',
    skepticPushback:
      'Nếu vẫn phải đặt một lớp kiểm chứng độc lập bên ngoài để chốt đúng sai, điều đó càng củng cố nhận định rằng mô hình không tự kiểm chứng được (Ý kiến 01).'
  },
  {
    id: 'break-loop',
    number: '03',
    title: 'Ngắt vòng lặp tự huấn luyện không giám sát',
    englishTerm: 'Human-Grounded Verification Loop',
    summary:
      'Dừng việc dùng dữ liệu AI tự sinh để huấn luyện thế hệ sau ở những vùng chưa giải mã được; giữ neo kiểm chứng do con người nắm.',
    mechanism:
      'Phân vùng rõ dữ liệu gốc từ thế giới thực với dữ liệu tổng hợp, ngăn hiện tượng sai lệch ngầm tự khuếch đại qua nhiều thế hệ (model collapse / drift).',
    raceBottleneck:
      'Dữ liệu chất lượng cao do con người tạo ra đang cạn dần và đắt đỏ hơn nhiều so với dữ liệu tổng hợp quy mô lớn.',
    skepticPushback:
      'Rủi ro lớn còn nằm ở việc ai nắm quyền làm "trọng tài" xác định thế nào là nguồn kiểm chứng chuẩn và hợp pháp (Ý kiến 02).'
  }
];

export interface ComparisonRow {
  axis: string;
  c1: string;
  c2: string;
  c3: string;
  c4: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    axis: 'Bản chất của AI',
    c1: 'Cơ chế nạp dữ liệu, tăng tham số và dò xác suất tốn phần cứng.',
    c2: 'Sức bền tổ hợp ký hiệu, thiếu trải nghiệm vật lý và cảm giác sống.',
    c3: 'Hệ thống trọng số toán học biến câu chữ thành số để dự đoán.',
    c4: 'Giống cái cây tự lớn trong khung huấn luyện, không phải code đóng khung.'
  },
  {
    axis: 'Vai trò của xác suất',
    c1: 'Bị trói trong vòng lặp tính toán; không tự chốt được chân lý.',
    c2: 'Nén xác suất đời trước để phóng to khuôn mẫu cũ.',
    c3: 'Vận hành có quy luật; temperature chỉ thêm độ lệch nhỏ cho tự nhiên.',
    c4: 'Sai lệch ngầm trong phân phối xác suất có thể tự nhân bản.'
  },
  {
    axis: 'Điểm khác con người',
    c1: 'Thiếu khả năng tự kiểm chứng độc lập và tự hiểu bản chất.',
    c2: 'Không có va chạm đời thật như người nông dân tự chế máy móc.',
    c3: 'Con người nhìn qua trải nghiệm sống; AI tính qua hàng tỷ trọng số.',
    c4: 'Không có dòng code gốc nào để mở ra sửa trực tiếp như phần mềm.'
  },
  {
    axis: 'Lo ngại trọng tâm',
    c1: 'Thổi phồng thành "không bị giới hạn" dựa trên niềm tin hơn lập luận.',
    c2: 'Vừa cảnh báo rủi ro vừa xin ghế trọng tài để khóa cửa người đến sau.',
    c3: 'Chưa giải mã hết mạch suy luận bên trong hàng tỷ con số.',
    c4: 'Cuộc đua tốc độ buộc cả ngành vá bề mặt thay vì soi kỹ bộ rễ.'
  }
];

export interface ReplyTemplate {
  id: string;
  label: string;
  target: string;
  body: string;
}

export const REPLY_TEMPLATES: ReplyTemplate[] = [
  {
    id: 'bridge',
    label: 'Cầu nối kỹ thuật & triết học',
    target: 'Thái Thông',
    body: 'Cả hai góc nhìn thực ra không đối lập nhau hoàn toàn. Về mặt cơ chế, AI đúng là vẫn chạy trên nạp dữ liệu, tối ưu trọng số và dò xác suất chứ chưa tự "hiểu nghĩa" theo trải nghiệm sống như con người. Tuy vậy, khi đặt nó vào trong hệ thống có bộ kiểm chứng độc lập (trình biên dịch, chứng minh hình thức, hộp cát), giới hạn ứng dụng thực tế sẽ mở rộng hơn nhiều so với chỉ hỏi-đáp thuần túy. Điều đáng bàn nhất lúc này là phân biệt rạch ròi giữa năng lực giải bài toán trong khung kiểm chứng với lời khẳng định mơ hồ rằng AI đã "vượt con người".'
  },
  {
    id: 'precision',
    label: 'Nhấn mạnh "tốc độ ≠ trí tuệ"',
    target: 'Thảo luận chung',
    body: 'Điểm sắc bén nhất trong cuộc thảo luận này là câu hỏi: ta đang gọi tốc độ tổ hợp là trí tuệ, hay thực sự có năng lực mới? Nếu tách rõ hai tầng — tầng sinh giả thuyết bằng xác suất quy mô lớn và tầng xác minh đúng sai bằng đời thật — ta sẽ nhìn tỉnh táo hơn cả với lời ca tụng lẫn nỗi sợ hãi quá mức. Quản trị AI chỉ thực sự lành mạnh khi tập trung vào quyền thực thi và tính giải trình, thay vì tạo ra rào cản mơ hồ chỉ phục vụ người đi trước.'
  },
  {
    id: 'engineering',
    label: 'Bổ sung góc nhìn kỹ sư hệ thống',
    target: 'wtjxdd7brb',
    body: 'Cảm ơn giải thích rất rõ về temperature và trọng số. Điểm mấu chốt khiến kỹ sư lo lắng không nằm ở việc mô hình trả lời ngẫu nhiên, mà ở việc chúng ta hiểu công thức cập nhật trọng số nhưng chưa đọc được biểu diễn nhân quả bên trong nó. Vì thế, hướng khả thi nhất hiện nay vẫn là kiểm chứng ở tầng thực thi bên ngoài (sandbox, giới hạn quyền cứng) và kiên quyết giữ nguồn dữ liệu kiểm chứng độc lập do con người quyết định.'
  }
];
