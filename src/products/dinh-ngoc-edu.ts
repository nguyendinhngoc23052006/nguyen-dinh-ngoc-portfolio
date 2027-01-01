import type { Deck, Project } from "./types";

export const product: Project = {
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
};

export const deck: Deck = {
  note: {
    en: "The live site's public pages.",
    vi: "Các trang công khai của trang web đang hoạt động.",
  },
  slides: [
    {
      image: "dinh-ngoc-edu/01-landing-top",
      title: {
        en: "Upload notes, get a course",
        vi: "Tải tài liệu lên, nhận một khoá học",
      },
      text: {
        en: "The home page starts the work at once: name a course, pick the language to study in, attach notes, slides or readings, and generate the course; a visitor who is not signed in is asked to after pressing Generate, and the form is kept.",
        vi: "Trang chủ cho phép bắt đầu ngay: đặt tên khoá học, chọn ngôn ngữ học, đính kèm ghi chép, bài giảng hoặc tài liệu đọc, rồi tạo khoá học; người chưa đăng nhập sẽ được mời đăng nhập sau khi bấm Tạo, và nội dung đã điền được giữ lại.",
      },
      src: "dinhngocedu.vercel.app, home page",
    },
    {
      image: "dinh-ngoc-edu/02-landing-scrolled-bottom",
      title: {
        en: "From notes to mock tests in four steps",
        vi: "Từ tài liệu đến đề thi thử qua bốn bước",
      },
      text: {
        en: "Upload the materials, pick the language, learn chapter by chapter and lesson by lesson, then build mock tests from any chapters.",
        vi: "Tải tài liệu lên, chọn ngôn ngữ, học lần lượt từng chương và từng bài, sau đó tạo đề thi thử từ bất kỳ chương nào.",
      },
      src: "dinhngocedu.vercel.app, home page (steps)",
    },
    {
      image: "dinh-ngoc-edu/03-login-screen",
      title: {
        en: "Courses are private to their owner",
        vi: "Khoá học được giữ riêng cho người tạo",
      },
      text: {
        en: "Creating courses and the dashboard need an account; a course stays private unless its owner shares it.",
        vi: "Việc tạo khoá học và bảng điều khiển cần có tài khoản; khoá học được giữ riêng tư trừ khi người tạo chia sẻ.",
      },
      src: "dinhngocedu.vercel.app/login; README (private by default, shareable when public)",
    },
  ],
};
