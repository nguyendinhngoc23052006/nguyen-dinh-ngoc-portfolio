import type { Deck, Project } from "./types";

export const product: Project = {
  title: "saasmath",
  line: {
    en: "SaaS founder calculators: runway, LTV/CAC, dilution.",
    vi: "Công cụ tính cho nhà sáng lập SaaS: runway, LTV/CAC, pha loãng.",
  },
  desc: {
    en: "Free calculators and explainers for SaaS founders — runway, burn multiple, LTV/CAC, MRR/ARR growth, Rule of 40, cap-table dilution, option value, seed sizing, bridge notes. State lives in the URL so results are shareable; each calculator lists the sources it draws on.",
    vi: "Các công cụ tính và bài giải thích miễn phí cho nhà sáng lập SaaS: runway, burn multiple, LTV/CAC, tăng trưởng MRR/ARR, Quy tắc 40, mức pha loãng cổ phần, giá trị quyền chọn, quy mô vòng seed, khoản vay cầu nối. Trạng thái được lưu trong đường dẫn nên kết quả có thể chia sẻ; mỗi công cụ đều liệt kê nguồn tham khảo.",
  },
  tags: ["Astro", "React islands", "Tailwind", "URL state", "Cloudflare Pages"],
  url: "https://saasmath.pages.dev",
  source: "https://github.com/nguyendinhngoc23052006/saasmath",
  deck: "saasmath",
};

export const deck: Deck = {
  note: {
    en: "The live site with example values typed in.",
    vi: "Trang web đang hoạt động, với các giá trị mẫu được nhập vào.",
  },
  slides: [
    {
      image: "saasmath/01-home",
      title: {
        en: "Calculators for SaaS founders",
        vi: "Công cụ tính cho nhà sáng lập SaaS",
      },
      text: {
        en: "Free calculators and explainers for the numbers founders get asked about: runway, LTV / CAC, dilution, growth and more.",
        vi: "Các công cụ tính và bài giải thích miễn phí cho những chỉ số nhà sáng lập thường được hỏi: runway, LTV / CAC, mức pha loãng, tăng trưởng và các chỉ số khác.",
      },
      src: "saasmath.pages.dev",
    },
    {
      image: "saasmath/02-runway-filled",
      title: {
        en: "Runway, with the date cash runs out",
        vi: "Runway, kèm ngày hết tiền",
      },
      text: {
        en: "Enter cash, burn and revenue to get net burn, months of runway and the date cash reaches zero. The values live in the URL, so a link reproduces the exact result.",
        vi: "Nhập tiền mặt, chi phí và doanh thu để biết mức tiêu hao ròng, số tháng runway và ngày tiền mặt cạn. Các giá trị được lưu trong đường dẫn, nên chia sẻ đường dẫn sẽ cho ra đúng kết quả đó.",
      },
      src: "saasmath.pages.dev/runway",
    },
    {
      image: "saasmath/03-ltv-cac-filled",
      title: {
        en: "LTV / CAC and payback",
        vi: "LTV / CAC và thời gian hoàn vốn",
      },
      text: {
        en: "Lifetime value from revenue per user, margin and churn, set against acquisition cost, with the payback period.",
        vi: "Giá trị vòng đời khách hàng tính từ doanh thu mỗi người dùng, biên lợi nhuận và tỷ lệ rời bỏ, so với chi phí thu hút khách hàng, kèm thời gian hoàn vốn.",
      },
      src: "saasmath.pages.dev/ltv-cac",
    },
    {
      image: "saasmath/05-rule-of-40-filled",
      title: {
        en: "Rule of 40, with a verdict",
        vi: "Quy tắc 40, kèm kết luận",
      },
      text: {
        en: "Growth plus margin, scored and judged. Each calculator lists the sources its formula draws on.",
        vi: "Tổng tốc độ tăng trưởng và biên lợi nhuận, được tính điểm và đưa ra kết luận. Mỗi công cụ tính đều liệt kê nguồn tham khảo cho công thức của mình.",
      },
      src: "saasmath.pages.dev/rule-of-40",
    },
  ],
};
