import type { T } from "./text";

// Public projects: one list for the CV (line, in both languages) and the site
// (desc). Each links its source; `url` is its live address, left out until
// known, since a guessed link that 404s is worse than none.
export interface Project {
  title: string;
  line: T;
  desc: T;
  tags: string[];
  url?: string;
  source: string;
  /** Its slide deck in slides.ts. */
  deck: string;
}

export const projects: Project[] = [
  {
    title: "Dinh Ngoc Edu",
    line: {
      en: "AI turns course materials into Duolingo-style lessons and mock tests.",
      vi: "AI biến tài liệu học thành bài học kiểu Duolingo và đề thi thử.",
    },
    desc: {
      en: "Upload a subject's materials once and AI builds a Duolingo-style course: chapters, lesson nodes and verified questions that also feed mock tests. Private by default, shareable when public, with a pet companion that grows as you learn.",
      vi: "Tải tài liệu của một môn học lên một lần, AI sẽ xây dựng khoá học theo phong cách Duolingo: các chương, các bài học và câu hỏi đã được kiểm chứng, đồng thời dùng để tạo đề thi thử. Mặc định ở chế độ riêng tư, có thể chia sẻ khi công khai, kèm một thú cưng đồng hành lớn dần theo quá trình học.",
    },
    tags: ["React", "TypeScript", "Supabase", "Edge Functions", "RLS", "AI"],
    url: "https://dinhngocedu.vercel.app",
    source: "https://github.com/nguyendinhngoc23052006/Dinh-Ngoc-Edu",
    deck: "dinh-ngoc-edu",
  },
  {
    title: "Face recognition in the browser",
    line: {
      en: "In-tab, serverless; tuned on 123 people across six ethnic groups.",
      vi: "Chạy trong trình duyệt; hiệu chỉnh trên 123 người, sáu dân tộc.",
    },
    desc: {
      en: "Face detection and recognition that runs entirely in one browser tab with OpenCV's YuNet and SFace models. Match thresholds were tuned on 123 people across six ethnic groups and set by the group with the weakest results rather than the average; it refuses a face that matches someone enrolled under another name, and a new face under a name already enrolled.",
      vi: "Phát hiện và nhận diện khuôn mặt chạy hoàn toàn trong một thẻ trình duyệt, sử dụng các mô hình YuNet và SFace của OpenCV. Ngưỡng so khớp được hiệu chỉnh trên 123 người thuộc sáu nhóm dân tộc và được đặt theo nhóm có kết quả thấp nhất chứ không theo mức trung bình; hệ thống từ chối khuôn mặt trùng với người đã đăng ký dưới tên khác và khuôn mặt mới dưới một tên đã có.",
    },
    tags: ["OpenCV", "YuNet", "SFace", "WebAssembly", "Computer vision"],
    url: "https://demo-computer-vision-nhom-10.pages.dev",
    source:
      "https://github.com/nguyendinhngoc23052006/demo-computer-vision-nhom-10",
    deck: "face-demo",
  },
  {
    title: "saasmath",
    line: {
      en: "SaaS founder calculators: runway, LTV/CAC, dilution.",
      vi: "Công cụ tính cho nhà sáng lập SaaS: runway, LTV/CAC, pha loãng.",
    },
    desc: {
      en: "Free calculators and explainers for SaaS founders — runway, burn multiple, LTV/CAC, MRR/ARR growth, Rule of 40, cap-table dilution, option value, seed sizing, bridge notes. State lives in the URL so results are shareable; each calculator lists the sources it draws on.",
      vi: "Các công cụ tính và bài giải thích miễn phí cho nhà sáng lập SaaS: runway, burn multiple, LTV/CAC, tăng trưởng MRR/ARR, Quy tắc 40, mức pha loãng cổ phần, giá trị quyền chọn, quy mô vòng seed, khoản vay cầu nối. Trạng thái được lưu trong đường dẫn nên kết quả có thể chia sẻ; mỗi công cụ đều liệt kê nguồn tham khảo.",
    },
    tags: [
      "Astro",
      "React islands",
      "Tailwind",
      "URL state",
      "Cloudflare Pages",
    ],
    url: "https://saasmath.pages.dev",
    source: "https://github.com/nguyendinhngoc23052006/saasmath",
    deck: "saasmath",
  },
  {
    title: "Browser tools",
    line: {
      en: "PDF merger, format converter, regex tester; files never leave the tab.",
      vi: "Gộp PDF, chuyển đổi định dạng, kiểm tra regex; dữ liệu không rời trình duyệt.",
    },
    desc: {
      en: "Three small tools where nothing leaves the tab: merge and slice PDFs under a strict CSP (pdf-merger), convert JSON/YAML/TOML in live editors (format-converter), and test regexes in a single HTML file (regex-tester); the converter and the tester keep state in the URL, so a link reproduces the exact view.",
      vi: "Ba công cụ nhỏ, dữ liệu không rời khỏi thẻ trình duyệt: gộp và tách PDF với chính sách bảo mật nội dung nghiêm ngặt (pdf-merger), chuyển đổi JSON/YAML/TOML trong trình soạn thảo trực tiếp (format-converter), và kiểm tra biểu thức chính quy trong một tệp HTML duy nhất (regex-tester); công cụ chuyển đổi định dạng và công cụ kiểm tra regex lưu trạng thái trong đường dẫn, nên một đường dẫn có thể tái hiện đúng giao diện đang xem.",
    },
    tags: ["Preact", "Svelte 5", "CodeMirror 6", "pdf-lib", "Vanilla JS"],
    url: "https://pdf-merger-c6h.pages.dev",
    source: "https://github.com/nguyendinhngoc23052006/pdf-merger",
    deck: "browser-tools",
  },
  {
    title: "Nguyễn Ngọc Anh — portfolio",
    line: {
      en: "Bilingual scrollytelling site; GSAP, Lenis, Web Audio.",
      vi: "Portfolio song ngữ kể chuyện; GSAP, Lenis, Web Audio.",
    },
    desc: {
      en: "Bilingual scrollytelling portfolio where one silk thread is drawn live through every chapter: cocoon, journey route, globe, supply-chain network, guitar strings, contact knot. GSAP DrawSVG/MotionPath with Lenis, synthesised sound, hidden easter eggs, and every animation off for readers who prefer reduced motion.",
      vi: "Portfolio song ngữ kể chuyện theo cuộn trang, trong đó một sợi chỉ tơ được vẽ trực tiếp qua từng chương: kén tằm, hành trình, quả địa cầu, mạng lưới chuỗi cung ứng, dây đàn guitar, nút thắt liên hệ. Sử dụng GSAP DrawSVG/MotionPath với Lenis, âm thanh tổng hợp, các chi tiết ẩn thú vị, và mọi hiệu ứng chuyển động đều được tắt cho người đọc ưu tiên giảm chuyển động.",
    },
    tags: ["React", "TypeScript", "GSAP", "Lenis", "i18n", "Web Audio"],
    url: "https://portfolio-for-ngoc-anh.pages.dev",
    source: "https://github.com/nguyendinhngoc23052006/Portfolio-for-Ngoc-Anh",
    deck: "ngoc-anh",
  },
  {
    title: "Nguyễn Lê Khanh — portfolio",
    line: {
      en: "Bilingual scrollytelling site; GSAP ScrollTrigger, i18n.",
      vi: "Portfolio song ngữ kể chuyện; GSAP ScrollTrigger, i18n.",
    },
    desc: {
      en: "Bilingual (Vietnamese / English) scrollytelling portfolio for a content and media candidate applying to an environmental conservation project. Ten narrative sections driven by GSAP ScrollTrigger with Lenis smooth-scroll, i18n via react-i18next with the copy kept out of JSX.",
      vi: "Portfolio song ngữ (tiếng Việt / tiếng Anh) kể chuyện theo cuộn trang cho một ứng viên mảng nội dung và truyền thông ứng tuyển vào dự án bảo tồn môi trường. Mười phần kể chuyện được điều khiển bằng GSAP ScrollTrigger với Lenis (cuộn mượt), đa ngôn ngữ bằng react-i18next và nội dung được tách khỏi JSX.",
    },
    tags: [
      "React",
      "TypeScript",
      "GSAP ScrollTrigger",
      "Lenis",
      "i18n",
      "Cloudflare Pages",
    ],
    url: "https://nguyen-le-khanh-portfolio.pages.dev",
    source:
      "https://github.com/nguyendinhngoc23052006/nguyen-le-khanh-portfolio",
    deck: "le-khanh",
  },
];
