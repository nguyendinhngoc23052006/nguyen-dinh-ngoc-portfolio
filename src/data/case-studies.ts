import metrics from "./metrics.json";
import { n, type T } from "./text";

const od = metrics.systems.opsPlatform.design;
const md = metrics.systems.mauHeritageHub.design;
const kd = metrics.systems.kwookCareer.design;

// A claim about a system's design, with the place in that system's own design
// documents it comes from ("goals §5", "roadmap B7.1"). The accuracy review
// checks every claim against its source before it is published.
export interface Claim extends T {
  src: string;
}

export interface CaseStudy {
  slug: string;
  name: string;
  tagline: T;
  // What the CV says about the system: three lines, each cited.
  highlights: Claim[];
  status: T;
  problem: Claim;
  idea: Claim;
  decisions: { label: T; text: Claim }[];
  built: Claim[];
  proof: Claim[];
  notYet: Claim;
  tags: string[];
  // What I can walk an interviewer through on demo data.
  discuss: T[];
  // The system's model as layers of blocks, drawn as a diagram.
  model?: { src: string; layers: { name: T; blocks: T[] }[] };
}

// The three systems, as designs. Private: described, never linked.
export const caseStudies: CaseStudy[] = [
  {
    slug: "ops-platform",
    highlights: [
      {
        en: "Records, links, ledgers, formulas and events the organisation configures itself in the app, so most new processes are a setting, not a software project; any record prints a QR tag that traces a physical asset to its record.",
        vi: "Hồ sơ, liên kết, sổ cái, công thức và sự kiện do tổ chức tự cấu hình trong ứng dụng, nên phần lớn quy trình mới chỉ là một thiết lập; mọi hồ sơ in được tem QR để truy vết tài sản thực tế về hồ sơ của nó.",
        src: "goals §0, §1, §4; roadmap B4.40",
      },
      {
        en: `Face attendance on any device with a camera and a browser: paired with no account, it becomes a registration kiosk or a door; duplicate faces are refused, and a face is matched against a ${n(od.faceMatch.people, "en")}-person organisation in under ${n(od.faceMatch.ms, "en")} ms.`,
        vi: `Chấm công khuôn mặt trên bất kỳ thiết bị nào có camera và trình duyệt: ghép nối không cần tài khoản để làm kiosk đăng ký hoặc cửa chấm công; khuôn mặt trùng bị từ chối, và một khuôn mặt được nhận diện trong tổ chức ${n(od.faceMatch.people, "vi")} người dưới ${n(od.faceMatch.ms, "vi")} ms.`,
        src: "roadmap B14.15, B11.8 (owner ruling 2026-11-23: any device with a camera and a browser)",
      },
      {
        en: "Door passes become each person's worked and late minutes, priced by the organisation's own formulas, which it writes as plain questions; a door that sent nothing reads 'no data', never absent.",
        vi: "Lượt qua cửa được quy đổi thành số phút làm việc và đi muộn của từng người, tính giá trị theo công thức riêng của tổ chức dưới dạng câu hỏi đơn giản; cửa không gửi dữ liệu được ghi là 'không có dữ liệu', không bao giờ bị tính vắng mặt.",
        src: "roadmap B11.4",
      },
      {
        en: "Trust built in: powers held through positions, approvals by a quorum and by a second person, time-limited emergency access with review, and sensitive values such as national IDs and bank numbers sealed under each person's own key.",
        vi: "Tin cậy từ thiết kế: quyền hạn gắn với vị trí, phê duyệt theo số đông và bởi người thứ hai, quyền khẩn cấp có thời hạn kèm rà soát, dữ liệu nhạy cảm được niêm phong bằng khóa riêng của mỗi người.",
        src: "roadmap B3.2–B3.12, B4.9, B4.10",
      },
      {
        en: `Proven at scale: ${n(od.events.perSecond, "en")} events a second in the scale test on every pull request into main, and a ${n(od.onboarding.people, "en")}-person organisation onboarded from pasted spreadsheets in ordered, restartable stages.`,
        vi: `Kiểm chứng ở quy mô lớn: ${n(od.events.perSecond, "vi")} sự kiện mỗi giây trong kiểm thử tải chạy trên mọi pull request vào main, và tiếp nhận tổ chức ${n(od.onboarding.people, "vi")} người từ bảng tính theo từng giai đoạn, có thể chạy lại.`,
        src: "roadmap B7.3, C106",
      },
    ],
    name: "Ops Platform",
    tagline: {
      en: "One configurable platform an organisation runs on: fifteen general blocks instead of one module per department.",
      vi: "Một nền tảng cấu hình được để tổ chức vận hành mọi hoạt động: mười lăm khối chức năng dùng chung thay cho mỗi phòng ban một phân hệ riêng.",
    },
    status: {
      en: "Ran Kwook's people records and attendance while I worked there; mine, in development",
      vi: "Đã vận hành hồ sơ nhân sự và chấm công của Kwook khi tôi công tác tại đây; sản phẩm của tôi, đang phát triển",
    },
    problem: {
      en: "Businesses run one system per area, each with its own data, and pay for the gaps: HR does not know what production recorded, accounting does not know what HR processed, and nobody can say who approved something six months ago.",
      vi: "Doanh nghiệp thường dùng mỗi mảng một hệ thống với dữ liệu riêng và phải trả giá cho khoảng trống giữa chúng: nhân sự không biết sản xuất đã ghi nhận gì, kế toán không biết nhân sự đã xử lý gì, và không ai cho biết được ai đã phê duyệt một việc từ sáu tháng trước.",
      src: "goals §1",
    },
    idea: {
      en: "One app whose modules are places to work, never separate data. Every area of every organisation is a configuration of the same fifteen blocks in five layers: structure, records, motion, surface and governance. It is designed so the organisation builds and reshapes it in the app, with no developer and no code release; when it cannot express a flow, the block is improved once, for every organisation.",
      vi: "Một ứng dụng duy nhất, trong đó các phân hệ là nơi làm việc chứ không phải kho dữ liệu riêng. Mọi mảng hoạt động của mọi tổ chức đều là cấu hình của cùng mười lăm khối chức năng thuộc năm tầng: cấu trúc, hồ sơ, vận động, giao diện và quản trị cấu hình. Nền tảng được thiết kế để tổ chức tự xây dựng và điều chỉnh ngay trong ứng dụng, không cần lập trình viên hay phát hành mã mới; khi một quy trình chưa diễn đạt được, khối chức năng tương ứng được cải tiến một lần cho mọi tổ chức.",
      src: "goals §0, §1, §4",
    },
    decisions: [
      {
        label: {
          en: "Holders and proofs",
          vi: "Người nắm giữ và phương thức xác thực",
        },
        text: {
          en: "Authority belongs to seats, and a seat's holder has exactly the seat's privileges: a person today, with devices and AI agents designed to hold seats too. Who someone is stays separate from how they prove it: a login, a face, a PIN and a second factor are separate proofs, and a privilege can demand a stronger one. A worker with no phone or email is still a complete person in the system.",
          vi: "Quyền hạn thuộc về vị trí, và người nắm giữ có đúng các quyền của vị trí đó: hiện là con người, còn thiết bị và agent AI đã được thiết kế để cũng nắm giữ vị trí. Danh tính tách khỏi phương thức xác thực: đăng nhập, khuôn mặt, mã PIN và xác thực hai lớp là các phương thức riêng, và một quyền có thể yêu cầu phương thức mạnh hơn. Người lao động không có điện thoại hay email vẫn là một hồ sơ đầy đủ trong hệ thống.",
          src: "goals §3, §4.2, §5; roadmap B2.2 (unticked)",
        },
      },
      {
        label: {
          en: "One shape for every operation",
          vi: "Một khuôn mẫu cho mọi hoạt động",
        },
        text: {
          en: "Every operational flow is record, expect, measure, calculate, decide. Evidence is append-only; facts such as worked or late minutes are measured the same way in every organisation and never typed in; the organisation's own formulas price them; people approve, and a correction is a new linked record.",
          vi: "Mọi quy trình vận hành đều theo năm bước: ghi nhận, kỳ vọng, đo lường, tính toán và quyết định. Bằng chứng chỉ được ghi thêm; các dữ kiện như số phút làm việc hay đi muộn được đo theo cùng một cách ở mọi tổ chức, không nhập tay; công thức riêng của tổ chức quy đổi chúng thành giá trị; con người phê duyệt, và mỗi chỉnh sửa là một bản ghi mới có liên kết.",
          src: "goals §5",
        },
      },
      {
        label: {
          en: "Fixed, shaped, built",
          vi: "Cố định, tùy chỉnh, tự xây dựng",
        },
        text: {
          en: "Everything sits in one of three tiers. The grammar is fixed, so a number means the same thing across organisations and over time; policy is shaped through plain questions with defaults; formulas and record types are built behind type-checked previews, with rules and versioned packages designed next. Four tests decide where anything new belongs.",
          vi: "Mọi thành phần thuộc một trong ba tầng. Ngữ pháp được cố định để mỗi con số mang cùng một ý nghĩa giữa các tổ chức và theo thời gian; chính sách được tùy chỉnh qua các câu hỏi đơn giản có giá trị mặc định; công thức và loại hồ sơ được tự xây dựng qua bản xem trước có kiểm tra kiểu dữ liệu, còn quy tắc và gói cấu hình có phiên bản đã được thiết kế cho giai đoạn tiếp theo. Bốn phép kiểm tra xác định một yêu cầu mới thuộc tầng nào.",
          src: "goals §6",
        },
      },
      {
        label: {
          en: "Trust that cannot be configured away",
          vi: "Nguyên tắc tin cậy không thể tắt bằng cấu hình",
        },
        text: {
          en: "Nobody grants more than they hold, checked at every use; quorum and maker-checker are enforced by the platform, not by policy; an AI agent is never the only checker of a controlled act, and silence is never consent; nothing recorded is deleted, and personal data is erased by destroying its key; devices only write.",
          vi: "Không ai cấp quyền vượt quá quyền mình nắm giữ, và điều này được kiểm tra ở mỗi lần sử dụng; yêu cầu đủ số người duyệt và nguyên tắc người lập khác người duyệt do nền tảng bảo đảm, không dựa vào văn bản chính sách; agent AI không là người kiểm tra duy nhất của thao tác cần kiểm soát, và sự im lặng không được xem là đồng ý; dữ liệu đã ghi nhận không bị xóa, dữ liệu cá nhân được xóa bằng cách hủy khóa mã hóa; thiết bị chỉ ghi dữ liệu.",
          src: "goals §6 (never configurable)",
        },
      },
      {
        label: { en: "The observation layer", vi: "Tầng quan sát" },
        text: {
          en: "Any device with a camera and a browser pairs as a camera by showing a QR code a manager claims: no account, and its function set by the server, today from a fixed list, with functions as data designed next. Every observed event names the model version that produced it. Camera law: no audio, no stored live video, rates rather than names.",
          vi: "Thiết bị nào có camera và trình duyệt cũng có thể ghép nối làm camera bằng cách hiển thị mã QR để quản lý xác nhận: không cần tài khoản, chức năng do máy chủ quy định, hiện chọn từ một danh sách cố định và đã thiết kế để chức năng trở thành dữ liệu cấu hình. Mỗi sự kiện quan sát đều ghi rõ phiên bản mô hình đã tạo ra. Quy tắc cho camera: không thu âm, không lưu video trực tiếp, chỉ báo cáo tỷ lệ thay vì tên người.",
          src: "goals §4.14 (owner ruling 2026-11-23: any device with a camera and a browser), §9 (camera law); roadmap B14.2 (unticked)",
        },
      },
    ],
    built: [
      {
        en: "An event spine: every event goes through one writer, append-only and partitioned by month, ordered per organisation, with an idempotency key, the acting seat, who held it at that moment and the version that acted.",
        vi: "Trục sự kiện: mọi sự kiện đi qua một điểm ghi duy nhất, chỉ ghi thêm, phân vùng theo tháng, có thứ tự riêng cho từng tổ chức, kèm khóa chống trùng lặp, vị trí thực hiện, người nắm giữ vị trí tại thời điểm đó và phiên bản xử lý.",
        src: "roadmap B7.1, B2.3",
      },
      {
        en: `Privilege controls: a quorum of ${n(od.quorum.min, "en")} to ${n(od.quorum.max, "en")} other people, maker-checker, break-glass of up to ${n(od.breakGlass.maxHours, "en")} hours with a review nobody can withdraw, separation of duties, and a required sign-in strength per privilege area; sysadmin power holds only in a session confirmed with a second factor.`,
        vi: `Kiểm soát quyền hạn: yêu cầu từ ${n(od.quorum.min, "vi")} đến ${n(od.quorum.max, "vi")} người khác xác nhận, người lập khác người duyệt, quyền khẩn cấp tối đa ${n(od.breakGlass.maxHours, "vi")} giờ kèm bước rà soát không thể rút lại, tách biệt nhiệm vụ xung đột và mức xác thực bắt buộc cho từng nhóm quyền; quyền quản trị hệ thống chỉ có hiệu lực trong phiên xác thực hai lớp.`,
        src: "roadmap B3.2–B3.12",
      },
      {
        en: "Records an organisation invents, with no code per kind: record types, lifecycles, versions, corrections and gapless numbers; links that carry quantities and fields of their own; one formula language from field rules to bill-of-materials roll-ups; and append-only ledgers whose closed days refuse postings in the database.",
        vi: "Hồ sơ do tổ chức tự định nghĩa, không cần viết mã cho từng loại: loại hồ sơ, vòng đời, phiên bản, chỉnh sửa và số văn bản liên tục; liên kết mang số lượng và trường dữ liệu riêng; một ngôn ngữ công thức dùng từ quy tắc của trường đến tổng hợp định mức nguyên vật liệu; và sổ cái chỉ ghi thêm, trong đó ngày đã khóa từ chối bút toán ngay trong cơ sở dữ liệu.",
        src: "roadmap B4.2–B4.18, B5.1, B10.1, B6.1",
      },
      {
        en: `Privacy by design: sensitive values sealed under each person's own key, every reveal logged with a reason; legal hold; permanent removal needs two different holders and a ${n(od.removalWait.days, "en")}-day wait; erasure is replayed after any restore.`,
        vi: `Bảo vệ dữ liệu ngay từ thiết kế: thông tin nhạy cảm được niêm phong bằng khóa riêng của từng người, mọi lần xem đều ghi lại kèm lý do; cơ chế phong tỏa pháp lý; xóa vĩnh viễn cần hai người khác nhau và thời gian chờ ${n(od.removalWait.days, "vi")} ngày; việc xóa dữ liệu cá nhân được áp dụng lại sau mỗi lần khôi phục.`,
        src: "roadmap B4.9, B4.10, B4.14",
      },
    ],
    proof: [
      {
        en: `Load proven before it is claimed: a face matched against a ${n(od.faceMatch.people, "en")}-person organisation in under ${n(od.faceMatch.ms, "en")} ms; ${n(od.events.perSecond, "en")} events a second sustained in the scale test that runs on every pull request into main; a ${n(od.onboarding.people, "en")}-person onboarding by import; a page of ${n(od.links.count, "en")} ended links read in about ${n(od.links.ms, "en")} ms.`,
        vi: `Khả năng chịu tải được kiểm chứng trước khi công bố: nhận diện một khuôn mặt trong tổ chức ${n(od.faceMatch.people, "vi")} người với thời gian dưới ${n(od.faceMatch.ms, "vi")} ms; duy trì ${n(od.events.perSecond, "vi")} sự kiện mỗi giây trong bài kiểm thử tải chạy trên mọi pull request vào main; tiếp nhận ${n(od.onboarding.people, "vi")} nhân sự bằng tệp nhập; đọc một trang trong ${n(od.links.count, "vi")} liên kết đã kết thúc trong khoảng ${n(od.links.ms, "vi")} ms.`,
        src: "roadmap B11.8, B7.3, C106, B5.2",
      },
    ],
    notYet: {
      en: "Designed, not built yet: workflows beyond tasks, rules and automation, dashboards and metrics, pay runs, posting rules, bookings, connections to other software, devices and agents holding seats, the offline outbox, installable packages, self-service sign-up and dedicated deployments.",
      vi: "Đã thiết kế, chưa xây dựng: quy trình nhiều bước ngoài giao việc, quy tắc và tự động hóa, bảng điều khiển và chỉ số, kỳ lương, quy tắc hạch toán, đặt lịch tài nguyên, kết nối với phần mềm khác, thiết bị và agent nắm giữ vị trí, hàng đợi ngoại tuyến, gói cấu hình cài đặt được, tự đăng ký tổ chức và triển khai riêng cho doanh nghiệp lớn.",
      src: "roadmap B9.2, B8.1, B12.3, B12.19, B6.2, B11.2, B14.1, B2.2, B14.9, B15.2, S2, S3",
    },
    model: {
      src: "goals §4",
      layers: [
        {
          name: { en: "Structure: who and where", vi: "Cấu trúc: ai và ở đâu" },
          blocks: [
            { en: "Org tree", vi: "Cây tổ chức" },
            {
              en: "Seats, jobs and lines",
              vi: "Vị trí, chức danh và tuyến báo cáo",
            },
            { en: "Privileges", vi: "Quyền hạn" },
          ],
        },
        {
          name: { en: "Records: what exists", vi: "Hồ sơ: những gì tồn tại" },
          blocks: [
            { en: "Record types", vi: "Loại hồ sơ" },
            { en: "Links", vi: "Liên kết" },
            { en: "Ledgers", vi: "Sổ cái" },
          ],
        },
        {
          name: {
            en: "Motion: what happens",
            vi: "Vận động: những gì diễn ra",
          },
          blocks: [
            { en: "Events", vi: "Sự kiện" },
            { en: "Rules", vi: "Quy tắc" },
            { en: "Workflows", vi: "Quy trình" },
            { en: "Formula language", vi: "Ngôn ngữ công thức" },
            { en: "Calendars and resources", vi: "Lịch và nguồn lực" },
          ],
        },
        {
          name: {
            en: "Surface: how people work",
            vi: "Giao diện: cách mọi người làm việc",
          },
          blocks: [
            { en: "Views and insight", vi: "Màn hình và phân tích" },
            { en: "Conversation", vi: "Trao đổi" },
            { en: "Connections", vi: "Kết nối" },
          ],
        },
        {
          name: {
            en: "Governance: how configuration lives",
            vi: "Quản trị cấu hình",
          },
          blocks: [{ en: "Packages", vi: "Gói cấu hình" }],
        },
      ],
    },
    tags: [
      "Supabase",
      "Postgres RLS",
      "Edge Functions",
      "Cloudflare Workers",
      "React",
      "TypeScript",
      "ONNX",
    ],
    discuss: [
      {
        en: "How an organisation adds a new kind of record, with its own fields, lifecycle and rules, without code",
        vi: "Cách tổ chức thêm loại hồ sơ mới, với trường, vòng đời và quy tắc riêng, không cần lập trình",
      },
      {
        en: "From pairing a camera to a person's measured day: the whole observation flow",
        vi: "Từ ghép nối camera đến ngày công đo được của từng người: trọn vẹn luồng quan sát",
      },
      {
        en: "How the privilege model keeps every power traceable to a seat",
        vi: "Cách mô hình phân quyền giữ mọi quyền hạn truy được về một vị trí",
      },
    ],
  },
  {
    slug: "mau-heritage-hub",
    highlights: [
      {
        en: "Pay follows evidence: a face and location check-in decides who worked, and no-shows, covers and late arrivals are worked out from the records, never marked by hand.",
        vi: "Tiền lương dựa trên bằng chứng: chấm công bằng khuôn mặt và vị trí cho biết ai đã đi làm; vắng ca, làm thay và đi muộn được xác định từ dữ liệu chứ không đánh dấu thủ công.",
        src: "goals (Words; Guarantees)",
      },
      {
        en: "Cash control at every shift change: whoever leaves counts the safe without seeing the expected amount, and someone else confirms.",
        vi: "Kiểm soát tiền mặt khi bàn giao ca: người rời ca đếm két khi chưa biết số dự kiến, người khác xác nhận.",
        src: "goals (Handover; Guarantees)",
      },
      {
        en: `Lawful pay as settings the owner changes: no fines, bonus cuts never below zero, compensation capped at ${n(md.compensationCap.percent, "en")}% of pay after insurance and tax, corrections paid as arrears.`,
        vi: `Lương đúng luật qua thiết lập chủ cửa hàng tự điều chỉnh: không phạt tiền, giảm thưởng không vượt số thưởng, bồi thường tối đa ${n(md.compensationCap.percent, "vi")}% lương sau bảo hiểm và thuế, chỉnh sửa được truy lĩnh kỳ sau.`,
        src: "goals (Guarantees); roadmap B6.4, B6.9",
      },
      {
        en: "One owner account; everyone else opens their profile by face, or code and PIN, on their phone. A face is stored only with recorded consent, and no role acts on its own holder's record.",
        vi: "Chỉ chủ cửa hàng có tài khoản; mọi người khác mở hồ sơ bằng khuôn mặt, hoặc mã kèm PIN, trên điện thoại. Khuôn mặt chỉ được lưu khi đã ghi nhận sự đồng ý, và không vai trò nào thao tác trên hồ sơ của chính người nắm giữ.",
        src: "goals (Words; Rules; Guarantees); roadmap B1.4, B1.5, B1.6",
      },
    ],
    name: "Mau Heritage Hub",
    tagline: {
      en: "Scheduling, face check-in, cash handovers and lawful payroll for a store chain, run by its owner alone.",
      vi: "Xếp lịch, chấm công bằng khuôn mặt, bàn giao tiền mặt và tính lương đúng luật cho chuỗi cửa hàng do một chủ sở hữu điều hành.",
    },
    status: {
      en: "My product, rented by Mau Heritage; in production",
      vi: "Sản phẩm của tôi, Mau Heritage đang thuê sử dụng; đang vận hành thực tế",
    },
    problem: {
      en: "The owner could not see in one place who was scheduled, who actually worked, where, for how long, or whether each store's cash matched its sales; pay was assembled by hand each month, and a dispute had nothing recorded to settle it.",
      vi: "Chủ cửa hàng không thể xem tại một nơi ai được xếp lịch, ai thực sự đi làm, ở cửa hàng nào, trong bao lâu, hay tiền mặt từng cửa hàng có khớp doanh thu không; tiền lương được tổng hợp thủ công mỗi tháng, và khi có tranh chấp thì không có dữ liệu ghi nhận để đối chiếu.",
      src: "goals (The problem)",
    },
    idea: {
      en: "One place the owner runs the stores' people from, where every business rule is a setting the owner changes in the app, never code: who should work, who did, where the cash stands and what each person is paid. A setting never changes a month already approved.",
      vi: "Một nơi duy nhất để chủ cửa hàng quản lý nhân sự các cửa hàng, trong đó mọi quy tắc kinh doanh là một thiết lập chủ cửa hàng tự thay đổi trong ứng dụng, không cần sửa mã: ai cần đi làm, ai đã đi làm, tiền mặt ở đâu và mỗi người được trả bao nhiêu. Thiết lập không làm thay đổi tháng lương đã duyệt.",
      src: "goals (What it is; Rules)",
    },
    decisions: [
      {
        label: {
          en: "One account; everyone else is a profile",
          vi: "Một tài khoản; mọi người khác là hồ sơ",
        },
        text: {
          en: "The owner holds the only account. Everyone else is a profile opened by face, or code and PIN, on their phone. A role can be allowed to manage people at its own stores, but never acts on its holder's own record and never grants more than it holds.",
          vi: "Chủ cửa hàng nắm tài khoản duy nhất. Mọi người khác là một hồ sơ, mở bằng khuôn mặt hoặc mã kèm PIN trên điện thoại. Một vai trò có thể được phép quản lý nhân sự tại cửa hàng của mình, nhưng không thao tác trên hồ sơ của chính người nắm giữ và không cấp quyền vượt quá quyền mình có.",
          src: "goals (Words; Rules)",
        },
      },
      {
        label: { en: "Pay follows evidence", vi: "Tiền lương theo bằng chứng" },
        text: {
          en: "A sign-up says who should work; a face and location check-in says who did, and pay follows check-ins only. A store's headcount is a hard cap on both shift slots and simultaneous check-ins; no-shows, covers and late arrivals are worked out from the records, never marked by hand.",
          vi: "Đăng ký ca cho biết ai cần đi làm; chấm công bằng khuôn mặt và vị trí cho biết ai đã đi làm, và tiền lương chỉ tính theo chấm công. Định biên cửa hàng là giới hạn cứng cho cả số chỗ trong ca lẫn số người chấm công cùng lúc; vắng ca, làm thay và đi muộn được xác định từ dữ liệu, không đánh dấu thủ công.",
          src: "goals (Words; Guarantees)",
        },
      },
      {
        label: {
          en: "A blind cash handover",
          vi: "Bàn giao tiền mặt không xem trước",
        },
        text: {
          en: "Cash is handed over per stretch of one crew: whoever leaves records the takings, the cash paid out and the safe count without seeing the expected amount, and someone else confirms; only a confirmed log counts toward pay rules and the safe balance.",
          vi: "Tiền mặt được bàn giao theo từng đợt làm việc của một nhóm: người rời ca ghi doanh thu, khoản chi và số tiền đếm trong két mà không xem trước số dự kiến, và một người khác xác nhận; chỉ sổ đã xác nhận mới được tính vào quy tắc lương và số dư két.",
          src: "goals (Handover; Guarantees)",
        },
      },
      {
        label: { en: "Lawful pay", vi: "Tiền lương đúng luật" },
        text: {
          en: `Pay rules use a closed list of recorded facts and print as the published bonus regulation. There are no fines: a bonus reduction never goes below zero or touches base pay, compensation for a loss is capped at ${n(md.compensationCap.percent, "en")}% of pay after insurance and tax, and an overpayment is shown, never deducted. A correction is a new record; a fact about an approved month is paid as arrears.`,
          vi: `Quy tắc lương chỉ dùng một danh sách dữ kiện đã ghi nhận và được in thành quy chế thưởng công bố. Không có tiền phạt: khoản giảm thưởng không làm thưởng âm và không chạm vào lương cơ bản, bồi thường thiệt hại tối đa ${n(md.compensationCap.percent, "vi")}% tiền lương sau bảo hiểm và thuế, và khoản trả thừa chỉ hiển thị, không khấu trừ. Mỗi chỉnh sửa là một bản ghi mới; dữ kiện thuộc tháng đã duyệt được truy lĩnh ở kỳ sau.`,
          src: "goals (Guarantees); roadmap B6.4, B6.9",
        },
      },
      {
        label: { en: "Consent first", vi: "Đồng ý trước tiên" },
        text: {
          en: "A face is stored only after the person's consent is recorded and is deleted when they leave or withdraw; anyone who declines checks in another way. No video is stored and no camera streams anywhere.",
          vi: "Dữ liệu khuôn mặt chỉ được lưu sau khi ghi nhận sự đồng ý của người đó, và bị xóa khi họ nghỉ việc hoặc rút lại đồng ý; người không đồng ý có cách chấm công khác. Không lưu video, không camera nào truyền hình ảnh đi.",
          src: "goals (What it is not; Guarantees)",
        },
      },
    ],
    built: [
      {
        en: "Identity and delegation, face enrolment and check-in with location checks, the weekly schedule and its cap, the blind handover, the pay-rule engine and the monthly pay run with arrears; an installable web app in Vietnamese and English; daily database backups on Supabase Pro.",
        vi: "Danh tính và ủy quyền, đăng ký khuôn mặt và chấm công có kiểm tra vị trí, lịch tuần và giới hạn định biên, bàn giao không xem trước, bộ quy tắc lương và kỳ lương hằng tháng có truy lĩnh; ứng dụng web cài đặt được, song ngữ Việt - Anh; sao lưu cơ sở dữ liệu hằng ngày trên Supabase Pro.",
        src: "roadmap B1.1–B1.8, B2.1–B2.3, B3.1–B3.4, B4–B5, B6.1–B6.30, B6.32–B6.39, B7.1–B7.2, B8",
      },
    ],
    proof: [
      {
        en: "Database tests replay every migration on an empty Postgres and check the guarantees: nothing recorded is edited, a face is stored only with consent, and pay is reduced only by a lawful route.",
        vi: "Bộ kiểm thử cơ sở dữ liệu chạy lại mọi migration trên một Postgres trống và kiểm tra các bảo đảm: dữ liệu đã ghi nhận không bị chỉnh sửa, dữ liệu khuôn mặt chỉ được lưu khi có sự đồng ý, và tiền lương chỉ bị giảm theo đúng quy định.",
        src: "roadmap B7.1; goals (Guarantees)",
      },
    ],
    notYet: {
      en: "Not built yet: a health report that checks the backups and the site, and letting a role other than the owner set up stores, rules, pay and roles.",
      vi: "Chưa xây dựng: báo cáo tình trạng kiểm tra bản sao lưu và trang web, và cho phép vai trò khác ngoài chủ cửa hàng thiết lập cửa hàng, quy tắc, tiền lương và vai trò.",
      src: "roadmap B7.3, B1.9, B1.10, B2.4, B3.5, B6.40",
    },
    tags: ["Supabase", "Postgres", "Cloudflare", "PWA", "Playwright", "i18n"],
    discuss: [
      {
        en: "The pay-rule engine: facts, rules, lawful reductions and arrears",
        vi: "Bộ quy tắc lương: dữ kiện, quy tắc, giảm thưởng đúng luật, truy lĩnh",
      },
      {
        en: "How a non-technical owner configures everything in the app",
        vi: "Cách chủ cửa hàng không chuyên kỹ thuật tự cấu hình mọi thứ trong ứng dụng",
      },
    ],
  },
  {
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
  },
];
