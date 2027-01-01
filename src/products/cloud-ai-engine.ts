import type { Flagship } from "./types";

export const product: Flagship = {
  slug: "cloud-ai-engine",
  name: "Cloud AI Engine",
  status: { en: "Concept, in development", vi: "Ý tưởng, đang phát triển" },
  line: {
    en: "A platform where any AI model works as an agent on machines you own, with your own keys.",
    vi: "Nền tảng để mọi mô hình AI làm việc như một agent trên máy của chính bạn, bằng khóa của chính bạn.",
  },
  cv: {
    en: "Platform where any AI model works as an agent on machines the customer owns, with the customer's own keys; code and logs never reach the platform.",
    vi: "Nền tảng để mọi mô hình AI làm việc như một agent trên máy và bằng khóa của khách hàng; mã nguồn và nhật ký không bao giờ đến nền tảng.",
  },
  headline: {
    en: "Any AI model, working on machines you own",
    vi: "Mọi mô hình AI, làm việc trên máy của chính bạn",
  },
  intro: {
    en: "Today, whoever sells you the coding agent also holds your keys, your code and your way of working. This turns it around: the platform only coordinates, and everything that matters stays with you.",
    vi: "Hiện nay, bên bán cho bạn agent lập trình cũng giữ luôn khóa, mã nguồn và cách bạn làm việc. Ý tưởng này đảo ngược điều đó: nền tảng chỉ điều phối, còn mọi thứ quan trọng ở lại với bạn.",
  },
  facts: [
    {
      value: { en: "Any model", vi: "Mọi mô hình" },
      label: {
        en: "swap providers without changing how you work",
        vi: "đổi nhà cung cấp mà không đổi cách làm việc",
      },
    },
    {
      value: { en: "Your keys", vi: "Khóa của bạn" },
      label: {
        en: "you pay the model provider directly",
        vi: "trả tiền trực tiếp cho nhà cung cấp mô hình",
      },
    },
    {
      value: { en: "Your machines", vi: "Máy của bạn" },
      label: {
        en: "cloud account, server, GPU or laptop",
        vi: "tài khoản cloud, máy chủ, GPU hoặc laptop",
      },
    },
  ],
  story: [
    {
      title: {
        en: "It cannot see your work",
        vi: "Không thể thấy công việc của bạn",
      },
      text: {
        en: "Code, prompts, logs and keys live on your side. The platform sees accounts, settings and usage counts, by design.",
        vi: "Mã nguồn, câu lệnh, nhật ký và khóa nằm ở phía bạn. Theo thiết kế, nền tảng chỉ thấy tài khoản, cấu hình và số lượng sử dụng.",
      },
    },
    {
      title: {
        en: "Models get jobs, not loyalty",
        vi: "Giao việc cho mô hình, không phụ thuộc vào nó",
      },
      text: {
        en: "Give each role its own model, with fallbacks and a budget: a strong one to plan, a cheap one to read.",
        vi: "Mỗi vai trò dùng một mô hình riêng, có phương án dự phòng và ngân sách: mô hình mạnh để lập kế hoạch, mô hình rẻ để đọc tài liệu.",
      },
    },
    {
      title: {
        en: "Nothing risky without a yes",
        vi: "Việc rủi ro phải được duyệt",
      },
      text: {
        en: "An approval covers one exact thing, such as one commit or one database change, and nothing beside it.",
        vi: "Mỗi lần duyệt chỉ áp dụng cho đúng một việc, ví dụ một commit hoặc một thay đổi cơ sở dữ liệu, không hơn.",
      },
    },
    {
      title: { en: "One agent, everywhere", vi: "Một agent, ở mọi nơi" },
      text: {
        en: "The same agent core runs in the cloud, on a server and in the desktop app, so a task started from a phone can finish on a workstation.",
        vi: "Cùng một lõi agent chạy trên cloud, máy chủ và ứng dụng máy tính, nên việc bắt đầu từ điện thoại có thể hoàn thành trên máy trạm.",
      },
    },
  ],
  honest: {
    en: "This is a design being built. There is nothing to try yet.",
    vi: "Đây là bản thiết kế đang được xây dựng, chưa có phiên bản dùng thử.",
  },
  tags: ["AI agents", "Cloudflare", "Multi-tenant", "Bring your own key"],
  figures: {},
};
