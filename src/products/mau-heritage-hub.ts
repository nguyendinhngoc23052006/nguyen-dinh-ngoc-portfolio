import { n } from "../text";
import metrics from "./metrics.json";
import type { CaseStudy, Deck } from "./types";

const md = metrics.systems.mauHeritageHub.design;
const MAU = "mau-heritage-hub e2e/walkthrough.spec.ts";

export const product: CaseStudy = {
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
};

export const deck: Deck = {
  note: {
    en: "Screens from Mau Heritage Hub's own code, running against a local database with invented staff (Minh, Lan, Hai, Tuan) and two invented stores. The camera is replaced by a test camera, so no face appears.",
    vi: "Các màn hình được chụp từ chính mã nguồn của Mau Heritage Hub, chạy trên cơ sở dữ liệu cục bộ với nhân viên giả định (Minh, Lan, Hải, Tuấn) và hai cửa hàng giả định. Camera được thay bằng camera thử nghiệm nên không có khuôn mặt thật nào xuất hiện.",
  },
  slides: [
    {
      image: "mau-heritage-hub/04-owner-stores",
      title: {
        en: "The owner sets up the stores",
        vi: "Chủ cửa hàng thiết lập từng cửa hàng",
      },
      text: {
        en: "Each store carries its own rules: how many people work at a time, the radius a check-in must come from, whether a check-in from elsewhere is refused or only flagged, and the cash in the safe when the store started using the app. Everything later (rosters, check-ins, the daily cash check) reads these settings, so a new store is a form, not code.",
        vi: "Mỗi cửa hàng có quy định riêng: số người làm cùng lúc, bán kính hợp lệ khi chấm công, chấm công từ nơi khác bị từ chối hay chỉ được đánh dấu, và số tiền trong két khi cửa hàng bắt đầu dùng ứng dụng. Mọi chức năng phía sau (lịch ca, chấm công, đối soát tiền mặt hằng ngày) đều đọc các thiết lập này, nên mở thêm cửa hàng chỉ cần điền một biểu mẫu, không cần viết thêm mã.",
      },
      src: `${MAU}: "the owner sets up two stores"`,
    },
    {
      image: "mau-heritage-hub/07-owner-person-face-enrolled",
      title: {
        en: "A person's profile, with consent before the face",
        vi: "Hồ sơ nhân viên: có sự đồng ý trước khi lưu khuôn mặt",
      },
      text: {
        en: "The owner adds a person with an employee code, the stores they work at and an hourly rate that applies from a chosen day. A face is sensitive personal data, so it is enrolled only after consent is recorded; withdrawing consent deletes the face for good, and a person who declines can sign in with their code and a PIN instead.",
        vi: "Chủ cửa hàng thêm nhân viên với mã nhân viên, các cửa hàng người đó làm việc và mức lương theo giờ áp dụng từ ngày được chọn. Khuôn mặt là dữ liệu cá nhân nhạy cảm, nên chỉ được đăng ký sau khi ghi nhận sự đồng ý; khi rút lại sự đồng ý, dữ liệu khuôn mặt bị xoá vĩnh viễn, và người không muốn dùng khuôn mặt có thể đăng nhập bằng mã nhân viên và mã PIN.",
      },
      src: `${MAU}: "the owner adds people with employee codes, records consent and enrols faces"`,
    },
    {
      image: "mau-heritage-hub/10-staff-open-profile",
      title: {
        en: "Staff open their profile with their face",
        vi: "Nhân viên mở hồ sơ bằng khuôn mặt",
      },
      text: {
        en: "On a shared store phone or their own, a staff member scans their face to open their profile: no password to remember or share. In this demo the camera is a test camera that hands the app a stand-in face, which is why the frame is dark.",
        vi: "Trên điện thoại chung của cửa hàng hoặc điện thoại cá nhân, nhân viên quét khuôn mặt để mở hồ sơ, không cần nhớ hay chia sẻ mật khẩu. Trong bản trình diễn này, camera là camera thử nghiệm cung cấp dữ liệu khuôn mặt mẫu cho ứng dụng, vì vậy khung hình có màu tối.",
      },
      src: `${MAU}: "Lan opens her profile with her face"`,
    },
    {
      image: "mau-heritage-hub/12-staff-unknown-face-refused",
      title: {
        en: "A face nobody enrolled is refused",
        vi: "Khuôn mặt chưa đăng ký bị từ chối",
      },
      text: {
        en: "A face that matches no enrolled person opens nothing; the screen asks to try again facing the camera, and a PIN remains the fallback.",
        vi: "Khuôn mặt không khớp với bất kỳ người nào đã đăng ký sẽ không mở được hồ sơ; màn hình mời người dùng thử lại và nhìn thẳng vào camera, đồng thời vẫn có lựa chọn đăng nhập bằng mã PIN.",
      },
      src: `${MAU}: "a face nobody enrolled is refused"`,
    },
    {
      image: "mau-heritage-hub/14-staff-full-shift",
      title: {
        en: "Staff sign up for next week's shifts",
        vi: "Nhân viên đăng ký ca cho tuần sau",
      },
      text: {
        en: "Sign-up for next week opens on a schedule the owner sets. Each shift shows its places left, and a full shift takes nobody else, so the headcount each store asked for holds without a manager counting by hand. A colleague who cannot work a shift gives it away with a one-time code; whoever enters the code takes it once a manager approves.",
        vi: "Việc đăng ký ca tuần sau mở theo lịch do chủ cửa hàng đặt. Mỗi ca hiển thị số suất còn lại, và ca đã đủ người sẽ không nhận thêm, nhờ đó số lượng nhân sự mỗi cửa hàng yêu cầu luôn được đảm bảo mà quản lý không phải đếm thủ công. Khi không thể làm một ca, nhân viên có thể nhường ca bằng một mã dùng một lần; người nhập mã sẽ nhận ca sau khi quản lý phê duyệt.",
      },
      src: `${MAU}: "people sign up for next week; a full shift takes no more"`,
    },
    {
      image: "mau-heritage-hub/17-staff-refused-wrong-place",
      title: {
        en: "Check-in checks the face and the place",
        vi: "Chấm công kiểm tra cả khuôn mặt và địa điểm",
      },
      text: {
        en: "Checking in needs both the person's face and the phone's location. Here the phone is far from the Hoi An store, whose rule is to refuse check-ins from elsewhere, so the check-in is turned down with the distance shown.",
        vi: "Khi chấm công, hệ thống kiểm tra cả khuôn mặt của nhân viên và định vị của điện thoại. Trong ví dụ này, điện thoại ở xa cửa hàng Hội An, nơi được thiết lập từ chối chấm công từ nơi khác, nên lượt chấm công bị từ chối và màn hình hiển thị khoảng cách.",
      },
      src: `${MAU}: "check-in: face + location, and the headcount holds"`,
    },
    {
      image: "mau-heritage-hub/21-manager-confirmed-log-short",
      title: {
        en: "The daily cash handover, confirmed by someone else",
        vi: "Bàn giao tiền mặt cuối ngày, do người khác xác nhận",
      },
      text: {
        en: "At the end of a shift the staff member logs takings, card payments, cash paid out and what is left in the safe, without seeing what the safe should hold. Someone else with the right to confirm (here Minh, the manager) then confirms the handover; nobody confirms their own. Only then does the app compare it with what the safe should hold and show the difference, here a shortfall.",
        vi: "Cuối ca, nhân viên ghi lại doanh thu, các khoản thanh toán thẻ, tiền chi ra và số tiền còn trong két, khi chưa xem số tiền két cần có. Sau đó một người khác có quyền xác nhận (trong ví dụ này là quản lý Minh) xác nhận bản bàn giao; không ai tự xác nhận bản bàn giao của mình. Chỉ khi đó ứng dụng mới đối chiếu với số tiền két cần có và hiển thị chênh lệch, trong ví dụ này là khoản thiếu hụt.",
      },
      src: `${MAU}: "Lan logs the day blind; Minh confirms it and sees the safe is short"`,
    },
    {
      image: "mau-heritage-hub/28-owner-pay-draft",
      title: {
        en: "A month's pay, worked out and explained",
        vi: "Lương tháng được tính và giải thích rõ ràng",
      },
      text: {
        en: "The owner works out the month: hours come from check-ins and bonuses from the store's pay rules, and a cash shortfall the owner recorded as a written decision is deducted as compensation, capped by law. Every person's line opens into the day-by-day reasons, hours from forgotten check-outs wait until someone confirms them, and no payslip is released until the owner approves.",
        vi: "Chủ cửa hàng tính lương tháng: số giờ lấy từ dữ liệu chấm công, tiền thưởng theo quy chế thưởng của cửa hàng, và khoản thiếu hụt tiền mặt mà chủ cửa hàng đã ghi nhận bằng quyết định bằng văn bản được khấu trừ làm khoản bồi thường, trong giới hạn pháp luật cho phép. Mỗi dòng lương đều có thể mở ra để xem chi tiết từng ngày; giờ làm từ những lần quên chấm công ra được giữ lại cho đến khi có người xác nhận, và phiếu lương chỉ được gửi đến nhân viên sau khi chủ cửa hàng phê duyệt.",
      },
      src: `${MAU}: "the owner works out last month's pay, enters insurance, approves"`,
    },
    {
      image: "mau-heritage-hub/30-staff-payslip",
      title: {
        en: "Each person reads their own payslip",
        vi: "Mỗi người xem phiếu lương của chính mình",
      },
      text: {
        en: "Once approved, staff see their payslip on their phone: base pay by store, bonuses and how they were shared, any bonus reduction with its reason, insurance and tax, and net pay, followed by every shift worked and the bonus regulation it was paid under.",
        vi: "Sau khi được phê duyệt, nhân viên xem phiếu lương trên điện thoại: lương cơ bản theo từng cửa hàng, tiền thưởng và cách chia thưởng, các khoản giảm thưởng kèm lý do, bảo hiểm và thuế, cùng lương thực nhận; bên dưới là toàn bộ các ca đã làm và quy chế thưởng được áp dụng.",
      },
      src: `${MAU}: "Lan reads the bonus regulation, then last month's payslip"`,
    },
    {
      image: "mau-heritage-hub/35-staff-today-vietnamese",
      title: {
        en: "Every screen in Vietnamese, one tap away",
        vi: "Mọi màn hình đều có tiếng Việt chỉ với một chạm",
      },
      text: {
        en: "The VI / EN switch turns the whole app into Vietnamese for the staff who prefer it; a test fails if any English line has no Vietnamese.",
        vi: "Nút VI / EN đưa toàn bộ ứng dụng sang tiếng Việt cho những nhân viên có nhu cầu; bộ kiểm thử sẽ báo lỗi nếu bất kỳ dòng tiếng Anh nào chưa có bản tiếng Việt.",
      },
      src: `${MAU}: "the same screen reads in Vietnamese at one tap"; src/i18n`,
    },
  ],
};
