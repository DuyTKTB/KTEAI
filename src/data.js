import {
  Home, BookOpen, Library, Network, Lightbulb, FileText,
  MonitorCheck, Trophy, Newspaper, BookA, FolderOpen, Mail,
  Scale, Sparkles, CheckCircle2
} from 'lucide-react'

export const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export const TABS = [
  { id: 'home', short: 'Trang chủ', title: 'Trang chủ', icon: Home, mood: 'welcome', desc: 'Giới thiệu hệ sinh thái KTEA và lối tắt học tập thông minh.' },
  { id: 'sgk', short: 'Thư viện SGK', title: 'Thư viện sách giáo khoa', icon: BookOpen, mood: 'reading', desc: 'SGK Giáo dục Kinh tế & Pháp luật lớp 10, 11, 12 theo 3 bộ sách chuẩn GDPT 2018.' },
  { id: 'kienthuc', short: 'Kiến thức', title: 'Hệ thống kiến thức', icon: Library, mood: 'checklist', desc: 'Tóm tắt lý thuyết trọng tâm, bảng so sánh, ví dụ thực tế và bẫy đề thi từng bài.' },
  { id: 'mindmap', short: 'Sơ đồ tư duy', title: 'Sơ đồ tư duy (Mindmap)', icon: Network, mood: 'search', desc: 'Hệ thống sơ đồ nhánh trực quan giúp nắm trọn bản chất kiến thức trong 3 phút.' },
  { id: 'meo', short: 'Bí quyết', title: 'Bí quyết – Mẹo làm bài', icon: Lightbulb, mood: 'celebrating', desc: 'Chiến thuật xử lý trắc nghiệm, câu hỏi Đúng – Sai 4 ý và bài tập nhận diện bẫy.' },
  { id: 'nganhangde', short: 'Ngân hàng đề', title: 'Ngân hàng đề ôn tập', icon: FileText, mood: 'laptop', desc: 'Tuyển chọn đề kiểm tra 15 phút, giữa kỳ, cuối kỳ và đề thi thử THPT theo cấu trúc mới.' },
  { id: 'luyentap', short: 'Luyện tập', title: 'Luyện tập trực tuyến', icon: MonitorCheck, mood: 'cheering', desc: 'Phòng luyện thi có đồng hồ bấm giờ, câu hỏi Đúng – Sai và giải thích chi tiết.' },
  { id: 'hsg', short: 'Góc HSG', title: 'Góc học sinh giỏi', icon: Trophy, mood: 'celebrating', desc: 'Chuyên đề bồi dưỡng nâng cao, khung lập luận 3 bước và từ khoá ăn điểm tối đa.' },
  { id: 'thuctien', short: 'Thực tiễn', title: 'Kiến thức thực tiễn', icon: Newspaper, mood: 'search', desc: 'Tình huống pháp luật, tin kinh tế và bài tập xử lý tình huống tương tác.' },
  { id: 'tudien', short: 'Từ điển KTPL', title: 'Từ điển KTPL', icon: BookA, mood: 'thinking', desc: 'Tra cứu nhanh thuật ngữ cốt lõi và các cặp khái niệm dễ nhầm lẫn trong đề thi.' },
  { id: 'tailieu', short: 'Kho tài liệu', title: 'Kho tài liệu chia sẻ', icon: FolderOpen, mood: 'reading', desc: 'Sổ tay thuật ngữ, phiếu học tập, slide bài giảng và bộ đề cương ôn tập chọn lọc.' },
  { id: 'gioithieu', short: 'Giới thiệu', title: 'Giới thiệu – Liên hệ', icon: Mail, mood: 'love', desc: 'Sứ mệnh giáo dục của KTEA và kênh đóng góp tài liệu, góp ý xây dựng cộng đồng.' },
]

export const NAV = [
  ['home', 'Trang chủ'],
  ['knowledge', '12 Chuyên mục'],
  ['grades', 'Khối 10–12'],
  ['method', 'Phương pháp'],
  ['practice', 'Luyện tập'],
  ['faq', 'Hỏi đáp'],
]

export const SECTION_RAIL = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'stats', label: 'Số liệu' },
  { id: 'knowledge', label: '12 Chuyên mục' },
  { id: 'grades', label: 'Khối 10–12' },
  { id: 'method', label: 'Phương pháp' },
  { id: 'practice', label: 'Luyện tập 24/7' },
  { id: 'faq', label: 'Hỏi đáp' },
]

// 4 thông điệp Hero giữ nguyên 1 bảng màu Xanh Biển chủ đạo đồng nhất
export const HERO_THEMES = [
  {
    key: 'ocean',
    accent: '#1D4ED8',
    accentSoft: 'rgba(29, 78, 216, 0.12)',
    gradTop: '#e3efff',
    gradBot: '#cde2ff',
    glow: 'rgba(59, 130, 246, 0.45)',
    line1: 'Học thông minh',
    line2: 'cùng KTEA',
    bubble: 'Chào bạn! Cùng KTEA chinh phục Kinh tế & Pháp luật nhé!',
    icon: BookOpen,
  },
  {
    key: 'law',
    accent: '#1D4ED8',
    accentSoft: 'rgba(29, 78, 216, 0.12)',
    gradTop: '#e3efff',
    gradBot: '#cde2ff',
    glow: 'rgba(59, 130, 246, 0.45)',
    line1: 'Hiểu bản chất',
    line2: 'trước khi thi',
    bubble: 'Bấm vào “12 Chuyên mục” trên thanh menu để mở từng kho học tập!',
    icon: Scale,
  },
  {
    key: 'practice',
    accent: '#1D4ED8',
    accentSoft: 'rgba(29, 78, 216, 0.12)',
    gradTop: '#e3efff',
    gradBot: '#cde2ff',
    glow: 'rgba(59, 130, 246, 0.45)',
    line1: 'Luyện tập chuẩn',
    line2: 'từng chuyên đề',
    bubble: 'Chấm điểm tức thì — giải thích đáp án từng câu rõ ràng!',
    icon: CheckCircle2,
  },
  {
    key: 'life',
    accent: '#1D4ED8',
    accentSoft: 'rgba(29, 78, 216, 0.12)',
    gradTop: '#e3efff',
    gradBot: '#cde2ff',
    glow: 'rgba(59, 130, 246, 0.45)',
    line1: 'Vững pháp luật',
    line2: 'sống chủ động',
    bubble: 'Learn smart. Live better — Kiến thức gắn với đời sống!',
    icon: Sparkles,
  },
]

export const SEARCH_MODES = [
  {
    id: 'knowledge',
    label: 'Tìm chuyên mục',
    placeholder: 'Nhập chủ đề: Sơ đồ tư duy, Từ điển, Ngân hàng đề...',
    samples: ['Sơ đồ tư duy', 'Thư viện sách giáo khoa', 'Kiến thức thực tiễn'],
  },
  {
    id: 'practice',
    label: 'Tìm đề & Quiz',
    placeholder: 'Tìm đề kiểm tra, luyện tập trực tuyến, góc HSG...',
    samples: ['Ngân hàng đề ôn tập', 'Luyện tập trực tuyến', 'Góc học sinh giỏi'],
  },
  {
    id: 'glossary',
    label: 'Tra từ điển KTPL',
    placeholder: 'Tra khái niệm: Lạm phát, Hiến pháp, Cung – Cầu...',
    samples: ['Từ điển KTPL', 'Bí quyết – Mẹo làm bài', 'Hệ thống kiến thức'],
  },
]

export const STATS = [
  { value: '2.500+', label: 'Tài liệu & bài giảng', color: 'blue', icon: FolderOpen },
  { value: '1.080+', label: 'Câu hỏi luyện tập', color: 'red', icon: FileText },
  { value: '10–12', label: 'Chuẩn chương trình THPT', color: 'green', icon: Trophy },
]

export const CATEGORIES = [
  [Home, 'Trang chủ', 'Giới thiệu website, thông tin và tài liệu nổi bật.', ['Tổng quan KTEA', 'Lối tắt nhanh'], 'home'],
  [BookOpen, 'Thư viện sách giáo khoa', 'SGK GDKTPL lớp 10, 11, 12 và tài liệu tham khảo.', ['SGK KTPL 10, 11, 12', '3 bộ sách chuẩn'], 'sgk'],
  [Library, 'Hệ thống kiến thức', 'Tóm tắt lý thuyết, khái niệm, nội dung trọng tâm từng bài.', ['9 bài cốt lõi', 'Ví dụ & Bẫy thi'], 'kienthuc'],
  [Network, 'Sơ đồ tư duy (Mindmap)', 'Sơ đồ hệ thống kiến thức theo bài, chương và chủ đề.', ['4 sơ đồ nhánh', 'Tóm tắt 3 phút'], 'mindmap'],
  [Lightbulb, 'Bí quyết – Mẹo làm bài', 'Phương pháp làm trắc nghiệm, đúng – sai, xử lý tình huống.', ['Trắc nghiệm', 'Đúng – sai', 'Bẫy đề thi'], 'meo'],
  [FileText, 'Ngân hàng đề ôn tập', 'Đề kiểm tra, đề thi thử, đề ôn tập theo chủ đề và đáp án.', ['Đề kiểm tra', 'Đề thi thử THPT'], 'nganhangde'],
  [MonitorCheck, 'Luyện tập trực tuyến', 'Trắc nghiệm, kiểm tra kiến thức, chấm điểm tự động.', ['12 câu + Đúng/Sai', 'Giải thích chi tiết'], 'luyentap'],
  [Trophy, 'Góc học sinh giỏi', 'Chuyên đề nâng cao, tài liệu bồi dưỡng, đề thi HSG các cấp.', ['Khung lập luận', 'Từ khoá ăn điểm'], 'hsg'],
  [Newspaper, 'Kiến thức thực tiễn', 'Tin tức kinh tế, tình huống pháp luật, chính sách và xã hội.', ['Tình huống tương tác', 'Phân tích KTPL'], 'thuctien'],
  [BookA, 'Từ điển KTPL', 'Thuật ngữ, khái niệm và những nội dung dễ nhầm lẫn.', ['10 thuật ngữ', 'So sánh dễ nhầm'], 'tudien'],
  [FolderOpen, 'Kho tài liệu chia sẻ', 'File PDF, phiếu học tập, tài liệu tham khảo và bổ trợ.', ['Sổ tay & Phiếu', 'Xem trước nhanh'], 'tailieu'],
  [Mail, 'Giới thiệu – Liên hệ', 'Sứ mệnh, định hướng phát triển và đóng góp ý kiến.', ['Sứ mệnh KTEA', 'Gửi đóng góp'], 'gioithieu'],
]

export const GRADES = [
  {
    grade: 10,
    badge: 'Khối 10',
    title: 'Nền tảng & Khám phá',
    desc: 'Làm quen các quy luật kinh tế cơ bản, ngân sách, tín dụng và hệ thống pháp luật Việt Nam.',
    pose: 'reading',
    tags: [
      { label: 'Chủ thể kinh tế', dot: 'blue' },
      { label: 'Ngân sách & Thuế', dot: 'green' },
      { label: 'Hiến pháp 2013', dot: 'amber' },
    ],
  },
  {
    grade: 11,
    badge: 'Khối 11',
    title: 'Phát triển tư duy',
    desc: 'Đi sâu vào cạnh tranh, cung cầu, lạm phát, thất nghiệp và các quyền bình đẳng của công dân.',
    pose: 'search',
    tags: [
      { label: 'Cung – Cầu & Giá cả', dot: 'blue' },
      { label: 'Lạm phát & Việc làm', dot: 'green' },
      { label: 'Quyền dân chủ', dot: 'amber' },
    ],
  },
  {
    grade: 12,
    badge: 'Khối 12',
    title: 'Ôn tập & Bứt phá',
    desc: 'Tổng ôn chuyên đề trọng tâm, rèn phản xạ câu hỏi Đúng – Sai và bộ đề thi thử THPT Quốc gia.',
    pose: 'celebrating',
    tags: [
      { label: 'Tăng trưởng & HDI', dot: 'red' },
      { label: 'Hội nhập & An sinh', dot: 'green' },
      { label: 'Pháp luật quốc tế', dot: 'blue' },
    ],
  },
]

export const METHOD_LAYERS = [
  {
    num: '01',
    title: 'Hệ thống hoá kiến thức khoa học',
    badge: 'Mindmap & Core',
    pose: 'reading',
    desc: 'Chia nhỏ toàn bộ SGK Giáo dục Kinh tế & Pháp luật lớp 10–12 theo chương, bài và sơ đồ tư duy trực quan để nhìn là nhớ.',
    points: ['Tóm tắt trọng tâm trong 3 phút', 'Phân biệt nhanh thuật ngữ dễ nhầm'],
  },
  {
    num: '02',
    title: 'Luyện tập thích ứng & Chấm tức thì',
    badge: 'Smart Practice',
    pose: 'laptop',
    desc: 'Thực hành đa dạng từ trắc nghiệm nhiều lựa chọn đến câu hỏi Đúng – Sai theo cấu trúc mới, phản hồi đúng/sai ngay lập tức.',
    points: ['Theo dõi điểm số từng chuyên đề', 'Gợi ý mẹo xử lý tình huống'],
  },
  {
    num: '03',
    title: 'Kết nối thực tiễn & Đời sống',
    badge: 'Real Context',
    pose: 'checklist',
    desc: 'Liên kết bài học với tin tức kinh tế, chính sách xã hội và tình huống pháp luật thực tế để học đi đôi với hành.',
    points: ['Tình huống thời sự chọn lọc', 'Phát triển tư duy công dân số'],
  },
]

export const FAQ_ITEMS = [
  {
    q: 'KTEA Learning Hub gồm những chuyên mục nào?',
    a: 'KTEA gồm 12 chuyên mục hoàn chỉnh: Trang chủ, Thư viện SGK, Hệ thống kiến thức, Sơ đồ tư duy, Bí quyết làm bài, Ngân hàng đề, Luyện tập trực tuyến, Góc HSG, Kiến thức thực tiễn, Từ điển KTPL, Kho tài liệu chia sẻ và Giới thiệu – Liên hệ.',
  },
  {
    q: 'Nội dung học tập trên KTEA có miễn phí không?',
    a: 'Hoàn toàn miễn phí. Học sinh THPT và giáo viên có thể tra cứu kiến thức, sơ đồ tư duy, từ điển và làm bài luyện tập trực tuyến không giới hạn.',
  },
  {
    q: 'KTEA có bám sát cấu trúc đề thi THPT GDPT 2018 mới nhất không?',
    a: 'Có. Toàn bộ kiến thức Khối 10, 11, 12 cùng dạng câu hỏi trắc nghiệm 4 lựa chọn, câu hỏi Đúng – Sai 4 mệnh đề và tình huống vận dụng đều bám sát chuẩn GDPT 2018.',
  },
  {
    q: 'Sử dụng KTEA trên điện thoại có tiện không?',
    a: 'Rất tiện! Giao diện di động có thanh điều hướng dưới màn hình (Trang chủ, Kiến thức, Sơ đồ, Luyện tập, 12 Mục) giúp bạn học và làm quiz mượt mà bằng một tay.',
  },
  {
    q: 'Mình có thể đóng góp tài liệu hoặc đề thi vào KTEA không?',
    a: 'Có! Bạn vào mục “Giới thiệu – Liên hệ” trên thanh menu để gửi góp ý hoặc chia sẻ phiếu học tập, sơ đồ tư duy và đề ôn tập cho cộng đồng.',
  },
]

export const FOOTER_MASCOTS = [
  { pose: 'reading', name: 'Cú Ham Học', bubble: 'Đọc kỹ trọng tâm trước nhé!' },
  { pose: 'search', name: 'Cú Thám Tử', bubble: 'Soi kỹ từng câu hỏi nào!' },
  { pose: 'love', name: 'Cú Yêu KTPL', bubble: 'Học vui mỗi ngày!' },
  { pose: 'checklist', name: 'Cú Chăm Chỉ', bubble: 'Hoàn thành mục tiêu hôm nay!' },
  { pose: 'cheering', name: 'Cú Năng Lượng', bubble: 'Bứt phá điểm 9+ thôi!' },
  { pose: 'sleeping', name: 'Cú Thư Giãn', bubble: 'Nghỉ 5 phút rồi học tiếp Zzz...' },
]

// ==================== DỮ LIỆU CHUYÊN SÂU CHO TỪNG TAB ====================

export const SGK_LIBRARY = [
  {
    id: 'sgk10',
    grade: 10,
    title: 'SGK Giáo dục Kinh tế & Pháp luật 10',
    series: 'Kết nối tri thức • Chân trời sáng tạo • Cánh diều',
    chapters: 9,
    lessons: 21,
    goal: 'Hiểu nền kinh tế thị trường, ngân sách – thuế – tín dụng và khung Hiến pháp Việt Nam.',
    modules: [
      { name: 'Phần Kinh tế học (Chủ đề 1–5)', detail: 'Hoạt động kinh tế, 4 chủ thể, thị trường & cơ chế thị trường, ngân sách nhà nước, thuế, sản xuất kinh doanh & tín dụng.' },
      { name: 'Phần Pháp luật (Chủ đề 6–9)', detail: 'Hệ thống chính trị CHXHCN Việt Nam, Hiến pháp 2013, hệ thống pháp luật & các hình thức thực hiện pháp luật.' },
    ],
  },
  {
    id: 'sgk11',
    grade: 11,
    title: 'SGK Giáo dục Kinh tế & Pháp luật 11',
    series: 'Kết nối tri thức • Chân trời sáng tạo • Cánh diều',
    chapters: 8,
    lessons: 20,
    goal: 'Phân tích cơ chế cạnh tranh, cung – cầu, lạm phát – thất nghiệp và quyền bình đẳng, quyền dân chủ công dân.',
    modules: [
      { name: 'Phần Kinh tế học (Chủ đề 1–4)', detail: 'Cạnh tranh trong kinh tế, Cung – Cầu & giá cả, Lạm phát & Thất nghiệp, Thị trường lao động, Ý tưởng & Đạo đức kinh doanh.' },
      { name: 'Phần Pháp luật (Chủ đề 5–8)', detail: 'Quyền bình đẳng của công dân (dân tộc, tôn giáo, nam nữ, lao động), quyền bầu cử – ứng cử – khiếu nại – tố cáo.' },
    ],
  },
  {
    id: 'sgk12',
    grade: 12,
    title: 'SGK Giáo dục Kinh tế & Pháp luật 12',
    series: 'Trọng tâm ôn thi Tốt nghiệp THPT 2026',
    chapters: 8,
    lessons: 18,
    goal: 'Làm chủ chỉ tiêu tăng trưởng – phát triển, hội nhập quốc tế, an sinh xã hội, trách nhiệm doanh nghiệp và pháp luật quốc tế.',
    modules: [
      { name: 'Phần Kinh tế học (Chủ đề 1–5)', detail: 'Tăng trưởng & phát triển kinh tế (GDP, GNI, HDI), Hội nhập kinh tế quốc tế, Bảo hiểm & An sinh xã hội, Lập kế hoạch kinh doanh, Trách nhiệm xã hội doanh nghiệp.' },
      { name: 'Phần Pháp luật (Chủ đề 6–8)', detail: 'Quyền & nghĩa vụ công dân trong kinh doanh, nộp thuế, bảo vệ môi trường, sở hữu trí tuệ và Pháp luật quốc tế.' },
    ],
  },
]

export const KNOWLEDGE_LESSONS = [
  {
    id: 'k1',
    grade: 10,
    domain: 'Kinh tế',
    title: '4 Chủ thể của nền kinh tế & Cơ chế thị trường',
    concept: 'Nền kinh tế vận hành thông qua sự tương tác của 4 chủ thể chính: Chủ thể sản xuất, Chủ thể tiêu dùng, Chủ thể trung gian và Chủ thể nhà nước.',
    keyPoints: [
      'Chủ thể sản xuất: sử dụng yếu tố đầu vào tạo ra hàng hoá/dịch vụ, tối đa hoá lợi nhuận gắn với trách nhiệm xã hội.',
      'Chủ thể tiêu dùng: định hướng sản xuất thông qua nhu cầu và khả năng thanh toán.',
      'Chủ thể trung gian (ngân hàng, thương nhân, môi giới): kết nối người mua – người bán, giảm chi phí giao dịch.',
      'Chủ thể nhà nước: quản lý vĩ mô, điều tiết bằng pháp luật, thuế, chi tiêu công và đảm bảo công bằng xã hội.',
    ],
    example: 'Sàn thương mại điện tử và ngân hàng số đóng vai trò chủ thể trung gian giúp nhà vườn bán nông sản thẳng tới người tiêu dùng cả nước.',
    trap: 'Hay nhầm: “Chủ thể trung gian không trực tiếp sản xuất nên không tạo giá trị” -> SAI, trung gian giúp lưu thông hàng hoá thông suốt và tiết kiệm chi phí xã hội.',
  },
  {
    id: 'k2',
    grade: 10,
    domain: 'Kinh tế',
    title: 'Ngân sách nhà nước & Phân loại Thuế',
    concept: 'Ngân sách nhà nước là toàn bộ các khoản thu, chi của Nhà nước được dự toán và thực hiện trong 1 năm để thực hiện các chức năng, nhiệm vụ của Nhà nước.',
    keyPoints: [
      'Thuế là khoản nộp ngân sách mang tính BẮT BUỘC, không hoàn trả trực tiếp (khác với phí/lệ phí).',
      'Thuế trực thu: người nộp thuế đồng thời là người chịu thuế (Thuế TNCN, Thuế TNDN).',
      'Thuế gián thu: cộng vào giá bán hàng hoá/dịch vụ, người tiêu dùng cuối cùng là người chịu thuế (VAT, Thuế TTĐB, Thuế bảo vệ môi trường).',
    ],
    example: 'Khi bạn mua một ly trà sữa có giá đã bao gồm 8–10% VAT, bạn chính là người chịu thuế gián thu.',
    trap: 'Hay nhầm: Thuế giá trị gia tăng (VAT) do cửa hàng nộp lên cơ quan thuế nên gọi là thuế trực thu -> SAI, đó là thuế gián thu vì gánh nặng thuế chuyển sang người mua.',
  },
  {
    id: 'k3',
    grade: 10,
    domain: 'Pháp luật',
    title: 'Hiến pháp 2013 & Hệ thống văn bản pháp luật',
    concept: 'Hiến pháp là đạo luật gốc, có hiệu lực pháp lý cao nhất do Quốc hội ban hành; mọi văn bản khác không được trái với Hiến pháp.',
    keyPoints: [
      'Thứ bậc hiệu lực: Hiến pháp → Bộ luật/Luật (Quốc hội) → Nghị định (Chính phủ) → Thông tư (Bộ trưởng).',
      'Thủ tục sửa đổi Hiến pháp đặc biệt chặt chẽ: cần ít nhất 2/3 tổng số đại biểu Quốc hội biểu quyết tán thành.',
      'Việt Nam đã ban hành 5 bản Hiến pháp: 1946, 1959, 1980, 1992 và 2013.',
    ],
    example: 'Nghị định xử phạt vi phạm giao thông của Chính phủ phải căn cứ và không được mâu thuẫn với Luật Trật tự, an toàn giao thông đường bộ.',
    trap: 'Hay nhầm: Chính phủ có quyền ban hành Luật -> SAI, chỉ Quốc hội mới có quyền lập hiến và lập pháp (ban hành Hiến pháp và Luật).',
  },
  {
    id: 'k4',
    grade: 11,
    domain: 'Kinh tế',
    title: 'Quy luật Cung – Cầu & Cân bằng thị trường',
    concept: 'Cung và Cầu tác động lẫn nhau, quyết định giá cả và sản lượng hàng hoá giao dịch trên thị trường.',
    keyPoints: [
      'Quy luật Cầu: Giá tăng → Lượng cầu giảm (tỷ lệ nghịch, khi các yếu tố khác không đổi).',
      'Quy luật Cung: Giá tăng → Lượng cung tăng (tỷ lệ thuận, vì lợi nhuận kỳ vọng cao hơn).',
      'Cung < Cầu (khan hiếm) → Giá tăng; Cung > Cầu (dư thừa) → Giá giảm; Cung = Cầu → Giá cân bằng.',
    ],
    example: 'Khi giá xăng tăng cao kéo dài, lượng cầu đối với xe máy điện và phương tiện công cộng tăng lên rõ rệt (hàng hoá thay thế).',
    trap: 'Hay nhầm: Thu nhập người dân tăng làm đường cầu dịch chuyển hay trượt dọc? -> Dịch chuyển cả đường cầu sang phải, không phải chỉ thay đổi theo giá.',
  },
  {
    id: 'k5',
    grade: 11,
    domain: 'Kinh tế',
    title: 'Lạm phát & Thất nghiệp trong nền kinh tế',
    concept: 'Lạm phát là sự tăng mức giá chung liên tục làm đồng tiền mất giá; Thất nghiệp là tình trạng người trong độ tuổi lao động có khả năng, nhu cầu làm việc nhưng chưa tìm được việc.',
    keyPoints: [
      'Phân loại lạm phát: Vừa phải (< 10%/năm), Phi mã (10% – dưới 1000%), Siêu lạm phát (> 1000%).',
      'Nguyên nhân lạm phát: Cầu kéo (tổng cầu vượt cung), Chi phí đẩy (giá nguyên liệu, tiền lương tăng), hoặc cung tiền quá mức.',
      'Thất nghiệp gồm: Thất nghiệp tự nguyện, không tự nguyện; Thất nghiệp tạm thời, cơ cấu, chu kỳ.',
    ],
    example: 'Khi doanh nghiệp chuyển sang tự động hoá khiến lao động phổ thông mất việc do chưa kịp đào tạo kỹ năng mới — đó là thất nghiệp cơ cấu.',
    trap: 'Hay nhầm: Lạm phát vừa phải (2–4%) luôn có hại -> SAI, mức lạm phát thấp ổn định giúp kích thích doanh nghiệp đầu tư mở rộng sản xuất.',
  },
  {
    id: 'k6',
    grade: 11,
    domain: 'Pháp luật',
    title: 'Quyền bình đẳng & Quyền dân chủ của công dân',
    concept: 'Công dân Việt Nam bình đẳng về quyền, nghĩa vụ và trách nhiệm pháp lý; đồng thời trực tiếp hoặc gián tiếp tham gia quản lý nhà nước và xã hội.',
    keyPoints: [
      'Bình đẳng về trách nhiệm pháp lý: mọi hành vi vi phạm đều bị xử lý theo pháp luật, không có ngoại lệ.',
      'Quyền bầu cử (đủ 18 tuổi trở lên) và ứng cử (đủ 21 tuổi trở lên) theo nguyên tắc phổ thông, bình đẳng, trực tiếp, bỏ phiếu kín.',
      'Phân biệt Khiếu nại (bảo vệ quyền lợi chính mình bị xâm phạm) vs Tố cáo (báo hành vi vi phạm pháp luật gây thiệt hại chung).',
    ],
    example: 'Người dân gửi đơn đề nghị cơ quan có thẩm quyền xem xét lại quyết định thu hồi đất chưa đúng quy định đối với gia đình mình là thực hiện quyền KHIẾU NẠI.',
    trap: 'Hay nhầm: Nhờ người thân đi bỏ phiếu hộ khi bận công tác -> VI PHẠM nguyên tắc bầu cử TRỰC TIẾP.',
  },
  {
    id: 'k7',
    grade: 12,
    domain: 'Kinh tế',
    title: 'Tăng trưởng kinh tế & Phát triển bền vững',
    concept: 'Tăng trưởng phản ánh sự tăng quy mô sản lượng (lượng), còn Phát triển kinh tế bao gồm cả chuyển dịch cơ cấu hợp lý và tiến bộ xã hội, môi trường (chất).',
    keyPoints: [
      'GDP (Tổng sản phẩm trong nước): tính mọi giá trị cuối cùng tạo ra TRONG LÃNH THỔ Việt Nam (gồm cả doanh nghiệp FDI).',
      'GNI (Tổng thu nhập quốc gia): = GDP + Thu nhập ròng từ nước ngoài (tính theo QUỐC TỊCH công dân).',
      'Phát triển con người đo bằng HDI gồm 3 trụ cột: Sức khoẻ (tuổi thọ), Tri thức (giáo dục) và Thu nhập (GNI/người).',
    ],
    example: 'Thu nhập của kỹ sư Việt Nam làm việc ngắn hạn tại Nhật Bản gửi về tính vào GNI của Việt Nam, nhưng tính vào GDP của Nhật Bản.',
    trap: 'Hay nhầm: GDP luôn lớn hơn GNI -> SAI, nếu thu nhập công dân nước đó ở nước ngoài lớn hơn phần chuyển ra nước ngoài thì GNI > GDP.',
  },
  {
    id: 'k8',
    grade: 12,
    domain: 'Kinh tế',
    title: 'Hội nhập kinh tế quốc tế & An sinh xã hội',
    concept: 'Hội nhập giúp mở rộng thị trường, thu hút vốn – công nghệ; đi đôi với củng cố mạng lưới An sinh xã hội để bảo vệ nhóm yếu thế.',
    keyPoints: [
      '3 cấp độ hội nhập: Song phương (2 quốc gia) → Khu vực (ASEAN, EU) → Toàn cầu (WTO).',
      'Việt Nam tham gia nhiều FTA thế hệ mới như CPTPP, EVFTA, RCEP giúp giảm thuế xuất nhập khẩu.',
      '4 trụ cột An sinh xã hội: Việc làm – Bảo hiểm (BHXH, BHYT, BHTN) – Trợ giúp xã hội – Dịch vụ xã hội cơ bản.',
    ],
    example: 'Nhờ hiệp định EVFTA, nhiều mặt hàng nông sản, dệt may Việt Nam được hưởng lộ trình cắt giảm thuế về 0% khi vào thị trường châu Âu.',
    trap: 'Hay nhầm: BHYT là một nhánh của BHXH -> SAI, Bảo hiểm y tế (BHYT) và Bảo hiểm xã hội (BHXH) là hai loại hình bảo hiểm độc lập trong hệ thống an sinh.',
  },
  {
    id: 'k9',
    grade: 12,
    domain: 'Pháp luật',
    title: 'Sở hữu trí tuệ, Môi trường & Pháp luật quốc tế',
    concept: 'Công dân và doanh nghiệp có nghĩa vụ tôn trọng quyền sở hữu trí tuệ, bảo vệ môi trường và tuân thủ các nguyên tắc cơ bản của pháp luật quốc tế.',
    keyPoints: [
      'Quyền sở hữu trí tuệ gồm: Quyền tác giả (văn học, nghệ thuật, phần mềm) và Quyền sở hữu công nghiệp (sáng chế, nhãn hiệu, chỉ dẫn địa lý).',
      'Trách nhiệm xã hội của doanh nghiệp (CSR): Kinh tế – Pháp lý – Đạo đức – Từ thiện/Cộng đồng.',
      'Pháp luật quốc tế dựa trên bình đẳng chủ quyền, không can thiệp công việc nội bộ, giải quyết tranh chấp bằng biện pháp hoà bình.',
    ],
    example: 'Đăng ký bảo hộ chỉ dẫn địa lý cho “Nước mắm Phú Quốc” hay “Vải thiều Lục Ngạn” giúp chống hàng giả và nâng cao giá trị xuất khẩu.',
    trap: 'Hay nhầm: Nhãn hiệu và Chỉ dẫn địa lý thuộc Quyền tác giả -> SAI, chúng thuộc Quyền sở hữu công nghiệp.',
  },
]

export const MINDMAPS = [
  {
    id: 'mm1',
    title: 'Cơ chế thị trường: Cung – Cầu – Giá cả',
    grade: 'Khối 11',
    takeaway: 'Giá cả thị trường là tín hiệu trung tâm điều tiết sản xuất và tiêu dùng thông qua quan hệ Cung – Cầu.',
    branches: [
      { name: 'Cầu (Demand)', color: '#2563EB', items: ['Khả năng + Sẵn sàng thanh toán', 'Tỷ lệ nghịch với Giá cả', 'Chịu ảnh hưởng thu nhập, thị hiếu'] },
      { name: 'Cung (Supply)', color: '#0284C7', items: ['Khối lượng hàng hoá đưa ra bán', 'Tỷ lệ thuận với Giá cả', 'Phụ thuộc chi phí sản xuất, công nghệ'] },
      { name: 'Quan hệ Cung – Cầu', color: '#16A34A', items: ['Cung > Cầu → Giá giảm', 'Cung < Cầu → Giá tăng', 'Cung = Cầu → Giá cân bằng'] },
      { name: 'Vận dụng thực tế', color: '#D97706', items: ['Nhà nước bình ổn giá thiết yếu', 'Doanh nghiệp điều chỉnh sản lượng', 'Người mua chọn thời điểm hợp lý'] },
    ],
  },
  {
    id: 'mm2',
    title: 'Hệ thống Pháp luật & Thực hiện Pháp luật',
    grade: 'Khối 10–12',
    takeaway: 'Phân biệt chính xác 4 hình thức thực hiện pháp luật và 4 loại trách nhiệm pháp lý là chìa khoá đạt điểm tuyệt đối.',
    branches: [
      { name: 'Đặc trưng pháp luật', color: '#1D4ED8', items: ['Tính quy phạm phổ biến', 'Tính quyền lực, bắt buộc chung', 'Tính xác định chặt chẽ về hình thức'] },
      { name: 'Thứ bậc văn bản', color: '#7C3AED', items: ['Cao nhất: Hiến pháp', 'Luật, Bộ luật (Quốc hội)', 'Nghị định (Chính phủ), Thông tư (Bộ)'] },
      { name: '4 Hình thức thực hiện', color: '#16A34A', items: ['Sử dụng (làm điều được phép)', 'Thi hành (chủ động làm nghĩa vụ)', 'Tuân thủ (không làm điều cấm)', 'Áp dụng (cơ quan có thẩm quyền)'] },
      { name: 'Vi phạm & Trách nhiệm', color: '#EF4444', items: ['Hình sự • Hành chính', 'Dân sự • Kỷ luật', 'Độ tuổi chịu trách nhiệm pháp lý'] },
    ],
  },
  {
    id: 'mm3',
    title: 'Tăng trưởng, Phát triển & Hội nhập QT',
    grade: 'Khối 12',
    takeaway: 'Tăng trưởng kinh tế là điều kiện cần; tiến bộ xã hội, bảo vệ môi trường và hội nhập chủ động là điều kiện đủ.',
    branches: [
      { name: 'Chỉ tiêu Tăng trưởng', color: '#2563EB', items: ['GDP (lãnh thổ) & GNI (quốc tịch)', 'GDP/người & GNI/người', 'Tốc độ tăng trưởng hàng năm (%)'] },
      { name: 'Phát triển bền vững', color: '#16A34A', items: ['Tăng trưởng kinh tế ổn định', 'Chỉ số phát triển con người (HDI)', 'Bảo vệ tài nguyên, môi trường'] },
      { name: '3 Cấp độ hội nhập', color: '#0284C7', items: ['Song phương • Khu vực • Toàn cầu', 'WTO, ASEAN, CPTPP, EVFTA', 'Mở rộng thị trường & chuyển giao công nghệ'] },
      { name: 'An sinh & Thách thức', color: '#D97706', items: ['4 trụ cột an sinh xã hội', 'Cạnh tranh gay gắt hơn', 'Nâng cao chất lượng nhân lực số'] },
    ],
  },
  {
    id: 'mm4',
    title: 'Lạm phát, Thất nghiệp & Ngân sách',
    grade: 'Khối 10–11',
    takeaway: 'Nhà nước điều phối chính sách tài khoá (thuế, chi tiêu) và tiền tệ (lãi suất) để giữ lạm phát thấp và việc làm ổn định.',
    branches: [
      { name: 'Mức độ Lạm phát', color: '#EF4444', items: ['Vừa phải (< 10%/năm)', 'Phi mã (10% – < 1000%/năm)', 'Siêu lạm phát (≥ 1000%/năm)'] },
      { name: 'Nguyên nhân Lạm phát', color: '#D97706', items: ['Cầu kéo (chi tiêu tăng mạnh)', 'Chi phí đẩy (giá đầu vào tăng)', 'Cung tiền tăng quá mức'] },
      { name: 'Phân loại Thất nghiệp', color: '#2563EB', items: ['Tạm thời (chuyển việc)', 'Cơ cấu (lệch kỹ năng/công nghệ)', 'Chu kỳ (suy thoái kinh tế)'] },
      { name: 'Vai trò Thuế & NSNN', color: '#16A34A', items: ['Thuế trực thu vs Gián thu', 'Ổn định kinh tế vĩ mô', 'Đầu tư hạ tầng & an sinh'] },
    ],
  },
]

export const EXAM_TIPS = [
  {
    id: 'mcq',
    tab: 'Trắc nghiệm 4 lựa chọn',
    badge: 'Dạng I • 24 câu thi THPT',
    steps: [
      { title: 'Gạch chân từ khoá phủ định & giới hạn', desc: 'Chú ý các từ “KHÔNG”, “ngoại trừ”, “trực tiếp”, “cơ bản nhất” để không chọn nhầm đáp án đúng lý thuyết nhưng sai yêu cầu câu hỏi.' },
      { title: 'Cảnh giác các từ tuyệt đối hoá', desc: 'Phương án chứa “mọi trường hợp”, “duy nhất”, “tuyệt đối không” thường là bẫy gây nhiễu trong đề KTPL.' },
      { title: 'Khoanh vùng đúng chủ thể & hành vi', desc: 'Xác định nhanh chủ thể trong đề là Công dân, Doanh nghiệp, Quốc hội hay Chính phủ để đối chiếu đúng thẩm quyền.' },
    ],
    trap: 'Ví dụ bẫy kinh điển: Nhầm giữa “Tuân thủ pháp luật” (kiềm chế không làm điều cấm) và “Thi hành pháp luật” (chủ động làm nghĩa vụ bắt buộc).',
    drill: {
      q: 'Nhận diện nhanh: “Anh M chủ động đội mũ bảo hiểm khi lái xe máy” thuộc hình thức thực hiện pháp luật nào?',
      options: ['Tuân thủ pháp luật', 'Thi hành pháp luật', 'Sử dụng pháp luật'],
      correct: 1,
      why: 'Đội mũ bảo hiểm là NGHĨA VỤ bắt buộc phải làm -> Thi hành pháp luật (khác với “không vượt đèn đỏ” là kiềm chế không làm điều cấm -> Tuân thủ).',
    },
  },
  {
    id: 'tf',
    tab: 'Câu hỏi Đúng – Sai (GDPT 2018)',
    badge: 'Dạng II • 4 câu × 4 ý',
    steps: [
      { title: 'Đọc độc lập từng mệnh đề a, b, c, d', desc: 'Mỗi ý đúng/sai phải đối chiếu trực tiếp với ngữ liệu tình huống đã cho, không suy diễn vượt quá dữ kiện.' },
      { title: 'Kiểm tra tính hai vế trong câu ghép', desc: 'Nếu vế trước đúng nhưng vế sau sai bản chất pháp lý hoặc sai tên quyền thì cả mệnh đề đó là SAI.' },
      { title: 'Soi đơn vị & chiều hướng số liệu', desc: 'Khi đề cho bảng GDP/HDI/lạm phát, phân biệt kỹ “tốc độ tăng (%)” với “giá trị tuyệt đối (tỷ đồng)”.' },
    ],
    trap: 'Mẹo ghi điểm tối đa: Không bỏ trống bất kỳ ý nào trong 4 ý a, b, c, d vì thang điểm tính lũy tiến (1 ý 0.1đ, 2 ý 0.25đ, 3 ý 0.5đ, 4 ý 1.0đ).',
    drill: {
      q: 'Mệnh đề: “Thuế giá trị gia tăng (VAT) là thuế trực thu vì doanh nghiệp trực tiếp kê khai nộp cho Nhà nước.” Đúng hay Sai?',
      options: ['Đúng', 'Sai'],
      correct: 1,
      why: 'SAI! Doanh nghiệp chỉ thu hộ và kê khai, còn người chịu gánh nặng thuế cuối cùng qua giá hàng hoá là người tiêu dùng -> Thuế gián thu.',
    },
  },
  {
    id: 'case',
    tab: 'Xử lý tình huống thực tiễn',
    badge: 'Dạng III • Vận dụng cao',
    steps: [
      { title: 'Tách 3 yếu tố: Chủ thể – Hành vi – Hậu quả', desc: 'Tóm tắt nhanh ai làm gì, xâm phạm quan hệ nào (dân sự, hành chính, hình sự hay kỷ luật).' },
      { title: 'Đối chiếu độ tuổi & lỗi', desc: 'Kiểm tra mốc độ tuổi (dưới 14, từ 14–16, từ 16–18, đủ 18+) và lỗi cố ý hay vô ý trước khi kết luận.' },
      { title: 'Phân biệt trách nhiệm pháp lý song song', desc: 'Một hành vi vi phạm hành chính gây thiệt hại tài sản vẫn có thể phải bồi thường dân sự song song.' },
    ],
    trap: 'Lưu ý: Bồi thường thiệt hại tài sản/sức khoẻ thuộc Trách nhiệm Dân sự, không phải Phạt hành chính.',
    drill: {
      q: 'Anh T lái xe vượt đèn đỏ đâm hỏng hàng rào công cộng. Anh T có thể phải chịu những trách nhiệm pháp lý nào?',
      options: ['Chỉ xử phạt hành chính', 'Xử phạt hành chính và Bồi thường dân sự'],
      correct: 1,
      why: 'Vượt đèn đỏ bị phạt Hành chính; làm hỏng tài sản công cộng phải bồi thường thiệt hại thuộc trách nhiệm Dân sự.',
    },
  },
]

export const EXAM_BANK = [
  { id: 'e1', grade: 10, type: 'Giữa kỳ I', title: 'Đề ôn tập KTPL 10 — Kinh tế & Chủ thể thị trường', time: '45 phút', count: 28, level: 'Cơ bản', topic: 'Kinh tế', answerHint: 'Trọng tâm: 4 chủ thể kinh tế (Sản xuất, Tiêu dùng, Trung gian, Nhà nước), cơ chế thị trường & Thuế.' },
  { id: 'e2', grade: 11, type: 'Cuối kỳ I', title: 'Đề kiểm tra KTPL 11 — Cung cầu, Lạm phát & Cạnh tranh', time: '45 phút', count: 32, level: 'Vận dụng', topic: 'Kinh tế', answerHint: 'Trọng tâm: Chuyển dịch đường cung – cầu, phân loại lạm phát vừa phải / phi mã / siêu lạm phát và thất nghiệp cơ cấu.' },
  { id: 'e3', grade: 11, type: '15 phút', title: 'Đề nhanh KTPL 11 — Quyền bình đẳng & Quyền dân chủ', time: '15 phút', count: 15, level: 'Cơ bản', topic: 'Pháp luật', answerHint: 'Trọng tâm: Bình đẳng trước pháp luật, nguyên tắc bầu cử trực tiếp – bỏ phiếu kín và phân biệt khiếu nại vs tố cáo.' },
  { id: 'e4', grade: 12, type: 'Thi thử THPT', title: 'Đề thi thử chuẩn cấu trúc mới 2026 — Đề số 01', time: '50 phút', count: 28, level: 'Tổng hợp', topic: 'Tổng hợp', answerHint: 'Gồm 24 câu trắc nghiệm 4 lựa chọn + 4 câu Đúng – Sai bám sát đề minh họa mới GDPT 2018.' },
  { id: 'e5', grade: 12, type: 'Thi thử THPT', title: 'Đề chuyên đề Hội nhập kinh tế & An sinh xã hội', time: '45 phút', count: 24, level: 'Vận dụng cao', topic: 'Tổng hợp', answerHint: 'Phân tích bảng số liệu GDP/GNI/HDI, các cấp độ hội nhập quốc tế (FTA, WTO) và 4 trụ cột an sinh xã hội.' },
  { id: 'e6', grade: 10, type: 'Cuối kỳ II', title: 'Đề ôn tập KTPL 10 — Hiến pháp & Thực hiện pháp luật', time: '45 phút', count: 30, level: 'Cơ bản', topic: 'Pháp luật', answerHint: 'Trọng tâm: Hiệu lực pháp lý tối cao của Hiến pháp 2013 và phân biệt 4 hình thức thực hiện pháp luật.' },
]

export const QUIZ = [
  {
    topic: 'Pháp luật',
    q: 'Văn bản nào là luật cơ bản, có hiệu lực pháp lí cao nhất ở Việt Nam?',
    a: ['Bộ luật Dân sự', 'Hiến pháp', 'Nghị định', 'Thông tư'],
    c: 1,
    exp: 'Hiến pháp là đạo luật cơ bản có hiệu lực pháp lí cao nhất do Quốc hội ban hành; mọi văn bản khác không được trái Hiến pháp.',
  },
  {
    topic: 'Kinh tế',
    q: 'Khi các yếu tố khác không đổi, giá một hàng hoá tăng thì lượng cầu thường:',
    a: ['Tăng', 'Không đổi', 'Giảm', 'Bằng lượng cung'],
    c: 2,
    exp: 'Theo quy luật cầu, khi các yếu tố khác không đổi, giá tăng làm người tiêu dùng giảm lượng mua (lượng cầu giảm).',
  },
  {
    topic: 'Kinh tế',
    q: 'Chỉ tiêu nào đo tổng giá trị hàng hoá, dịch vụ cuối cùng sản xuất ra trong phạm vi lãnh thổ quốc gia?',
    a: ['GDP (Tổng sản phẩm trong nước)', 'GNI (Tổng thu nhập quốc gia)', 'CPI (Chỉ số giá tiêu dùng)', 'HDI (Chỉ số phát triển con người)'],
    c: 0,
    exp: 'GDP tính theo phạm vi LÃNH THỔ quốc gia, còn GNI tính theo QUỐC TỊCH công dân quốc gia đó.',
  },
  {
    topic: 'Pháp luật',
    q: 'Công dân chủ động thực hiện nghĩa vụ đóng thuế theo quy định là hình thức thực hiện pháp luật nào?',
    a: ['Sử dụng pháp luật', 'Thi hành pháp luật', 'Tuân thủ pháp luật', 'Áp dụng pháp luật'],
    c: 1,
    exp: 'Thi hành pháp luật là việc cá nhân, tổ chức chủ động thực hiện những nghĩa vụ mà pháp luật quy định phải làm.',
  },
  {
    topic: 'Kinh tế',
    q: 'Khi người lao động mất việc do doanh nghiệp áp dụng công nghệ mới đòi hỏi trình độ cao hơn, đó là:',
    a: ['Thất nghiệp tự nguyện', 'Thất nghiệp cơ cấu', 'Thất nghiệp tạm thời', 'Giảm phát'],
    c: 1,
    exp: 'Thất nghiệp cơ cấu phát sinh do sự mất cân đối cung – cầu lao động giữa các ngành nghề hoặc thay đổi cơ cấu công nghệ.',
  },
  {
    topic: 'Pháp luật',
    q: 'Mọi công dân dù ở cương vị nào nếu vi phạm pháp luật đều bị xử lý theo quy định thể hiện quyền bình đẳng nào?',
    a: ['Bình đẳng về thu nhập', 'Bình đẳng về trách nhiệm pháp lý', 'Bình đẳng trong kinh doanh', 'Bình đẳng trong lao động'],
    c: 1,
    exp: 'Bình đẳng về trách nhiệm pháp lý nghĩa là bất kỳ ai vi phạm pháp luật đều phải chịu trách nhiệm tương xứng, không có đặc quyền.',
  },
  {
    topic: 'Kinh tế',
    q: 'Loại thuế nào sau đây là thuế gián thu (cộng vào giá bán hàng hoá, dịch vụ)?',
    a: ['Thuế thu nhập cá nhân', 'Thuế thu nhập doanh nghiệp', 'Thuế giá trị gia tăng (VAT)', 'Thuế sử dụng đất phi nông nghiệp'],
    c: 2,
    exp: 'Thuế giá trị gia tăng (VAT) là thuế gián thu: doanh nghiệp thu hộ vào giá bán và người tiêu dùng cuối cùng là người chịu thuế.',
  },
  {
    topic: 'Pháp luật',
    q: 'Công dân phát hiện cán bộ có hành vi tham nhũng và báo tin lên cơ quan chức năng là thực hiện quyền:',
    a: ['Khiếu nại', 'Tố cáo', 'Trưng cầu ý dân', 'Bầu cử'],
    c: 1,
    exp: 'Tố cáo là việc báo cho cơ quan có thẩm quyền biết về hành vi vi phạm pháp luật gây thiệt hại đến lợi ích Nhà nước, tổ chức hoặc công dân.',
  },
  {
    topic: 'Kinh tế',
    q: 'Chỉ số phát triển con người (HDI) được tổng hợp từ 3 yếu tố cơ bản nào?',
    a: ['GDP, Xuất khẩu, Lạm phát', 'Sức khoẻ, Giáo dục, Thu nhập', 'Thuế, Tín dụng, Ngân sách', 'Dân số, Việc làm, Môi trường'],
    c: 1,
    exp: 'HDI đo mức độ phát triển con người dựa trên 3 khía cạnh: Tuổi thọ (Sức khoẻ), Học vấn (Giáo dục) và Mức sống (GNI/người).',
  },
  {
    topic: 'Pháp luật',
    q: 'Văn bản bảo hộ “Chỉ dẫn địa lý” (ví dụ: Vải thiều Lục Ngạn, Nước mắm Phú Quốc) thuộc nhóm quyền nào?',
    a: ['Quyền tác giả', 'Quyền sở hữu công nghiệp', 'Quyền nhân thân', 'Quyền khiếu nại'],
    c: 1,
    exp: 'Nhãn hiệu, sáng chế, kiểu dáng công nghiệp và chỉ dẫn địa lý thuộc Quyền sở hữu công nghiệp trong Luật Sở hữu trí tuệ.',
  },
]

export const TRUE_FALSE_SAMPLE = {
  stem: 'Tình huống: Công ty X sản xuất bánh kẹo đầu tư dây chuyền tiết kiệm năng lượng, đóng đầy đủ thuế thu nhập doanh nghiệp và bảo hiểm xã hội cho 120 công nhân; tuy nhiên vẫn sử dụng hình ảnh nhân vật hoạt hình chưa xin phép tác giả để in lên bao bì sản phẩm.',
  statements: [
    { id: 'a', text: 'Công ty X đóng thuế thu nhập doanh nghiệp là thực hiện nghĩa vụ nộp thuế trực thu.', ans: true, exp: 'Đúng — Thuế TNDN đánh trực tiếp vào thu nhập chịu thuế của doanh nghiệp (thuế trực thu).' },
    { id: 'b', text: 'Đầu tư dây chuyền tiết kiệm năng lượng thể hiện trách nhiệm kinh tế và bảo vệ môi trường của doanh nghiệp.', ans: true, exp: 'Đúng — Doanh nghiệp vừa nâng hiệu quả sản xuất vừa giảm tác động xấu tới môi trường.' },
    { id: 'c', text: 'Việc tự ý in hình nhân vật hoạt hình chưa xin phép lên bao bì là xâm phạm quyền sở hữu công nghiệp.', ans: false, exp: 'Sai — Tác phẩm mỹ thuật ứng dụng/nhân vật thuộc QUYỀN TÁC GIẢ, không phải quyền sở hữu công nghiệp.' },
    { id: 'd', text: 'Công ty X đóng bảo hiểm xã hội cho công nhân là thực hiện đúng chính sách an sinh xã hội.', ans: true, exp: 'Đúng — BHXH bắt buộc là trụ cột bảo vệ người lao động trước các rủi ro.' },
  ],
}

export const HSG_TOPICS = [
  {
    id: 'hsg1',
    title: 'Chuyên đề 1: Điều tiết lạm phát & Chính sách tiền tệ – tài khoá',
    level: 'HSG Cấp Tỉnh',
    question: 'Phân tích vì sao khi lạm phát cầu kéo tăng cao kéo dài, Ngân hàng Nhà nước thường áp dụng chính sách tiền tệ thắt chặt kết hợp kiểm soát chi tiêu công?',
    keywords: ['Lạm phát cầu kéo', 'Tổng cầu', 'Lãi suất điều hành', 'Chính sách tài khoá', 'Ổn định vĩ mô'],
    outline: [
      'Cơ sở lý luận: Nêu khái niệm lạm phát cầu kéo (tổng cầu vượt quá năng lực cung ứng của nền kinh tế).',
      'Phân tích cơ chế: Tăng lãi suất điều hành giúp khuyến khích gửi tiết kiệm, hạn chế tín dụng nóng -> giảm tổng cầu; đồng thời thắt chặt chi đầu tư công dàn trải.',
      'Đánh giá hai mặt & giải pháp: Kiểm soát lạm phát nhưng cần duy trì tín dụng ưu đãi cho sản xuất thiết yếu để không làm suy giảm tăng trưởng.',
    ],
  },
  {
    id: 'hsg2',
    title: 'Chuyên đề 2: Xung đột quyền tự do ngôn luận & Trách nhiệm pháp lý trên không gian số',
    level: 'HSG Quốc gia / Olympic',
    question: 'Bình luận giới hạn pháp lý của quyền tự do ngôn luận khi công dân chia sẻ thông tin chưa kiểm chứng gây ảnh hưởng uy tín cá nhân, doanh nghiệp trên mạng xã hội.',
    keywords: ['Hiến pháp 2013', 'Quyền gắn liền nghĩa vụ', 'Xâm phạm nhân phẩm', 'Bồi thường dân sự', 'An ninh mạng'],
    outline: [
      'Cơ sở lý luận: Quyền tự do ngôn luận, tiếp cận thông tin được Hiến pháp 2013 bảo đảm nhưng luôn gắn với nghĩa vụ tôn trọng quyền của người khác.',
      'Phân tích giới hạn: Đăng tin sai sự thật xúc phạm danh dự hoặc gây thiệt hại kinh tế không còn là tự do ngôn luận mà là hành vi vi phạm pháp luật.',
      'Trách nhiệm pháp lý: Có thể bị xử phạt hành chính (Luật An ninh mạng), buộc xin lỗi – bồi thường dân sự hoặc truy cứu hình sự nếu hậu quả nghiêm trọng.',
    ],
  },
  {
    id: 'hsg3',
    title: 'Chuyên đề 3: Chuỗi giá trị toàn cầu & Lợi thế cạnh tranh từ FTA thế hệ mới',
    level: 'Bồi dưỡng chuyên sâu',
    question: 'Doanh nghiệp Việt Nam cần làm gì để nâng cấp vị thế từ gia công thuần tuý lên thiết kế – thương hiệu xanh khi tận dụng ưu đãi EVFTA và CPTPP?',
    keywords: ['Chuỗi giá trị', 'Quy tắc xuất xứ', 'Sở hữu trí tuệ', 'Tiêu chuẩn xanh', 'Hội nhập kinh tế'],
    outline: [
      'Nhận diện thực trạng: Phần gia công lắp ráp thường có giá trị gia tăng thấp hơn khâu R&D và xây dựng thương hiệu.',
      'Giải pháp trọng tâm: Đáp ứng quy tắc xuất xứ nội khối để hưởng thuế 0%, đầu tư công nghệ xanh (ESG) và đăng ký bảo hộ nhãn hiệu, chỉ dẫn địa lý tại thị trường xuất khẩu.',
    ],
  },
  {
    id: 'hsg4',
    title: 'Chuyên đề 4: An sinh xã hội & Già hoá dân số tại Việt Nam',
    level: 'Chuyên đề Lớp 12',
    question: 'Vì sao việc mở rộng độ bao phủ Bảo hiểm xã hội tự nguyện cho lao động phi chính thức có ý nghĩa chiến lược đối với phát triển bền vững?',
    keywords: ['BHXH tự nguyện', 'Lao động phi chính thức', 'An sinh xã hội', 'HDI', 'Phát triển bền vững'],
    outline: [
      'Đặt vấn đề: Tỷ trọng lao động khu vực phi chính thức lớn dễ đối mặt rủi ro thu nhập khi hết tuổi lao động.',
      'Vai trò kép: Vừa bảo đảm lương hưu tuổi già cho người dân, vừa giảm áp lực ngân sách trợ cấp xã hội trong bối cảnh già hoá dân số nhanh.',
    ],
  },
]

export const REAL_CASES = [
  {
    id: 'r1',
    category: 'Tình huống pháp luật',
    tag: 'Giao dịch dân sự • Độ tuổi',
    title: 'Học sinh 16 tuổi tự ý bán xe máy điện đứng tên cha mẹ để đổi điện thoại mới',
    summary: 'Bạn A (16 tuổi) tự mang chiếc xe máy điện trị giá 14 triệu đồng do bố mẹ đứng tên đăng ký đi bán cho cửa hàng xe cũ mà không hỏi ý kiến gia đình.',
    question: 'Theo bạn, giao dịch bán xe máy điện này có hiệu lực pháp lý không?',
    choices: ['Có hiệu lực vì bạn A đã đủ 15 tuổi', 'Không có hiệu lực nếu không có sự đồng ý của cha mẹ'],
    correct: 1,
    analysis: 'Theo Bộ luật Dân sự 2015, người từ đủ 15 tuổi đến chưa đủ 18 tuổi tự mình xác lập giao dịch dân sự, TRỪ giao dịch liên quan đến bất động sản, ĐỘNG SẢN PHẢI ĐĂNG KÝ (như xe máy/xe gắn máy có đăng ký) hoặc tài sản thuộc sở hữu của người khác thì phải có sự đồng ý của người đại diện theo pháp luật.',
    lesson: 'Không tự ý mua bán, cầm cố tài sản có đăng ký quyền sở hữu hoặc thuộc quyền sở hữu của cha mẹ khi chưa được phép.',
  },
  {
    id: 'r2',
    category: 'Tin kinh tế',
    tag: 'Cung – Cầu & Chuỗi giá trị',
    title: 'Vì sao nhiều loại nông sản dễ bị “được mùa mất giá” vào đúng chính vụ?',
    summary: 'Vào tháng thu hoạch rộ, sản lượng trái cây tại nhiều vùng tăng gấp 2–3 lần bình thường nhưng giá bán tại vườn lại giảm sâu.',
    question: 'Yếu tố nào giải thích trực tiếp hiện tượng giá giảm sâu này?',
    choices: ['Đường cung dịch chuyển mạnh sang phải vượt cầu ngắn hạn', 'Do người tiêu dùng giảm hoàn toàn nhu cầu ăn trái cây'],
    correct: 0,
    analysis: 'Khi nguồn cung tăng đột biến trong thời gian ngắn trong khi công suất bảo quản lạnh, chế biến sâu và đầu ra xuất khẩu chưa mở rộng kịp (Cung > Cầu cục bộ), giá cân bằng bị kéo xuống thấp.',
    lesson: 'Đầu tư chế biến sâu, liên kết hợp tác xã và đa dạng kênh tiêu thụ là giải pháp gốc để ổn định thu nhập nông dân.',
  },
  {
    id: 'r3',
    category: 'Chính sách & xã hội',
    tag: 'An sinh xã hội • BHYT',
    title: 'Ý nghĩa kinh tế – nhân văn của Bảo hiểm y tế học đường & hộ gia đình',
    summary: 'Mỗi học sinh tham gia BHYT được ngân sách Nhà nước hỗ trợ tối thiểu 30% mức đóng và được quỹ BHYT chi trả phần lớn chi phí khám chữa bệnh khi ốm đau.',
    question: 'Nguyên tắc vận hành cốt lõi của Bảo hiểm y tế là gì?',
    choices: ['Đóng bao nhiêu chỉ được dùng đúng bấy nhiêu cho riêng mình', 'Chia sẻ rủi ro giữa số đông người tham gia'],
    correct: 1,
    analysis: 'BHYT vận hành theo nguyên tắc “số đông bù số ít”, chia sẻ rủi ro cộng đồng và không vì mục tiêu lợi nhuận, giúp gia đình học sinh tránh nguy cơ kiệt quệ tài chính khi gặp bệnh nặng.',
    lesson: 'Tham gia BHYT liên tục 5 năm trở lên mang lại quyền lợi bảo vệ tối ưu cho bản thân và gia đình.',
  },
  {
    id: 'r4',
    category: 'Tình huống pháp luật',
    tag: 'Sở hữu trí tuệ • Kinh doanh số',
    title: 'Cửa hàng online sao chép nguyên logo và tên thương hiệu nổi tiếng để bán hàng',
    summary: 'Một shop mới mở đặt tên gần giống và dùng luôn logo đã đăng ký bảo hộ của thương hiệu lớn nhằm thu hút khách hàng.',
    question: 'Hành vi này vi phạm lĩnh vực pháp luật nào?',
    choices: ['Vi phạm quyền sở hữu công nghiệp & cạnh tranh không lành mạnh', 'Chỉ là chiến lược marketing thông thường'],
    correct: 0,
    analysis: 'Sử dụng trùng hoặc tương tự gây nhầm lẫn với nhãn hiệu đã được bảo hộ là hành vi xâm phạm quyền sở hữu công nghiệp (Luật Sở hữu trí tuệ) và cạnh tranh không lành mạnh.',
    lesson: 'Xây dựng thương hiệu riêng uy tín và tôn trọng quyền sở hữu trí tuệ là nền tảng kinh doanh bền vững.',
  },
]

export const GLOSSARY_TERMS = [
  { term: 'Hiến pháp', cat: 'Pháp luật', def: 'Đạo luật cơ bản, có hiệu lực pháp lý cao nhất trong hệ thống pháp luật quốc gia do Quốc hội ban hành.', vs: 'Khác với Luật/Bộ luật: Luật cụ thể hoá từng lĩnh vực và không được trái Hiến pháp.' },
  { term: 'Lạm phát', cat: 'Kinh tế', def: 'Sự tăng mức giá chung của hàng hoá, dịch vụ một cách liên tục theo thời gian làm suy giảm sức mua của tiền tệ.', vs: 'Trái ngược với Giảm phát (mức giá chung giảm liên tục gây trì trệ sản xuất).' },
  { term: 'GDP (Tổng sản phẩm trong nước)', cat: 'Kinh tế', def: 'Tổng giá trị thị trường của hàng hoá, dịch vụ cuối cùng được sản xuất ra TRONG PHẠM VI LÃNH THỔ một quốc gia trong thời kỳ nhất định.', vs: 'Khác với GNI (Tổng thu nhập quốc gia — tính theo QUỐC TỊCH công dân nước đó tạo ra).' },
  { term: 'Tuân thủ pháp luật', cat: 'Pháp luật', def: 'Cá nhân, tổ chức kiềm chế KHÔNG LÀM những điều mà pháp luật cấm (VD: không vượt đèn đỏ, không buôn hàng cấm).', vs: 'Khác với Thi hành pháp luật (CHỦ ĐỘNG LÀM những nghĩa vụ bắt buộc như đóng thuế, đi nghĩa vụ quân sự).' },
  { term: 'Sử dụng pháp luật', cat: 'Pháp luật', def: 'Cá nhân, tổ chức thực hiện những điều pháp luật CHO PHÉP làm (VD: đăng ký kinh doanh, kết hôn, khiếu nại).', vs: 'Khác với Áp dụng pháp luật (chỉ cơ quan/cán bộ có thẩm quyền thực hiện nhân danh Nhà nước).' },
  { term: 'Thuế trực thu', cat: 'Kinh tế', def: 'Loại thuế đánh trực tiếp vào thu nhập hoặc tài sản của người nộp thuế (người nộp = người chịu thuế, VD: Thuế TNCN, TNDN).', vs: 'Khác với Thuế gián thu (cộng vào giá bán như VAT, TTĐB — người tiêu dùng cuối chịu thuế).' },
  { term: 'Khiếu nại', cat: 'Pháp luật', def: 'Đề nghị cơ quan có thẩm quyền xem xét lại quyết định hành chính khi có căn cứ cho rằng quyết định đó xâm phạm quyền lợi HỢP PHÁP CỦA CHÍNH MÌNH.', vs: 'Khác với Tố cáo (báo hành vi vi phạm pháp luật của bất kỳ ai gây hại cho lợi ích chung hoặc người khác).' },
  { term: 'Tăng trưởng kinh tế', cat: 'Kinh tế', def: 'Sự gia tăng về quy mô sản lượng (GDP, GNI) của nền kinh tế trong một thời kỳ nhất định.', vs: 'Hẹp hơn Phát triển kinh tế (bao gồm cả chuyển dịch cơ cấu hợp lý, tiến bộ xã hội HDI và bảo vệ môi trường).' },
  { term: 'Thất nghiệp cơ cấu', cat: 'Kinh tế', def: 'Thất nghiệp phát sinh khi cơ cấu kinh tế/công nghệ thay đổi khiến kỹ năng người lao động không còn phù hợp với nhu cầu thị trường.', vs: 'Khác với Thất nghiệp tạm thời (người lao động nghỉ chuyển sang công việc mới).' },
  { term: 'Quyền tác giả', cat: 'Pháp luật', def: 'Quyền của tổ chức, cá nhân đối với tác phẩm văn học, nghệ thuật, khoa học, phần mềm máy tính do mình sáng tạo ra.', vs: 'Khác với Quyền sở hữu công nghiệp (sáng chế, nhãn hiệu, kiểu dáng công nghiệp, chỉ dẫn địa lý).' },
]

export const SHARED_DOCS = [
  {
    id: 'd1',
    type: 'PDF Tóm tắt',
    grade: 'Lớp 10–12',
    title: 'Sổ tay 50 thuật ngữ & cặp khái niệm dễ nhầm KTPL',
    pages: '18 trang',
    downloads: '1.420 lượt',
    preview: 'Tóm gọn các cặp hay ra trong đề thi: GDP vs GNI • Thuế trực thu vs Gián thu • Tuân thủ vs Thi hành vs Sử dụng vs Áp dụng pháp luật • Khiếu nại vs Tố cáo.',
    sampleBox: 'Mẹo nhớ nhanh: “Tuân” = Tránh điều cấm | “Thi” = Thực hiện nghĩa vụ | “Sử” = Hưởng quyền được phép | “Áp” = Cơ quan nhà nước ra quyết định.',
  },
  {
    id: 'd2',
    type: 'Phiếu học tập',
    grade: 'Lớp 11',
    title: 'Phiếu thực hành vẽ & phân tích dịch chuyển Cung – Cầu',
    pages: '6 trang',
    downloads: '890 lượt',
    preview: 'Gồm 10 bài tập tình huống thị trường thực tế hướng dẫn phân biệt “di chuyển dọc đường cầu” (do giá đổi) và “dịch chuyển đường cầu” (do thu nhập, thị hiếu).',
    sampleBox: 'Quy tắc vàng: Giá chính hàng hoá đó đổi -> Trượt dọc đường | Thu nhập, giá hàng thay thế, kỳ vọng đổi -> Dịch chuyển cả đường.',
  },
  {
    id: 'd3',
    type: 'Đề cương ôn tập',
    grade: 'Lớp 12',
    title: 'Bộ 20 câu hỏi Đúng – Sai chuyên đề Hội nhập & An sinh',
    pages: '12 trang',
    downloads: '1.150 lượt',
    preview: 'Bám sát cấu trúc đề thi Tốt nghiệp THPT mới nhất gồm 4 ý a, b, c, d mỗi câu, kèm lời giải phân tích từ khoá sai thường gặp.',
    sampleBox: 'Lưu ý: Đề Đúng–Sai hay gài bẫy đổi tên loại bảo hiểm (BHYT vs BHXH) hoặc đổi cấp độ hội nhập (song phương vs khu vực vs toàn cầu).',
  },
  {
    id: 'd4',
    type: 'Slide bài giảng',
    grade: 'Lớp 10',
    title: 'Slide trực quan: Ngân sách nhà nước, Thuế & Tín dụng',
    pages: '24 slide',
    downloads: '670 lượt',
    preview: 'Thiết kế trực quan dễ trình chiếu trên lớp với sơ đồ thu – chi ngân sách, cách tính thuế VAT và phân biệt vay thế chấp – tín chấp.',
    sampleBox: 'Điểm nhấn: Tín dụng dựa trên nguyên tắc hoàn trả đúng hạn cả gốc và lãi; thẻ tín dụng cho phép chi tiêu trước – trả tiền sau.',
  },
  {
    id: 'd5',
    type: 'PDF Tóm tắt',
    grade: 'Lớp 12',
    title: 'Bảng tổng hợp Chỉ số Kinh tế Vĩ mô (GDP, GNI, CPI, HDI, Gini)',
    pages: '8 trang',
    downloads: '980 lượt',
    preview: 'Tổng hợp đầy đủ công thức ý nghĩa và cách đọc bảng số liệu kinh tế trong đề thi THPT môn GDKTPL.',
    sampleBox: 'HDI ∈ [0, 1] càng gần 1 phát triển con người càng cao; Hệ số Gini càng gần 0 phân phối thu nhập càng bình đẳng.',
  },
  {
    id: 'd6',
    type: 'Đề cương ôn tập',
    grade: 'Lớp 11',
    title: 'Hệ thống 6 quyền bình đẳng & Quyền dân chủ công dân',
    pages: '10 trang',
    downloads: '840 lượt',
    preview: 'Sơ đồ hoá toàn bộ nội dung quyền bình đẳng trước pháp luật, quyền bầu cử (18+), ứng cử (21+) và quyền giám sát của công dân.',
    sampleBox: 'Mốc tuổi cần nhớ: Đủ 18 tuổi có quyền bầu cử; Đủ 21 tuổi có quyền ứng cử đại biểu Quốc hội và HĐND các cấp.',
  },
]
