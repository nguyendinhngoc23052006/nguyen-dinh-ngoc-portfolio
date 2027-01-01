import { n } from "../text";
import metrics from "./metrics.json";
import type { CaseStudy, Deck } from "./types";

const od = metrics.systems.opsPlatform.design;
const OPS = "ops-platform on its demo seed (supabase/seed.sql)";

export const product: CaseStudy = {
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
};

export const deck: Deck = {
  note: {
    en: 'Screens from Ops Platform\'s own code, running against a local database with its demo seed: an invented food maker, Ví dụ Foods ("ví dụ" means "example"), with invented staff and two months of invented attendance. The units and job titles are in Vietnamese because the demo company is Vietnamese; the interface is shown in English except on the worker\'s phone.',
    vi: "Các màn hình được chụp từ chính mã nguồn của Ops Platform, chạy trên cơ sở dữ liệu cục bộ với dữ liệu mẫu: một công ty thực phẩm giả định tên Ví dụ Foods, với nhân viên giả định và dữ liệu chấm công giả định trong hai tháng. Tên đơn vị và chức danh bằng tiếng Việt vì công ty mẫu là doanh nghiệp Việt Nam; giao diện được hiển thị bằng tiếng Anh, trừ màn hình điện thoại của công nhân.",
  },
  slides: [
    {
      image: "ops-platform/02-owner-today",
      title: {
        en: "The owner's first screen: what needs doing",
        vi: "Màn hình đầu tiên của chủ doanh nghiệp: những việc cần làm",
      },
      text: {
        en: "Today gathers what needs the signed-in person, and for a new company it walks the owner through setup in order: unit types, units and seats, job titles, fields, people, working hours, privileges, a second administrator and door devices. Each step links to the page that does it.",
        vi: "Trang Hôm nay tập hợp những việc cần người đang đăng nhập xử lý; với doanh nghiệp mới, trang này hướng dẫn chủ doanh nghiệp thiết lập theo thứ tự: loại đơn vị, đơn vị và vị trí, chức danh, trường dữ liệu, nhân sự, giờ làm việc, quyền hạn, quản trị viên thứ hai và thiết bị chấm công. Mỗi bước đều dẫn đến trang thực hiện bước đó.",
      },
      src: `${OPS}: /org/today as the owner`,
    },
    {
      image: "ops-platform/03-org-chart",
      title: {
        en: "The company drawn as units and seats",
        vi: "Doanh nghiệp được thể hiện bằng đơn vị và vị trí",
      },
      text: {
        en: "The organisation chart is the company's structure: units hold seats, each seat has a job title and a person in it. Opening a box is where people are seated, working hours set and privileges given, so moving a person is changing a seat, not editing access by hand.",
        vi: "Sơ đồ tổ chức thể hiện cấu trúc doanh nghiệp: mỗi đơn vị có các vị trí, mỗi vị trí gắn với một chức danh và một người đảm nhiệm. Từ mỗi ô trên sơ đồ, người quản trị bố trí nhân sự vào vị trí, đặt giờ làm việc và phân quyền, nên khi điều chuyển nhân sự chỉ cần đổi vị trí, không cần chỉnh quyền truy cập thủ công.",
      },
      src: `${OPS}: /org/chart`,
    },
    {
      image: "ops-platform/05-person-fields",
      title: {
        en: "Fields the company chooses, protected by kind",
        vi: "Trường dữ liệu do doanh nghiệp chọn, được bảo vệ theo loại dữ liệu",
      },
      text: {
        en: "The company decides what every staff record holds and who fills each field. Each field is tagged by how its data is protected, personal or sensitive, and this page sets the fields without ever showing anyone's values.",
        vi: "Doanh nghiệp tự quyết định mỗi hồ sơ nhân viên gồm những thông tin nào và ai điền từng trường. Mỗi trường được gắn nhãn theo mức độ bảo vệ dữ liệu, dữ liệu cá nhân hoặc dữ liệu nhạy cảm, và trang này chỉ dùng để thiết lập các trường, không hiển thị giá trị của bất kỳ ai.",
      },
      src: `${OPS}: /org/fields?type=person`,
    },
    {
      image: "ops-platform/07-machine-fields",
      title: {
        en: "A new kind of record, set up without code",
        vi: "Một loại hồ sơ mới, thiết lập không cần viết mã",
      },
      text: {
        en: 'Beyond people, the company can keep records of anything it tracks. Here a "Packing machine" type was created in the app, then given a required serial number that no two machines may share, a last-serviced date and a line, all through the same forms.',
        vi: 'Ngoài hồ sơ nhân sự, doanh nghiệp có thể quản lý hồ sơ của bất kỳ đối tượng nào cần theo dõi. Trong ví dụ này, loại hồ sơ "Máy đóng gói" được tạo ngay trong ứng dụng, sau đó được thêm trường số sê-ri bắt buộc và không được trùng giữa các máy, ngày bảo trì gần nhất và dây chuyền, tất cả đều qua cùng một loại biểu mẫu.',
      },
      src: `${OPS}: record type and fields created through /org/record-kinds and /org/fields during capture`,
    },
    {
      image: "ops-platform/09b-machine-tag",
      title: {
        en: "A printed tag ties the machine to its record",
        vi: "Tem in liên kết máy với hồ sơ của nó",
      },
      text: {
        en: "Any record prints a QR tag to stick on the real thing. Scanning it with the app's Scan button opens the record, and only for people allowed to see it, so a machine on the floor can be traced to its record.",
        vi: "Mỗi hồ sơ đều in được tem QR để dán lên vật thể thực tế. Khi quét tem bằng nút Quét trong ứng dụng, hồ sơ sẽ mở ra, nhưng chỉ với những người có quyền xem, nhờ đó máy móc tại xưởng có thể được truy về hồ sơ của nó.",
      },
      src: `${OPS}: Print tag on a Packing machine record`,
    },
    {
      image: "ops-platform/06-privileges",
      title: {
        en: "Privileges, grouped and checked",
        vi: "Quyền hạn, theo nhóm và có kiểm soát",
      },
      text: {
        en: 'Every privilege says what it allows and who holds it, by privilege or by job title and seat. Some are marked "Needs a second person": given through a seat, each step waits for someone else to confirm. Admin pages ask the administrator to confirm with an authenticator app.',
        vi: 'Mỗi quyền đều nêu rõ cho phép làm gì và ai đang giữ, có thể xem theo quyền hoặc theo chức danh và vị trí. Một số quyền được đánh dấu "Cần người thứ hai": khi được giao qua vị trí, mỗi bước phải chờ người khác xác nhận. Các trang quản trị yêu cầu quản trị viên xác nhận bằng ứng dụng xác thực.',
      },
      src: `${OPS}: /org/privileges; /org/me/sign-in`,
    },
    {
      image: "ops-platform/11-manager-work",
      title: {
        en: "Work flows down through seats",
        vi: "Công việc được giao theo vị trí",
      },
      text: {
        en: "Work is given to a seat, not a name: the production director sends a job to the workshop foreman, who can in turn assign work to the seats below. Each item shows who sent it, to which seat, its due date and its discussion.",
        vi: "Công việc được giao cho vị trí, không giao cho cá nhân cụ thể: giám đốc sản xuất giao việc cho quản đốc xưởng, và quản đốc có thể tiếp tục giao việc cho các vị trí cấp dưới. Mỗi công việc hiển thị người giao, vị trí nhận, hạn hoàn thành và phần trao đổi.",
      },
      src: `${OPS}: /org/work as the workshop foreman (manager@vidu.test)`,
    },
    {
      image: "ops-platform/12b-unit-timesheet",
      title: {
        en: "The workshop's monthly timesheet for pay",
        vi: "Bảng công tháng của xưởng để tính lương",
      },
      text: {
        en: "Door punches become a monthly timesheet per unit, in the day codes the company already uses. The foreman approves waiting overtime, can show only the people who need review, and downloads the pay sheet.",
        vi: "Dữ liệu chấm công tại cửa được tổng hợp thành bảng công tháng cho từng đơn vị, theo đúng các ký hiệu ngày công doanh nghiệp đang dùng. Quản đốc phê duyệt giờ tăng ca đang chờ, có thể lọc riêng những người cần kiểm tra và tải bảng tổng hợp phục vụ tính lương.",
      },
      src: `${OPS}: /org/attendance/<Xưởng Sơ chế>, Monthly timesheet`,
    },
    {
      image: "ops-platform/13b-worker-attendance",
      title: {
        en: "A worker checks their own month",
        vi: "Công nhân tự xem bảng công tháng của mình",
      },
      text: {
        en: "On their phone, in Vietnamese, a worker sees their own pay period: days worked against the standard, lateness, missing punches and each day's times, so a mistake can be spotted while the pay period is still open.",
        vi: "Trên điện thoại, bằng tiếng Việt, công nhân xem kỳ công của chính mình: số ngày công so với ngày công chuẩn, số lần đi muộn, số lượt chấm công còn thiếu và giờ vào ra từng ngày, nhờ đó có thể phát hiện sai sót khi kỳ công vẫn còn mở.",
      },
      src: `${OPS}: /org/me/attendance as a worker (worker@vidu.test), phone width`,
    },
    {
      image: "ops-platform/10-postings",
      title: {
        en: "Hiring: post, share, score",
        vi: "Tuyển dụng: đăng tin, chia sẻ, chấm điểm",
      },
      text: {
        en: "HR creates a posting for a seat, publishes it and shares its link. Applications are scored automatically against the job description; the posting sets which scores go straight through and how many people to invite to interview slots.",
        vi: "Bộ phận nhân sự tạo tin tuyển dụng cho một vị trí, đăng tin và chia sẻ đường dẫn. Hồ sơ ứng tuyển được chấm điểm tự động dựa trên mô tả công việc; mỗi tin tuyển dụng quy định mức điểm được chuyển thẳng sang vòng sau và số người được mời phỏng vấn.",
      },
      src: `${OPS}: /org/postings; supabase/functions/score-application`,
    },
    {
      image: "ops-platform/01-careers",
      title: {
        en: "The public careers page",
        vi: "Trang tuyển dụng công khai",
      },
      text: {
        en: "Published postings appear on the company's public careers page, in Vietnamese or English, where candidates apply without an account.",
        vi: "Các tin đã đăng xuất hiện trên trang tuyển dụng công khai của doanh nghiệp, bằng tiếng Việt hoặc tiếng Anh, nơi ứng viên nộp hồ sơ mà không cần tạo tài khoản.",
      },
      src: `${OPS}: / (public careers page), English`,
    },
  ],
};
