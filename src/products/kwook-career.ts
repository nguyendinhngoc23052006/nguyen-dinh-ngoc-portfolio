import { n } from "../text";
import metrics from "./metrics.json";
import type { CaseStudy, Deck } from "./types";

const kd = metrics.systems.kwookCareer.design;
const CAREER = "kwook-career web/ (app.js, rsvp.js)";

export const product: CaseStudy = {
  slug: "kwook-career",
  highlights: [
    {
      en: "From a short brief in Telegram, it drafts the post, publishes it to the company's Facebook Page through Make, answers comments from the approved FAQ, and reads CVs as PDF, Word or a phone photo.",
      vi: "Từ một mô tả ngắn trên Telegram, bot soạn bài, đăng lên Fanpage của công ty qua Make, trả lời bình luận theo bộ câu hỏi đã duyệt, và đọc CV dạng PDF, Word hoặc ảnh chụp.",
      src: "goals (What it is); roadmap B4.2, B3.5, B3.2, B6.1, B5.1, B4.8",
    },
    {
      en: "The AI quotes the CV's evidence for each checklist line and fixed rules decide the lane; a CV is never rejected just for not mentioning something, and a re-sent CV gets the same result.",
      vi: "AI trích dẫn bằng chứng trong CV cho từng tiêu chí, còn quy tắc cố định quyết định kết quả; CV không bị loại chỉ vì chưa đề cập, và CV gửi lại luôn cho cùng kết quả.",
      src: "goals (Rules); roadmap B5.5, B5.12 (a re-sent file reuses its check)",
    },
    {
      en: `Company Word forms become fill-in tables; contracts are filled by code in the company's layout, pay split by its salary regulation, legal floors enforced (probation pay at least ${n(kd.probationPay.percent, "en")}%).`,
      vi: `Biểu mẫu Word được chuyển thành bảng điền; hợp đồng được điền tự động theo bố cục của công ty, lương theo quy chế, bảo đảm mức tối thiểu theo luật (lương thử việc tối thiểu ${n(kd.probationPay.percent, "vi")}%).`,
      src: "goals (Rules); roadmap B7.2, B7.5, B7.6",
    },
    {
      en: "Owners approve each post, candidate email and reply outside the approved FAQ with one tap; it runs on free tiers, and the AI provider swaps by changing three settings.",
      vi: "Người tuyển dụng duyệt từng bài đăng, email gửi ứng viên và câu trả lời ngoài bộ câu hỏi đã duyệt chỉ với một lần chạm; hệ thống chạy trên gói miễn phí và đổi nhà cung cấp AI bằng ba thiết lập.",
      src: "goals (Rules); roadmap B6.2 (provider settings: README)",
    },
  ],
  name: "Kwook-career",
  tagline: {
    en: "Recruiting run from a Telegram bot: from a one-line brief to a published post, ranked CVs and a filled contract.",
    vi: "Tuyển dụng vận hành qua bot Telegram: từ một dòng mô tả đến bài đăng, CV đã xếp hạng và hợp đồng đã điền.",
  },
  status: {
    en: "Built for Kwook; ran its hiring while I worked there",
    vi: "Xây dựng cho Kwook; đã vận hành công tác tuyển dụng khi tôi công tác tại đây",
  },
  problem: {
    en: "One founder hired by hand: writing and publishing every post, answering every comment, reading every CV, then typing every contract into Word and splitting the pay with a calculator. Recruiting software ranks CVs but cannot be driven from Telegram or answer Facebook comments.",
    vi: "Nhà sáng lập tự tuyển dụng thủ công: viết và đăng từng tin, trả lời từng bình luận, đọc từng CV, rồi gõ từng hợp đồng vào Word và tự tính cơ cấu lương. Phần mềm tuyển dụng có thể xếp hạng CV nhưng không điều khiển được qua Telegram và không trả lời bình luận trên Facebook.",
    src: "goals (The problem)",
  },
  idea: {
    en: "A Telegram bot that does the legwork while the owners keep every decision: it drafts the post, publishes it to the Facebook Page, answers comments, collects CVs through a web form, ranks them, and fills the company's own contracts.",
    vi: "Một bot Telegram đảm nhận phần việc thủ công, người tuyển dụng giữ mọi quyết định: soạn bài, đăng lên Fanpage, trả lời bình luận, nhận CV qua biểu mẫu web, xếp hạng CV và điền hợp đồng theo mẫu của công ty.",
    src: "goals (What it is)",
  },
  decisions: [
    {
      label: {
        en: "The AI reports evidence; fixed rules decide",
        vi: "AI chỉ báo bằng chứng; quy tắc cố định quyết định",
      },
      text: {
        en: "For each checklist line the AI marks shown, contradicted or not stated, quoting the CV, and a quote not found in the CV counts as not stated. Fixed rules place the CV in Nên gọi, Cân nhắc or Loại; the same file against the same checklist always gives the same result.",
        vi: "Với từng tiêu chí, AI chỉ đánh dấu có thể hiện, mâu thuẫn hoặc không đề cập, kèm trích dẫn nguyên văn từ CV; trích dẫn không có trong CV được xem là không đề cập. Quy tắc cố định xếp CV vào Nên gọi, Cân nhắc hoặc Loại; cùng một tệp với cùng bộ tiêu chí luôn cho cùng kết quả.",
        src: "goals (Rules); roadmap B5.5",
      },
    },
    {
      label: {
        en: "Silence never rejects",
        vi: "Không đề cập không phải lý do loại",
      },
      text: {
        en: `Only a contradicted must-have or a shown deal-breaker rejects; a silent one is marked to ask on the call. The owner's call is kept apart from the AI's result, so no re-check undoes it, and a line behind ${n(kd.blockingLine.percent, "en")}% or more of at least ten checked CVs is flagged as possibly too strict.`,
        vi: `Chỉ tiêu chí bắt buộc bị mâu thuẫn hoặc điểm loại trừ được thể hiện mới dẫn đến loại; tiêu chí không được đề cập được đánh dấu để hỏi khi gọi. Quyết định của người tuyển dụng được lưu riêng với kết quả của AI nên không lần kiểm tra lại nào ghi đè được, và tiêu chí là lý do của từ ${n(kd.blockingLine.percent, "vi")}% trong ít nhất mười CV trở lên được báo là có thể quá chặt.`,
        src: "goals (Rules); roadmap B5.12, B5.13, B5.9",
      },
    },
    {
      label: { en: "Forms filled by code", vi: "Biểu mẫu được điền bằng mã" },
      text: {
        en: "Code finds every blank in the company's own Word file; the AI only names the blanks, once; the owner approves; filling never calls the AI, so the same table always gives the same document in the company's own layout.",
        vi: "Mã nguồn tìm mọi chỗ trống trong tệp Word của công ty; AI chỉ đặt tên cho các chỗ trống, một lần duy nhất; người tuyển dụng phê duyệt; việc điền không gọi AI, nên cùng một bảng dữ liệu luôn cho cùng một văn bản theo đúng định dạng của công ty.",
        src: "goals (Rules); roadmap B7.2",
      },
    },
    {
      label: {
        en: "Pay by the regulation, within the law",
        vi: "Lương theo quy chế, trong khuôn khổ pháp luật",
      },
      text: {
        en: `The company's pay regulation runs as code in both directions, from take-home pay to its parts, and a contract that breaks a legal floor (regional minimum wage, the probation limit, probation pay of at least ${n(kd.probationPay.percent, "en")}%) is not produced.`,
        vi: `Quy chế tiền lương của công ty được chuyển thành mã và tính theo cả hai chiều, từ lương thực nhận ra từng khoản; hợp đồng vi phạm mức sàn pháp lý (lương tối thiểu vùng, thời hạn thử việc, lương thử việc ít nhất ${n(kd.probationPay.percent, "vi")}%) sẽ không được tạo.`,
        src: "goals (Rules); roadmap B7.5, B7.6",
      },
    },
    {
      label: {
        en: "Owners approve; costs stay near zero",
        vi: "Người tuyển dụng phê duyệt; chi phí gần như bằng không",
      },
      text: {
        en: "Every post, unusual reply and email goes out only after an owner's tap. The AI provider is three secrets and replaceable; free tiers by design: comment checks back off when a post is quiet, and ranking pauses at the daily token limit and resumes by itself.",
        vi: "Mọi bài đăng, câu trả lời ngoài phạm vi và email chỉ được gửi sau khi người tuyển dụng xác nhận. Nhà cung cấp AI được cấu hình bằng ba khóa bí mật và có thể thay thế; thiết kế dùng gói miễn phí: tần suất kiểm tra bình luận giãn ra khi bài đăng ít tương tác, và việc xếp hạng tạm dừng khi hết hạn mức token trong ngày rồi tự tiếp tục.",
        src: "goals (Rules); roadmap B6.2, B5.11, B1.4",
      },
    },
  ],
  built: [
    {
      en: `CVs are personal data: consent on the form, a rejected CV's file deleted after ${n(kd.rejectedCvKept.days, "en")} days, and a closed job's CVs after ${n(kd.closedJobCvKept.months, "en")} months.`,
      vi: `CV là dữ liệu cá nhân: có xác nhận đồng ý trên biểu mẫu, tệp CV bị loại được xóa sau ${n(kd.rejectedCvKept.days, "vi")} ngày, CV của vị trí đã đóng được xóa sau ${n(kd.closedJobCvKept.months, "vi")} tháng.`,
      src: "goals (Rules); roadmap B1.2, B1.3",
    },
  ],
  proof: [
    {
      en: "Every step on its roadmap is built, and it ran Kwook's hiring while I worked there.",
      vi: "Mọi hạng mục trong lộ trình đã được xây dựng, và hệ thống đã vận hành công tác tuyển dụng của Kwook trong thời gian tôi làm việc tại đây.",
      src: "roadmap (all steps ticked)",
    },
  ],
  notYet: {
    en: "Deliberately not built, each for an outside reason: Messenger replies, Facebook Groups posting, Zalo messages.",
    vi: "Chủ định chưa xây dựng, mỗi mục vì một giới hạn bên ngoài: trả lời qua Messenger, đăng bài vào nhóm Facebook, gửi tin nhắn Zalo.",
    src: "roadmap (Not now)",
  },
  tags: [
    "Telegram Bot API",
    "Supabase Edge Functions",
    "LLM",
    "Make",
    "Cloudflare Pages",
  ],
  discuss: [
    {
      en: "How CV ranking stays consistent and explainable when an AI reads the CV",
      vi: "Cách giữ việc xếp hạng CV nhất quán, giải thích được khi AI đọc CV",
    },
    {
      en: "A walkthrough of the bot, from a brief to a filled contract",
      vi: "Trình diễn bot, từ một dòng mô tả đến hợp đồng đã điền",
    },
  ],
};

export const deck: Deck = {
  note: {
    en: 'The real candidate pages, served offline with invented jobs and the company renamed "Example Co.": no real job, applicant or company data, and nothing sent to the live system. The owner\'s side runs in a Telegram chat and is described in the case study rather than shown.',
    vi: 'Các trang dành cho ứng viên trong hệ thống thật, chạy ngoại tuyến với tin tuyển dụng giả định và tên công ty được đổi thành "Example Co.": không có dữ liệu thật về tin tuyển dụng, ứng viên hay doanh nghiệp, và không có dữ liệu nào được gửi tới hệ thống đang vận hành. Phần dành cho chủ doanh nghiệp vận hành trong Telegram và được mô tả trong phần nghiên cứu điển hình thay vì hiển thị ở đây.',
  },
  slides: [
    {
      image: "kwook-career/01-jobs",
      title: {
        en: "One link lists every open job",
        vi: "Một đường dẫn liệt kê mọi công việc đang tuyển",
      },
      text: {
        en: "Candidates usually arrive from a Facebook post on their phone. Without a job in the link, the page lists every open job, so one link in a page bio never goes stale.",
        vi: "Ứng viên thường truy cập từ bài đăng Facebook trên điện thoại. Khi đường dẫn không kèm mã công việc, trang sẽ liệt kê mọi công việc đang tuyển, nhờ đó một đường dẫn đặt ở phần giới thiệu trang luôn còn giá trị.",
      },
      src: `${CAREER}: loadJobs()`,
    },
    {
      image: "kwook-career/02-job",
      title: {
        en: "The job and a short application",
        vi: "Mô tả công việc và mẫu ứng tuyển ngắn gọn",
      },
      text: {
        en: "Each job page shows the description and a form short enough for a phone: name, phone, an optional email, the job's own yes / no questions and a CV photo or file (optional on jobs marked as needing no CV, as here), with consent that the CV is used only for this job and deleted six months after the hiring round ends.",
        vi: "Mỗi trang công việc hiển thị mô tả và một mẫu ứng tuyển đủ ngắn để điền trên điện thoại: họ tên, số điện thoại, email (không bắt buộc), các câu hỏi có / không riêng của công việc và CV dạng ảnh hoặc tệp (không bắt buộc với công việc được đánh dấu không cần CV, như trong ví dụ này), kèm phần đồng ý để CV chỉ được dùng cho công việc này và được xoá sau sáu tháng kể từ khi đợt tuyển dụng kết thúc.",
      },
      src: `${CAREER}: loadJob(), renderQuestions(); index.html`,
    },
    {
      image: "kwook-career/03-validation",
      title: {
        en: "The server checks every application",
        vi: "Máy chủ kiểm tra mọi hồ sơ",
      },
      text: {
        en: "Checks live on the server, not only in the page: the server returns a reason, and the page shows it in the candidate's language. Here the name is missing.",
        vi: "Việc kiểm tra được thực hiện trên máy chủ, không chỉ trên trang: máy chủ trả về lý do, và trang hiển thị lý do đó bằng ngôn ngữ của ứng viên. Trong ví dụ này là thiếu họ tên.",
      },
      src: `${CAREER}: submit handler; supabase/functions/apply`,
    },
    {
      image: "kwook-career/04-sent",
      title: {
        en: "Sent: the pipeline takes it from here",
        vi: "Đã gửi: quy trình tự động tiếp nhận",
      },
      text: {
        en: "After sending, the candidate is thanked and told they will be contacted if their profile fits. Behind this screen the CV is read, scored and sorted automatically into call, consider or rejected; the owner approves what goes public and every email to a candidate, and calls the shortlist.",
        vi: "Sau khi gửi, ứng viên nhận lời cảm ơn và được báo rằng sẽ có người liên hệ nếu hồ sơ phù hợp. Phía sau màn hình này, CV được đọc, chấm điểm và tự động xếp vào một trong ba nhóm: nên gọi, cân nhắc hoặc loại; chủ doanh nghiệp phê duyệt nội dung đăng công khai và mọi email gửi ứng viên, rồi liên hệ với các ứng viên trong danh sách rút gọn.",
      },
      src: `${CAREER}: show("done"); kwook-career goals.md (Hiring runs itself)`,
    },
    {
      image: "kwook-career/05-english",
      title: { en: "Vietnamese or English", vi: "Tiếng Việt hoặc tiếng Anh" },
      text: {
        en: "The VI / EN switch changes the page's own words and is remembered; the job description itself stays in the language it was written in.",
        vi: "Nút chuyển VI / EN thay đổi ngôn ngữ của giao diện trang và được ghi nhớ; riêng phần mô tả công việc giữ nguyên ngôn ngữ đã soạn.",
      },
      src: `${CAREER}: useLanguage(); header comment of app.js`,
    },
    {
      image: "kwook-career/06-rsvp-yes",
      title: {
        en: "Interview confirmed in one tap",
        vi: "Xác nhận phỏng vấn chỉ với một chạm",
      },
      text: {
        en: 'The interview email carries links; tapping "yes" confirms the time. The page sends the answer once and shows nothing about the interview or anyone else.',
        vi: 'Email mời phỏng vấn có sẵn các đường dẫn; chỉ cần chạm "có" để xác nhận thời gian. Trang chỉ gửi câu trả lời một lần và không hiển thị bất kỳ thông tin nào về buổi phỏng vấn hay người khác.',
      },
      src: `${CAREER}: rsvp.js`,
    },
    {
      image: "kwook-career/07-rsvp-move",
      title: { en: "Or ask to move it", vi: "Hoặc đề xuất đổi lịch" },
      text: {
        en: "A candidate who cannot come asks to move the interview from the same email, and the owner is told without a phone call.",
        vi: "Ứng viên chưa thể sắp xếp tham dự có thể đề xuất đổi lịch ngay từ email đó, và chủ doanh nghiệp được thông báo mà không cần gọi điện.",
      },
      src: `${CAREER}: rsvp.js (a=move)`,
    },
  ],
};
