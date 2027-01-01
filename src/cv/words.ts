// Everything only the CV says: /cv (English), /cv/vi (Vietnamese) and their
// PDFs. "[ĐIỀN: …]" marks a fact the owner has not supplied yet; a test fails
// while one is left.
import type { T } from "../text";

export const cvTitle: T = {
  en: "Full-stack & AI engineer · web, desktop and hardware",
  vi: "Kỹ sư Full-stack & AI · web, desktop và phần cứng",
};

export const cvSummary: T = {
  en: "Self-taught engineer in Hanoi who designs, builds, tests and ships whole products alone. Three business systems I solo-developed have run real companies: people records, face attendance, recruiting, shifts, cash and payroll. On my own I have built an automated trading terminal, a 3D game engine for livestreams, an offline Vietnamese voice studio and the design of an AI visor. I work with Claude Code as my engineering team and own the design, the data model, the review and the testing.",
  vi: "Kỹ sư tự học tại Hà Nội, một mình thiết kế, xây dựng, kiểm thử và phát hành trọn vẹn sản phẩm. Ba hệ thống doanh nghiệp do tôi phát triển độc lập đã vận hành thực tế: hồ sơ nhân sự, chấm công khuôn mặt, tuyển dụng, ca làm, tiền mặt và tiền lương. Với sản phẩm riêng, tôi đã xây dựng ứng dụng giao dịch tự động, bộ máy game 3D cho livestream, phần mềm giọng đọc tiếng Việt chạy offline và bản thiết kế kính AI. Tôi dùng Claude Code như đội ngũ kỹ sư và trực tiếp đảm nhận thiết kế, mô hình dữ liệu, rà soát và kiểm thử.",
};

// How I work, condensed for the CV. The site's "How I work" section has the detail.
export const cvMethod: { label: T; text: T }[] = [
  {
    label: {
      en: "Agents under rules I set",
      vi: "Agent làm việc theo quy tắc tôi đặt ra",
    },
    text: {
      en: "Claude Code agents load a written rulebook every session; hooks block edits and commands until I approve the plan, and a readiness check refuses a pull request until the tests, step-by-step screenshots and an evidence report exist.",
      vi: "Các agent Claude Code nạp bộ quy tắc thành văn ở mỗi phiên làm việc; hook chặn chỉnh sửa và chạy lệnh cho đến khi tôi duyệt kế hoạch, và bước kiểm tra sẵn sàng chỉ cho mở pull request khi đã có kết quả kiểm thử, ảnh chụp từng bước và báo cáo.",
    },
  },
  {
    label: { en: "Reviewed before it merges", vi: "Rà soát trước khi gộp" },
    text: {
      en: "Review agents check security, code quality and scale; I read the diff, tests and running preview; nothing merges without my approval except routine dependency updates.",
      vi: "Agent rà soát kiểm tra bảo mật, chất lượng mã và khả năng mở rộng; tôi xem mã thay đổi, kết quả kiểm thử và bản chạy thử; không gì được gộp khi chưa có phê duyệt của tôi, trừ cập nhật thư viện định kỳ.",
    },
  },
  {
    label: { en: "Verified, not assumed", vi: "Kiểm chứng thay vì giả định" },
    text: {
      en: "On Ops Platform and Mau Heritage Hub, database tests replay every migration on an empty Postgres and check the rules that must hold; Mau Heritage Hub's flows are also tested in a real browser.",
      vi: "Tại Ops Platform và Mau Heritage Hub, kiểm thử chạy lại mọi migration trên Postgres trống và kiểm tra các quy tắc bắt buộc; các luồng của Mau Heritage Hub còn được thử trên trình duyệt.",
    },
  },
  {
    label: { en: "Careful releases", vi: "Phát hành cẩn trọng" },
    text: {
      en: "Ops Platform: a preview with its own database for each change, then staging, then production. Mau Heritage Hub: a preview link for each change. Schema changes only as migrations; row-level security denies by default.",
      vi: "Ops Platform: mỗi thay đổi có bản xem trước với cơ sở dữ liệu riêng, rồi qua staging trước khi lên production. Mau Heritage Hub: mỗi thay đổi có đường dẫn xem trước. Cấu trúc dữ liệu chỉ đổi qua migration; RLS mặc định từ chối truy cập.",
    },
  },
];

// Skills shown on the CV, grouped by what a hiring team looks for. Only what
// the systems and projects above actually use.
export const cvSkills: { group: T; items: string[] }[] = [
  {
    group: { en: "Frontend", vi: "Frontend" },
    items: [
      "TypeScript",
      "React",
      "TanStack Query",
      "Astro",
      "Svelte",
      "Tailwind CSS",
      "PWA",
      "GSAP",
    ],
  },
  {
    group: { en: "Backend & data", vi: "Backend & dữ liệu" },
    items: [
      "Supabase",
      "PostgreSQL",
      "Row-level security",
      "Deno",
      "pg_cron",
      "Python",
    ],
  },
  {
    group: { en: "Desktop, 3D & hardware", vi: "Desktop, 3D & phần cứng" },
    items: ["Electron", "three.js", "WebGL", "CadQuery", "ESP32-S3"],
  },
  {
    group: { en: "Integrations", vi: "Tích hợp" },
    items: [
      "Binance API",
      "Telegram Bot API",
      "Facebook via Make",
      "Gmail SMTP",
      "Excel/DOCX/PDF",
    ],
  },
  {
    group: { en: "AI & vision", vi: "AI & thị giác máy tính" },
    items: [
      "Claude Code",
      "MCP",
      "LLM & vision APIs",
      "ONNX Runtime",
      "Speech synthesis & recognition",
      "MediaPipe",
      "OpenCV",
    ],
  },
  {
    group: { en: "Cloud & quality", vi: "Cloud & chất lượng" },
    items: [
      "Cloudflare Workers & Pages",
      "GitHub Actions",
      "Playwright",
      "Vitest",
      "Biome",
    ],
  },
  {
    group: { en: "Business domain", vi: "Nghiệp vụ" },
    items: [
      "HR & payroll",
      "Labour Code 2019",
      "Social insurance & PIT",
      "Cash control",
    ],
  },
];

// Shown under the CV header and on the site's contact section.
export const availability: T = {
  en: "Available for full-time and remote roles; flexible hours.",
  vi: "Sẵn sàng làm việc toàn thời gian và từ xa; linh hoạt thời gian.",
};

export const languages: T = {
  en: "Vietnamese (native) · English (fluent, IELTS 8.0, April 2023)",
  vi: "Tiếng Việt (bản ngữ) · Tiếng Anh (thành thạo, IELTS 8.0, 04/2023)",
};

export const education: {
  degree: T;
  institution: T;
  location: T;
  period: T;
}[] = [
  {
    degree: {
      en: "Bachelor of International Economics",
      vi: "Cử nhân Kinh tế quốc tế",
    },
    institution: {
      en: "Foreign Trade University (FTU)",
      vi: "Đại học Ngoại thương (FTU)",
    },
    location: { en: "Hanoi, Vietnam", vi: "Hà Nội" },
    period: { en: "In progress", vi: "Đang theo học" },
  },
];

export const experience: {
  role: T;
  organization: T;
  period: T;
  points: T[];
}[] = [
  {
    role: {
      en: "AI Solutions & SOP Standardization Specialist",
      vi: "Chuyên viên Giải pháp AI & Chuẩn hóa quy trình (SOP)",
    },
    organization: { en: "Kwook, Bắc Ninh", vi: "Kwook, Bắc Ninh" },
    period: { en: "Sep – Nov 2026", vi: "09/2026 – 11/2026" },
    points: [
      {
        en: "Solo-developed Ops Platform and Kwook-career (below): HR ran employee records, QR-tagged asset tracking and face attendance on Ops Platform, and the company hired through Kwook-career.",
        vi: "Phát triển độc lập Ops Platform và Kwook-career (xem bên dưới): nhân sự quản lý hồ sơ, tài sản gắn mã QR và chấm công khuôn mặt trên Ops Platform; công ty tuyển dụng qua Kwook-career.",
      },
      {
        en: "Standardised company procedures into written rules and tools: the salary regulation and payroll method checked to the đồng, the meal-allowance rule, asset handover and HR records.",
        vi: "Chuẩn hóa quy trình công ty thành quy chế và công cụ: quy chế lương và cách tính lương được đối chiếu chính xác đến từng đồng, quy định ăn ca, bàn giao tài sản và hồ sơ nhân sự.",
      },
    ],
  },
  {
    role: { en: "Manager", vi: "Quản lý" },
    organization: {
      en: "Mau Heritage (retail stores)",
      vi: "Mau Heritage (chuỗi cửa hàng)",
    },
    period: { en: "Aug 2025 – Nov 2026", vi: "08/2025 – 11/2026" },
    points: [
      {
        en: "Ran the stores and standardised how they work: shifts, attendance, daily cash and the monthly pay run.",
        vi: "Điều hành các cửa hàng và chuẩn hóa quy trình làm việc: ca làm, chấm công, tiền mặt hằng ngày và kỳ trả lương hằng tháng.",
      },
      {
        en: "Solo-developed Mau Heritage Hub (below), which the stores run on for shifts, attendance, cash and pay; Mau Heritage now rents it from me.",
        vi: "Phát triển độc lập Mau Heritage Hub (xem bên dưới) để các cửa hàng quản lý ca làm, chấm công, tiền mặt và tiền lương; hiện Mau Heritage đang thuê sử dụng hệ thống này.",
      },
    ],
  },
];
