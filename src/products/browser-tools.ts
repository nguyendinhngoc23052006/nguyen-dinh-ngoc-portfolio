import type { Deck, Project } from "./types";

export const product: Project = {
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
};

export const deck: Deck = {
  note: {
    en: "The live tools with sample files and text.",
    vi: "Các công cụ đang hoạt động, với tệp và văn bản mẫu.",
  },
  slides: [
    {
      image: "browser-tools/01-pdf-merger-empty",
      title: {
        en: "Merge PDFs without uploading them",
        vi: "Gộp PDF mà không tải lên máy chủ",
      },
      text: {
        en: "No server, no account, no tracking: the page's security policy forbids it from connecting anywhere, so the files stay on the device.",
        vi: "Không cần máy chủ hay tài khoản, không theo dõi người dùng: chính sách bảo mật nội dung (CSP) của trang không cho phép kết nối tới nơi nào khác, nên tệp luôn nằm trên thiết bị.",
      },
      src: "pdf-merger-c6h.pages.dev",
    },
    {
      image: "browser-tools/02-pdf-merger-two-files",
      title: {
        en: "Stack, order and pick pages",
        vi: "Sắp xếp và chọn trang",
      },
      text: {
        en: "Drop files into a stack, choose which pages of each to keep, and merge.",
        vi: "Thả tệp vào danh sách, chọn các trang cần giữ của từng tệp, rồi gộp lại.",
      },
      src: "pdf-merger-c6h.pages.dev (two sample PDFs)",
    },
    {
      image: "browser-tools/03-regex-email-matches",
      title: {
        en: "A regex tester in one HTML file",
        vi: "Công cụ kiểm tra regex trong một tệp HTML",
      },
      text: {
        en: "Matches are highlighted and listed as you type, and the state lives in the URL, so a link reproduces the exact view.",
        vi: "Các kết quả khớp được làm nổi bật và liệt kê ngay khi gõ; trạng thái được lưu trong đường dẫn, nên chia sẻ đường dẫn sẽ hiển thị đúng như vậy.",
      },
      src: "regex-tester-6dz.pages.dev",
    },
    {
      image: "browser-tools/04-regex-invalid-pattern",
      title: { en: "Errors in plain words", vi: "Thông báo lỗi dễ hiểu" },
      text: {
        en: "A broken pattern says what is wrong instead of failing silently.",
        vi: "Khi biểu thức bị lỗi, công cụ nêu rõ lỗi thay vì không báo gì.",
      },
      src: "regex-tester-6dz.pages.dev",
    },
  ],
};
