import { same } from "../text";
import type { Deck, Flagship } from "./types";

const GAMES = "automated-game-livestream-engine src/games/index.js, src/core";
const LGE = "automated-game-livestream-engine tools/render/peek.mjs";

export const product: Flagship = {
  slug: "live-game-engine",
  name: "Live Game Engine",
  status: {
    en: "In development, playable in practice mode",
    vi: "Đang phát triển, đã chơi được ở chế độ thử",
  },
  line: {
    en: "Twelve 3D games that TikTok LIVE viewers play from the comments, run from one computer.",
    vi: "Mười hai game 3D để người xem TikTok LIVE chơi ngay từ phần bình luận, chạy trên một máy tính.",
  },
  cv: {
    en: "Desktop app (Electron, three.js) with 12 3D games that viewers play from the comments of a livestream, an AI announcer in two languages, and shows that restart themselves after a crash.",
    vi: "Ứng dụng máy tính (Electron, three.js) gồm 12 game 3D để người xem chơi ngay từ phần bình luận livestream, có bình luận viên AI hai ngôn ngữ và tự khởi động lại khi gặp sự cố.",
  },
  headline: {
    en: "Twelve 3D games the audience plays from the comments",
    vi: "Mười hai game 3D để khán giả chơi ngay từ phần bình luận",
  },
  intro: {
    en: "A desktop app that hosts game shows on TikTok LIVE. Viewers join with a comment, a like or a gift, become characters in the match, and an announcer calls the action in English or Vietnamese.",
    vi: "Ứng dụng máy tính tổ chức các chương trình game trên TikTok LIVE. Người xem tham gia bằng bình luận, lượt thích hoặc quà tặng, trở thành nhân vật trong trận, và một bình luận viên tường thuật bằng tiếng Việt hoặc tiếng Anh.",
  },
  facts: [
    {
      value: same("12"),
      label: {
        en: "3D games on one shared engine",
        vi: "game 3D trên cùng một bộ máy",
      },
    },
    {
      value: same("1080×1920"),
      label: {
        en: "picture drawn for every show",
        vi: "hình ảnh cho mỗi chương trình",
      },
    },
    {
      value: { en: "No one", vi: "Không ai" },
      label: {
        en: "has to host: the show runs itself",
        vi: "phải dẫn: chương trình tự vận hành",
      },
    },
  ],
  story: [
    {
      title: {
        en: "The crowd is the controller",
        vi: "Khán giả là tay cầm điều khiển",
      },
      text: {
        en: "Type a number to back a fighter, tap to charge an attack, send a gift to call an ultimate. Every screen says what to do next, because a viewer may have arrived one second ago.",
        vi: "Gõ số để ủng hộ một đấu sĩ, chạm để tích lực tấn công, tặng quà để gọi tuyệt chiêu. Màn hình luôn chỉ rõ việc cần làm tiếp theo, vì có người vừa mới vào xem một giây trước.",
      },
    },
    {
      title: {
        en: "No two rounds look the same",
        vi: "Không có hai ván nào giống nhau",
      },
      text: {
        en: "One seed rolls the map, weather, light, camera and rule twists. The same seed rebuilds the same round, so any bug can be replayed.",
        vi: "Một mã khởi tạo quyết định bản đồ, thời tiết, ánh sáng, góc máy và luật biến thể. Cùng một mã sẽ dựng lại đúng ván đó, nên lỗi nào cũng có thể tái hiện.",
      },
    },
    {
      title: {
        en: "Shows that survive a crash",
        vi: "Chương trình không chết khi gặp sự cố",
      },
      text: {
        en: "Each show runs as its own process and writes an event log. If one stops, a supervisor restarts it from that log while the others carry on.",
        vi: "Mỗi chương trình chạy trong một tiến trình riêng và ghi nhật ký sự kiện. Nếu một chương trình dừng, bộ giám sát khởi động lại từ nhật ký đó, còn các chương trình khác vẫn tiếp tục.",
      },
    },
    {
      title: { en: "My own event reader", vi: "Bộ đọc sự kiện tự viết" },
      text: {
        en: "Comments, likes and gifts are decoded from the live page by code I wrote, with no paid middleman service.",
        vi: "Bình luận, lượt thích và quà tặng được giải mã từ trang livestream bằng mã do tôi viết, không qua dịch vụ trung gian trả phí.",
      },
    },
  ],
  honest: {
    en: "The footage here is the real engine playing to a simulated audience. The first public live shows are the next milestone.",
    vi: "Hình ảnh ở đây là bộ máy thật chạy với khán giả mô phỏng. Các buổi livestream công khai đầu tiên là cột mốc tiếp theo.",
  },
  tags: ["Electron", "three.js", "WebGL", "Protobuf", "Text-to-speech"],
  figures: { "12": GAMES, "1080": GAMES, "1920": GAMES },
};

export const deck: Deck = {
  note: {
    en: "Frames from the real engine with a simulated audience. The viewers, gifts and comments are generated.",
    vi: "Khung hình từ bộ máy thật với khán giả mô phỏng. Người xem, quà tặng và bình luận đều do phần mềm tạo ra.",
  },
  slides: [
    {
      image: "live-game-engine/01-boss-raid",
      title: {
        en: "Boss Raid: the whole chat against one giant",
        vi: "Boss Raid: cả khung chat đấu với một con trùm",
      },
      text: {
        en: "Every tap and comment lands as damage. When the boss winds up a slam, the screen tells the crowd what stops it.",
        vi: "Mỗi lượt chạm và bình luận đều gây sát thương. Khi trùm chuẩn bị ra đòn, màn hình chỉ cho khán giả cách chặn lại.",
      },
      src: `${LGE}: 01-boss-raid`,
    },
    {
      image: "live-game-engine/02-football",
      title: {
        en: "Football Showdown: viewers are the players",
        vi: "Football Showdown: người xem chính là cầu thủ",
      },
      text: {
        en: "Viewers who join take a place on the pitch, and heroes from history and myth fill the rest. Here Boudica has just scored.",
        vi: "Người xem tham gia sẽ có vị trí trên sân, phần còn lại do các nhân vật lịch sử và thần thoại đảm nhận. Trong hình, Boudica vừa ghi bàn.",
      },
      src: `${LGE}: 02-football`,
    },
    {
      image: "live-game-engine/03-champion",
      title: {
        en: "Champion Clash: a big gift changes the camera",
        vi: "Champion Clash: món quà lớn đổi cả góc máy",
      },
      text: {
        en: "A large gift summons a titan and the camera dives in on it. Balance rules keep a single gift from deciding the match.",
        vi: "Món quà lớn triệu hồi một người khổng lồ và máy quay lao cận cảnh. Luật cân bằng không để một món quà quyết định cả trận.",
      },
      src: `${LGE}: 03-champion`,
    },
    {
      image: "live-game-engine/04-survivors",
      title: {
        en: "Arena Survivors: last one standing",
        vi: "Arena Survivors: người trụ lại cuối cùng",
      },
      text: {
        en: "Everyone fights for themselves while the arena shrinks. The panel on the left always lists what each gift does.",
        vi: "Mỗi người tự chiến đấu trong khi đấu trường thu hẹp dần. Bảng bên trái luôn cho biết từng món quà có tác dụng gì.",
      },
      src: `${LGE}: 04-survivors`,
    },
  ],
};

/** The games, in the order the wall shows them. Each has a clip and a still in public/media/games (docs/media.md). */
export const games = [
  { id: "champion-clash", name: "Champion Clash" },
  { id: "boss-raid", name: "Boss Raid" },
  { id: "football-showdown", name: "Football Showdown" },
  { id: "castle-siege", name: "Castle Siege" },
  { id: "arena-survivors", name: "Arena Survivors" },
  { id: "lane-rush", name: "Lane Rush" },
  { id: "spirit-garden", name: "Spirit Garden" },
  { id: "penalty-kings", name: "Penalty Kings" },
  { id: "tug-titans", name: "Tug Titans" },
  { id: "color-conquest", name: "Color Conquest" },
  { id: "boat-race", name: "Boat Race" },
  { id: "tree-climb", name: "Tree Climb" },
];
