import type { T } from "../text";

// How I work, verify and ship. The orchestration setup itself is private: it is
// described here only by the kind of mechanism, never named or linked.
// ---------------------------------------------------------------------------
export const howIWork: { label: T; text: T }[] = [
  {
    label: { en: "A written rulebook", vi: "Bộ quy tắc thành văn" },
    text: {
      en: "Every agent loads the same rules at the start of a session: scope, conventions, what needs my approval and what counts as done.",
      vi: "Mọi agent nạp cùng một bộ quy tắc khi bắt đầu phiên: phạm vi, quy ước, việc cần tôi phê duyệt và tiêu chí hoàn thành.",
    },
  },
  {
    label: { en: "Plan before code", vi: "Lập kế hoạch trước khi viết mã" },
    text: {
      en: "Each change starts as a written plan with acceptance criteria. Building starts only after I approve it.",
      vi: "Mỗi thay đổi bắt đầu bằng kế hoạch có tiêu chí nghiệm thu; chỉ triển khai sau khi tôi phê duyệt.",
    },
  },
  {
    label: { en: "Hooks that enforce it", vi: "Hook bảo đảm quy trình" },
    text: {
      en: "Hooks hold that order: until a plan is approved, an agent may read and plan, and its edits and commands are blocked.",
      vi: "Hook giữ đúng trình tự đó: khi kế hoạch chưa được duyệt, agent chỉ được đọc và lập kế hoạch; chỉnh sửa và chạy lệnh đều bị chặn.",
    },
  },
  {
    label: { en: "Specialist reviewers", vi: "Agent rà soát chuyên trách" },
    text: {
      en: "Review agents check each change for security, code quality and scale; a readiness check refuses to ask for a pull request until their verdicts pass.",
      vi: "Các agent rà soát kiểm tra từng thay đổi về bảo mật, chất lượng mã và khả năng mở rộng; bước kiểm tra sẵn sàng chỉ cho phép đề nghị mở pull request khi các agent đã thông qua.",
    },
  },
  {
    label: {
      en: "Evidence before a pull request",
      vi: "Mở pull request khi đã có bằng chứng",
    },
    text: {
      en: "Scripts hold back a pull request until the evidence exists: test results, step-by-step screenshots and a report I read myself.",
      vi: "Script chỉ cho mở pull request khi đủ bằng chứng: kết quả kiểm thử, ảnh chụp từng bước và báo cáo do tôi trực tiếp xem xét.",
    },
  },
  {
    label: {
      en: "A human merges",
      vi: "Con người là người quyết định cuối cùng",
    },
    text: {
      en: "CI is the last gate, and nothing merges without my explicit approval of that pull request, apart from routine dependency updates once CI passes. Agents never deploy.",
      vi: "CI là bước kiểm tra cuối, và không thay đổi nào được gộp khi chưa có sự phê duyệt rõ ràng của tôi cho pull request đó, ngoại trừ các bản cập nhật thư viện định kỳ sau khi CI đạt. Agent không bao giờ tự triển khai.",
    },
  },
];

export const howIVerify: T[] = [
  {
    en: "On Mau Heritage Hub, every pull request replays all migrations on an empty Postgres, then checks the guarantees: append-only history, face consent, lawful pay.",
    vi: "Tại Mau Heritage Hub, mỗi pull request chạy lại toàn bộ migration trên một Postgres trống, sau đó kiểm tra các bảo đảm: lịch sử chỉ được ghi thêm, sự đồng ý sử dụng dữ liệu khuôn mặt, tiền lương đúng quy định pháp luật.",
  },
  {
    en: "Mau Heritage Hub's flows walked through in a real browser with Playwright, a screenshot at every step, collected into a report; Ops Platform has scripted browser walkthroughs.",
    vi: "Các luồng của Mau Heritage Hub được chạy thử trên trình duyệt thật bằng Playwright, chụp ảnh ở từng bước và tổng hợp thành báo cáo; Ops Platform có các kịch bản chạy thử trên trình duyệt.",
  },
  {
    en: "I check the artefact, not the agent's summary: the diff, the test output, the running preview.",
    vi: "Tôi kiểm tra trực tiếp sản phẩm thực tế chứ không chỉ dựa vào bản tóm tắt của agent: phần mã thay đổi (diff), kết quả kiểm thử và bản xem trước đang chạy.",
  },
  {
    en: "Where output cannot be unit-tested, a read-back gate: for an AI-voiced course, every generated sentence was transcribed back and compared with the script, and failing takes were regenerated.",
    vi: "Với những kết quả không thể kiểm thử tự động, tôi áp dụng bước đối chiếu ngược (read-back): trong một khóa học lồng tiếng bằng AI, từng câu được chuyển lại thành văn bản để so với kịch bản, và những đoạn chưa đạt được tạo lại.",
  },
];

export const howIShip: { system: string; lines: T[] }[] = [
  {
    system: "Ops Platform",
    lines: [
      {
        en: "Every change moves from a working branch to a pull request, into staging, then by a second pull request into main. Each pull request gets its own preview: an isolated database branch with the migrations applied, and its own URL.",
        vi: "Mỗi thay đổi đi từ nhánh làm việc qua pull request vào staging, rồi qua pull request thứ hai vào main. Mỗi pull request có bản xem trước riêng: nhánh cơ sở dữ liệu độc lập đã áp dụng migration, kèm đường dẫn riêng.",
      },
      {
        en: "Staging deploys on merge; production sits behind a gate check, with rollback, scale-test and nightly-backup workflows (backup not yet switched on). Production is not live yet.",
        vi: "Staging tự triển khai khi gộp mã; production có bước kiểm tra cổng (gate check), cùng các workflow hoàn tác, kiểm thử tải và sao lưu hằng đêm (sao lưu chưa được bật). Production chưa vận hành.",
      },
    ],
  },
  {
    system: "Mau Heritage Hub",
    lines: [
      {
        en: "Live for a retail chain. Each pull request gets a preview link that says on every screen it uses the live database, since database branching is not bought.",
        vi: "Đang vận hành cho một chuỗi bán lẻ. Mỗi pull request có bản xem trước, ghi rõ trên mọi màn hình là đang dùng cơ sở dữ liệu thật vì chưa mua tính năng phân nhánh.",
      },
      {
        en: "Merging runs the migration workflow. Main is protected: lint, typecheck, tests, the database suite and the site build must all pass before a merge.",
        vi: "Khi gộp mã, workflow migration tự chạy. Nhánh main được bảo vệ: lint, typecheck, kiểm thử, bộ kiểm thử cơ sở dữ liệu và bản dựng trang web đều phải đạt trước khi gộp.",
      },
      {
        en: "Daily database backups kept for seven days on Supabase Pro, and a written restore procedure that re-applies any face withdrawn after the backup was taken.",
        vi: "Sao lưu cơ sở dữ liệu hằng ngày, giữ bảy ngày trên Supabase Pro; quy trình khôi phục bằng văn bản áp dụng lại các yêu cầu rút dữ liệu khuôn mặt sau thời điểm sao lưu.",
      },
    ],
  },
  {
    system: "Kwook-career",
    lines: [
      {
        en: "Merging to main deploys the database and the site. Undoing a change means reverting its pull request; migrations only move forward.",
        vi: "Khi gộp vào main, cơ sở dữ liệu và trang web tự triển khai. Hoàn tác bằng cách revert pull request tương ứng; migration chỉ đi theo một chiều.",
      },
    ],
  },
];

export const shipRules: T[] = [
  {
    en: "Schema changes only as migration files, and an applied migration is never edited.",
    vi: "Mọi thay đổi cấu trúc dữ liệu chỉ qua tệp migration; migration đã áp dụng không được sửa.",
  },
  {
    en: "Row-level security denies by default; secrets stay on the server.",
    vi: "Phân quyền theo dòng (row-level security) mặc định từ chối truy cập; khóa bí mật chỉ được lưu trên máy chủ.",
  },
];
