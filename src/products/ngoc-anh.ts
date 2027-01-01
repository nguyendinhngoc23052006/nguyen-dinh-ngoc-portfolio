import type { Deck, Project } from "./types";

export const product: Project = {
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
};

export const deck: Deck = {
  note: {
    en: "The live site, as its owner publishes it.",
    vi: "Trang web đang hoạt động, do chính chủ sở hữu công bố.",
  },
  slides: [
    {
      image: "ngoc-anh/01-hero",
      title: {
        en: "A portfolio told as one thread",
        vi: "Portfolio kể chuyện bằng một sợi chỉ",
      },
      text: {
        en: "A bilingual scrollytelling portfolio where one silk thread is drawn live through every chapter, with synthesised sound that starts after the visitor's first click and can be switched off from the header.",
        vi: "Portfolio song ngữ kể chuyện theo cuộn trang, trong đó một sợi chỉ tơ được vẽ trực tiếp qua từng chương, kèm âm thanh tổng hợp bắt đầu sau lần nhấp đầu tiên của người xem và có thể tắt ngay trên thanh tiêu đề.",
      },
      src: "portfolio-for-ngoc-anh.pages.dev; project README",
    },
    {
      image: "ngoc-anh/02-about",
      title: {
        en: "Chapters that reveal as you scroll",
        vi: "Các chương hiện ra theo cuộn trang",
      },
      text: {
        en: "Each chapter is numbered and reveals as the reader reaches it; every animation is off for readers who ask for reduced motion.",
        vi: "Mỗi chương được đánh số và hiện ra khi người đọc cuộn tới; mọi hiệu ứng chuyển động đều được tắt đối với người đọc đã chọn chế độ giảm chuyển động.",
      },
      src: "portfolio-for-ngoc-anh.pages.dev",
    },
    {
      image: "ngoc-anh/03-journey",
      title: {
        en: "The journey, pinned in place",
        vi: "Hành trình, cố định khi cuộn",
      },
      text: {
        en: "The journey chapter pins while the timeline moves past it, one role at a time.",
        vi: "Chương hành trình được cố định trong khi dòng thời gian chạy qua, lần lượt từng vai trò.",
      },
      src: "portfolio-for-ngoc-anh.pages.dev",
    },
    {
      image: "ngoc-anh/04-principles",
      title: { en: "How Ngọc Anh works", vi: "Cách Ngọc Anh làm việc" },
      text: {
        en: "Working principles, each on its own card, stitched together by the thread.",
        vi: "Các nguyên tắc làm việc, mỗi nguyên tắc trên một thẻ riêng, được nối với nhau bằng sợi chỉ.",
      },
      src: "portfolio-for-ngoc-anh.pages.dev",
    },
    {
      image: "ngoc-anh/05-projects",
      title: { en: "Projects and products", vi: "Dự án và sản phẩm" },
      text: {
        en: "Ngọc Anh's work, numbered, each with a short description.",
        vi: "Các dự án của Ngọc Anh được đánh số, mỗi dự án kèm mô tả ngắn.",
      },
      src: "portfolio-for-ngoc-anh.pages.dev",
    },
    {
      image: "ngoc-anh/06-english-hero",
      title: {
        en: "The same story in English",
        vi: "Cùng câu chuyện bằng tiếng Anh",
      },
      text: {
        en: "Every chapter is written in Vietnamese and English, switched from the header.",
        vi: "Mọi chương đều có tiếng Việt và tiếng Anh, chuyển đổi ngay trên thanh tiêu đề.",
      },
      src: "portfolio-for-ngoc-anh.pages.dev/en",
    },
  ],
};
