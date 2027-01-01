import type { Deck, Project } from "./types";

export const product: Project = {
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
  source: "https://github.com/nguyendinhngoc23052006/nguyen-le-khanh-portfolio",
  deck: "le-khanh",
};

export const deck: Deck = {
  note: {
    en: "The live site, as its owner publishes it.",
    vi: "Trang web đang hoạt động, do chính chủ sở hữu công bố.",
  },
  slides: [
    {
      image: "le-khanh/02-belief",
      title: {
        en: "Ten chapters, one per screen",
        vi: "Mười chương, mỗi chương một màn hình",
      },
      text: {
        en: "A bilingual scrollytelling portfolio for a content and media candidate applying to an environmental conservation project; each chapter fills the screen with its own illustration and colour.",
        vi: "Portfolio song ngữ kể chuyện theo cuộn trang cho một ứng viên mảng nội dung và truyền thông ứng tuyển vào dự án bảo tồn môi trường; mỗi chương chiếm trọn màn hình với hình minh hoạ và màu sắc riêng.",
      },
      src: "nguyen-le-khanh-portfolio.pages.dev; project README",
    },
    {
      image: "le-khanh/03-work-events",
      title: {
        en: "Work, told as scenes",
        vi: "Kinh nghiệm, kể thành từng cảnh",
      },
      text: {
        en: "Past work arrives as scenes driven by the scroll, with a counter showing where the reader is in the story.",
        vi: "Kinh nghiệm làm việc hiện ra thành từng cảnh theo cuộn trang, kèm bộ đếm cho biết người đọc đang ở đâu trong câu chuyện.",
      },
      src: "nguyen-le-khanh-portfolio.pages.dev",
    },
    {
      image: "le-khanh/04-community",
      title: {
        en: "Illustration carries the chapter",
        vi: "Hình minh hoạ dẫn dắt chương",
      },
      text: {
        en: "Some chapters let the illustration speak first; the words follow as the reader scrolls.",
        vi: "Một số chương để hình minh hoạ dẫn dắt trước; phần chữ hiện ra khi người đọc cuộn tiếp.",
      },
      src: "nguyen-le-khanh-portfolio.pages.dev",
    },
    {
      image: "le-khanh/05-contact",
      title: {
        en: "Ending on a clear ask",
        vi: "Kết thúc bằng một đề nghị rõ ràng",
      },
      text: {
        en: "The last chapter says what Lê Khanh wants to do next and how to get in touch. The copy lives outside the code, in Vietnamese and English.",
        vi: "Chương cuối nêu rõ điều Lê Khanh mong muốn làm tiếp theo và cách liên hệ. Nội dung được tách khỏi mã nguồn, có cả tiếng Việt và tiếng Anh.",
      },
      src: "nguyen-le-khanh-portfolio.pages.dev; project README (react-i18next, copy kept out of JSX)",
    },
  ],
};
