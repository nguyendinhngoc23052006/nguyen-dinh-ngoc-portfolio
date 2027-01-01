// The home page's own words, its menu, and the owner's contact details.
import type { T } from "../text";

export const SITE_URL = "https://nguyendinhngoc.dev";

export const aboutIntro: T = {
  en: "I study international economics at Foreign Trade University and taught myself engineering by needing things that did not exist. I ran the stores before I wrote their software, learned labour law before I calculated anyone's pay, and learned optics before I placed a lens. I direct AI agents as my engineering team; the design, the hard decisions and the final check are mine.",
  vi: "Tôi học Kinh tế quốc tế tại Đại học Ngoại thương và tự học kỹ thuật vì cần những thứ chưa ai làm sẵn. Tôi quản lý cửa hàng trước khi viết phần mềm cho cửa hàng, tìm hiểu pháp luật lao động trước khi tính lương cho người khác, và học quang học trước khi đặt một thấu kính. Tôi điều phối các AI agent như đội ngũ kỹ sư của mình; thiết kế, quyết định khó và khâu kiểm tra cuối cùng là của tôi.",
};

// Traits shown on the site's About section.
export const traits: { label: T; note: T }[] = [
  {
    label: { en: "Designs the whole system", vi: "Thiết kế toàn bộ hệ thống" },
    note: {
      en: "The model, the rules no setting can switch off, the data and the screens are my design decisions; the pay and HR rules follow each company's own regulations and the law.",
      vi: "Mô hình, các nguyên tắc không thể tắt bằng cấu hình, dữ liệu và giao diện đều do tôi thiết kế; các quy tắc tiền lương và nhân sự tuân theo quy chế của từng doanh nghiệp và pháp luật.",
    },
  },
  {
    label: {
      en: "Solo developer, with agents",
      vi: "Phát triển độc lập cùng agent AI",
    },
    note: {
      en: "I solo-developed each system. Agents write code to my written specification; nothing I or an agent writes ships until I have reviewed and tested it.",
      vi: "Mỗi hệ thống do tôi phát triển độc lập. Các agent viết mã theo đặc tả do tôi soạn; mọi thay đổi do tôi hoặc agent viết chỉ được phát hành sau khi tôi rà soát và kiểm thử.",
    },
  },
  {
    label: { en: "Learns a new field fast", vi: "Tiếp thu lĩnh vực mới nhanh" },
    note: {
      en: "Labour law, cash control, pay regulations, database security, face recognition: each learned from published sources when a system needed it, then turned into rules the code enforces.",
      vi: "Pháp luật lao động, kiểm soát tiền mặt, quy chế tiền lương, bảo mật cơ sở dữ liệu, nhận diện khuôn mặt: mỗi lĩnh vực được tôi tự nghiên cứu từ nguồn đã công bố khi hệ thống cần, rồi chuyển thành quy tắc do mã nguồn bảo đảm.",
    },
  },
  {
    label: {
      en: "A sense for the whole business",
      vi: "Nắm bắt toàn diện hoạt động doanh nghiệp",
    },
    note: {
      en: "I ran the stores and wrote the procedures before writing software for them, so the hard calls are business and legal judgement: no fines, a CV is never rejected just for not mentioning something, nobody counts cash knowing the expected amount.",
      vi: "Tôi trực tiếp vận hành cửa hàng và soạn quy trình trước khi viết phần mềm, nên các quyết định quan trọng dựa trên hiểu biết kinh doanh và pháp luật: không áp dụng tiền phạt, không loại CV chỉ vì không đề cập, không ai đếm tiền khi đã biết trước số dự kiến.",
    },
  },
];

// "/cv" is the English CV; pages in Vietnamese link "/cv/vi" instead.
export const navLinks: { href: string; label: T }[] = [
  { href: "#work", label: { en: "For work", vi: "Cho công việc" } },
  { href: "#own", label: { en: "My own", vi: "Sản phẩm riêng" } },
  { href: "#method", label: { en: "How I work", vi: "Cách làm việc" } },
  { href: "#about", label: { en: "About", vi: "Giới thiệu" } },
  { href: "/cv", label: { en: "CV", vi: "CV" } },
  { href: "#contact", label: { en: "Contact", vi: "Liên hệ" } },
];

export const contactInfo = {
  // Shown on the site and the CV only when filled in.
  phone: "+84 339 497 255",
  email: "nguyendinhngoc23052006@gmail.com",
  github: "https://github.com/nguyendinhngoc23052006",
  location: "Hanoi, Vietnam",
};

// Every word on the home page that is not content above: the page reads its
// labels from here in the visitor's language, so /, /vi and the tests share one
// source. "{n}" and "{title}" are filled in by the page; "\n" separates items.
export const home = {
  description: {
    en: "Nguyen Dinh Ngoc (Jade) designs and builds whole products alone: a trading terminal, live 3D games, an AI visor, a Vietnamese voice studio and the business systems companies run on. Hanoi, open to remote.",
    vi: "Nguyễn Đình Ngọc (Jade) một mình thiết kế và xây dựng trọn vẹn sản phẩm: ứng dụng giao dịch tự động, game 3D cho livestream, kính AI, phần mềm giọng đọc tiếng Việt và các hệ thống doanh nghiệp đang vận hành. Hà Nội, sẵn sàng làm việc từ xa.",
  },
  title: {
    en: "Jade — Full-stack Developer | Nguyen Dinh Ngoc",
    vi: "Jade — Lập trình viên Full-stack | Nguyễn Đình Ngọc",
  },
  name: { en: "Nguyen Dinh Ngoc", vi: "Nguyễn Đình Ngọc" },
  role: { en: "Full-stack Developer", vi: "Lập trình viên Full-stack" },
  claim: {
    en: "{n} products. One developer, end to end.",
    vi: "{n} sản phẩm. Một người làm, từ đầu đến cuối.",
  },
  heroText: {
    en: "Business systems, desktop apps, AI, games and hardware. I design it, build it, test it and ship it myself.",
    vi: "Hệ thống doanh nghiệp, ứng dụng máy tính, AI, game và phần cứng. Tôi tự thiết kế, xây dựng, kiểm thử và phát hành.",
  },
  kicker: {
    en: "Portfolio · Hanoi, Vietnam",
    vi: "Portfolio · Hà Nội, Việt Nam",
  },
  ranCompanies: {
    en: "systems ran real companies",
    vi: "hệ thống đã vận hành tại doanh nghiệp",
  },
  builtMyself: {
    en: "products built for myself",
    vi: "sản phẩm tự xây dựng",
  },
  remote: { en: "Open to remote work", vi: "Sẵn sàng làm việc từ xa" },
  scroll: { en: "Scroll", vi: "Cuộn xuống" },
  ngoc: {
    en: "Ngọc is Vietnamese for jade.",
    vi: "Ngọc, trong tiếng Anh là Jade.",
  },
  otherLanguage: { en: "Tiếng Việt", vi: "English" },
  menu: { en: "Menu", vi: "Danh mục" },
  mainNav: { en: "Main navigation", vi: "Điều hướng chính" },
  skip: { en: "Skip to content", vi: "Chuyển đến nội dung" },
  seeBuilt: { en: "See the work", vi: "Xem sản phẩm" },
  cvButton: { en: "Read my CV", vi: "Xem CV" },
  avatarAlt: { en: "Jade, Nguyen Dinh Ngoc", vi: "Jade, Nguyễn Đình Ngọc" },
  pause: { en: "Pause", vi: "Tạm dừng" },
  resume: { en: "Play", vi: "Chạy tiếp" },
  workHeading: {
    en: "Built for the companies I worked at",
    vi: "Xây dựng cho nơi tôi làm việc",
  },
  workIntro: {
    en: "Real people clocked in, got hired and got paid through these. I was the only developer on all three.",
    vi: "Nhân viên đã chấm công, được tuyển và nhận lương qua các hệ thống này. Tôi là lập trình viên duy nhất của cả ba.",
  },
  ownHeading: { en: "Built for myself", vi: "Xây dựng cho chính tôi" },
  ownIntro: {
    en: "Nobody asked for these. I wanted them to exist, so I made them, alone and end to end.",
    vi: "Không ai yêu cầu. Tôi muốn chúng tồn tại nên đã tự làm, một mình, từ đầu đến cuối.",
  },
  indexName: { en: "Index", vi: "Danh mục" },
  methodName: { en: "How I work", vi: "Cách làm việc" },
  aboutName: { en: "About", vi: "Giới thiệu" },
  atWork: { en: "Built at work", vi: "Xây dựng cho công việc" },
  readCase: { en: "Read the case study", vi: "Đọc chi tiết" },
  fullStory: { en: "The full story", vi: "Xem toàn bộ câu chuyện" },
  howGotThere: { en: "How it got there", vi: "Hành trình đi đến kết quả" },
  honest: { en: "To be clear", vi: "Nói rõ thêm" },
  line: {
    en: "Never crosses this line",
    vi: "Không bao giờ vượt qua ranh giới này",
  },
  lineItems: {
    en: "code, keys, prompts, logs",
    vi: "mã nguồn, khóa, câu lệnh, nhật ký",
  },
  platformSide: { en: "The platform", vi: "Nền tảng" },
  platformItems: {
    en: "Accounts and teams\nAgent and routing settings\nApprovals\nUsage counts",
    vi: "Tài khoản và nhóm\nCấu hình agent và định tuyến\nPhê duyệt\nSố lượng sử dụng",
  },
  yourSide: { en: "Your side", vi: "Phía bạn" },
  yourItems: {
    en: "Your code and files\nYour model keys\nThe agents, on your machines\nEvery log and result",
    vi: "Mã nguồn và tệp của bạn\nKhóa mô hình của bạn\nCác agent chạy trên máy của bạn\nToàn bộ nhật ký và kết quả",
  },
  projectsHeading: { en: "Free to open right now", vi: "Mở ra dùng ngay" },
  projectsIntro: {
    en: "Public sites and tools, with their source on GitHub.",
    vi: "Các trang web và công cụ công khai, kèm mã nguồn trên GitHub.",
  },
  live: { en: "Open it", vi: "Mở trang" },
  source: { en: "Source", vi: "Mã nguồn" },
  seeInUse: {
    en: "See it in use ({n} screens)",
    vi: "Xem giao diện thực tế ({n} màn hình)",
  },
  deckLabel: { en: "{title} screens", vi: "Màn hình {title}" },
  closeDeck: { en: "Close {title} screens", vi: "Đóng màn hình {title}" },
  methodHeading: {
    en: "AI agents build. Gates decide what ships.",
    vi: "AI agent xây dựng. Các bước kiểm soát quyết định điều gì được phát hành.",
  },
  methodIntro: {
    en: "This is how one person ships this much without shipping junk: the agents are never simply trusted.",
    vi: "Đây là cách một người làm được nhiều sản phẩm mà vẫn giữ chất lượng: không bao giờ chỉ dựa vào việc tin agent.",
  },
  verifyHeading: {
    en: "How I know the agent did what it says",
    vi: "Cách tôi kiểm chứng agent đã làm đúng như báo cáo",
  },
  shipHeading: {
    en: "How each system ships",
    vi: "Cách từng hệ thống được phát hành",
  },
  everySystem: { en: "On every system:", vi: "Trên mọi hệ thống:" },
  aboutHeading: {
    en: "Economics student, self-taught engineer",
    vi: "Sinh viên kinh tế, kỹ sư tự học",
  },
  stackHeading: { en: "What I work with", vi: "Công nghệ tôi sử dụng" },
  contactHeading: {
    en: "Have something hard to build?",
    vi: "Bạn có bài toán khó cần giải?",
  },
  phone: { en: "Phone", vi: "Điện thoại" },
  footer: {
    en: "Designed and built by Jade, Hanoi",
    vi: "Thiết kế và xây dựng bởi Jade, Hà Nội",
  },
} satisfies Record<string, T>;
