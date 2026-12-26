// The products I built on my own, each with its own world on the home page and
// its own page at /work/<slug>. Same rules as the case studies in portfolio.ts:
// both languages for every text, and every figure listed in `figures` with the
// file in that product's repository it was read from; a test fails otherwise.
import type { T } from "./portfolio";

export interface Flagship {
  /** Also the slide deck's key, and the theme name in styles/worlds.css. */
  slug: string;
  name: string;
  /** What exists today: shipped, running, in development, designed, concept. */
  status: T;
  /** One line for the index, the CV and search results. */
  line: T;
  /** Two lines for the CV: what it does and what proves it. */
  cv: T;
  headline: T;
  intro: T;
  facts: { value: T; label: T }[];
  story: { title: T; text: T }[];
  /** What is not true yet, said plainly. */
  honest: T;
  tags: string[];
  /** Every figure used above, as written, and where it was read. */
  figures: Record<string, string>;
}

const same = (x: string): T => ({ en: x, vi: x });

const EXAM = "auto-trading-terminal docs/evidence/holdout-5-trend50-result.txt";
const TRADING_LOG =
  "auto-trading-terminal docs/evidence/RESULTS.md and intraday3-build.md";
const GAMES = "automated-game-livestream-engine src/games/index.js, src/core";
const VISOR =
  "iot-ai-visor docs/prototype/results/hardware.json, hardware/v1-v6";
const VOICE = "voice-studio README.md, goals-and-roadmap";

export const flagships: Flagship[] = [
  {
    slug: "auto-trading-terminal",
    name: "Auto Trading Terminal",
    status: {
      en: "Running on Binance with a small amount",
      vi: "Đang chạy trên Binance với số vốn nhỏ",
    },
    line: {
      en: "A Windows app that trades Binance spot on its own, after passing a locked exam on 300 random baskets of coins.",
      vi: "Ứng dụng Windows tự giao dịch Binance spot, sau khi vượt qua bài kiểm định khóa trước trên 300 danh mục coin ngẫu nhiên.",
    },
    cv: {
      en: "Windows app (TypeScript, Electron) that trades Binance spot by itself, with a stop order at the exchange on every position. Its rule passed a locked backtest on 300 random baskets of real prices, fees included: median 1.90× in three years against 1.36× for holding, with half the drawdown (39% against 81%).",
      vi: "Ứng dụng Windows (TypeScript, Electron) tự giao dịch Binance spot, mỗi vị thế có lệnh dừng lỗ tại sàn. Quy tắc giao dịch vượt qua kiểm định khóa trước trên 300 danh mục ngẫu nhiên với giá thật, đã tính phí: trung vị 1,90× sau ba năm so với 1,36× khi mua và giữ, mức sụt giảm bằng một nửa (39% so với 81%).",
    },
    headline: {
      en: "A trading bot that had to pass an exam it had never seen",
      vi: "Bot giao dịch phải vượt qua bài kiểm định trên dữ liệu chưa từng thấy",
    },
    intro: {
      en: "The rule, the pass marks and the test coins were fixed before the exam prices were read. Real prices from 2017 to 2026, 300 random baskets of 8 coins, three years each, every fee included.",
      vi: "Quy tắc, mức đạt và các đồng coin kiểm định đều được chốt trước khi đọc dữ liệu giá. Giá thật từ 2017 đến 2026, 300 danh mục ngẫu nhiên gồm 8 đồng coin, mỗi danh mục ba năm, đã tính mọi loại phí.",
    },
    facts: [
      {
        value: { en: "1.90×", vi: "1,90×" },
        label: {
          en: "typical money after three years; just holding: 1.36×",
          vi: "số tiền trung vị sau ba năm; mua và giữ: 1,36×",
        },
      },
      {
        value: { en: "1.09×", vi: "1,09×" },
        label: {
          en: "the unlucky tenth still ended here; just holding: 0.28×",
          vi: "mức của nhóm 10% kém may mắn nhất; mua và giữ: 0,28×",
        },
      },
      {
        value: { en: "39%", vi: "39%" },
        label: {
          en: "typical deepest fall on the way; just holding: 81%",
          vi: "mức sụt giảm sâu nhất trung vị; mua và giữ: 81%",
        },
      },
    ],
    story: [
      {
        title: { en: "It lost money first", vi: "Ban đầu là thua lỗ" },
        text: {
          en: "The first version traded forex, gold and Bitcoin together. In simulation it turned $10 into $8.44.",
          vi: "Phiên bản đầu giao dịch đồng thời ngoại hối, vàng và Bitcoin. Trong mô phỏng, 10 USD còn 8,44 USD.",
        },
      },
      {
        title: {
          en: "Trading faster was worse",
          vi: "Giao dịch nhanh hơn còn tệ hơn",
        },
        text: {
          en: "Even the best bot that traded within the day ended with 66 cents for each dollar once spreads and fees were charged.",
          vi: "Ngay cả bot giao dịch trong ngày tốt nhất cũng chỉ còn 66 cent trên mỗi đô la sau khi trừ chênh lệch giá và phí.",
        },
      },
      {
        title: {
          en: "The bot that taught itself failed",
          vi: "Bot tự học không đạt",
        },
        text: {
          en: "A bot that kept learning from its own trades sat a locked exam against simply holding, and failed. I dropped it.",
          vi: "Bot liên tục học từ chính giao dịch của mình đã thi một bài kiểm định khóa trước để so với việc chỉ nắm giữ, và không đạt. Tôi loại bỏ nó.",
        },
      },
      {
        title: {
          en: "One simple rule passed",
          vi: "Một quy tắc đơn giản đã đạt",
        },
        text: {
          en: "Own a coin while its price is above its 50-day average, hold cash when it is not. It passed all four pass marks, and still made money with every cost doubled.",
          vi: "Giữ coin khi giá nằm trên trung bình 50 ngày, giữ tiền mặt khi không. Quy tắc này đạt cả bốn mức yêu cầu và vẫn có lãi khi mọi chi phí tăng gấp đôi.",
        },
      },
      {
        title: {
          en: "Where it failed, it stays off",
          vi: "Không đạt ở đâu, tắt ở đó",
        },
        text: {
          en: "The same rule did not beat holding on stocks or gold, so the app does not use it there.",
          vi: "Cũng quy tắc đó không tốt hơn việc nắm giữ với cổ phiếu và vàng, nên ứng dụng không dùng nó ở hai thị trường này.",
        },
      },
      {
        title: {
          en: "Then the app had to match the maths",
          vi: "Sau đó ứng dụng phải khớp với tính toán",
        },
        text: {
          en: "The finished app, with every safety rule switched on, was replayed on 300 baskets and landed on the tested engine's result each time.",
          vi: "Ứng dụng hoàn chỉnh, bật đầy đủ các quy tắc an toàn, được chạy lại trên 300 danh mục và lần nào cũng khớp kết quả của bộ máy đã kiểm định.",
        },
      },
      {
        title: {
          en: "Built so it cannot run off with the money",
          vi: "Thiết kế để không thể làm mất tiền ngoài ý muốn",
        },
        text: {
          en: "It refuses an API key that can withdraw. Every position carries a stop order at the exchange itself, so it is protected even if my PC is off. Telegram tells me what it did and why.",
          vi: "Ứng dụng từ chối khóa API có quyền rút tiền. Mỗi vị thế có lệnh dừng lỗ đặt ngay tại sàn, nên vẫn được bảo vệ khi máy tính tắt. Telegram báo cho tôi ứng dụng đã làm gì và vì sao.",
        },
      },
    ],
    honest: {
      en: "These are backtests on real past prices, not live profit. The app now runs unattended on my own PC with a small amount. Past results do not promise future ones.",
      vi: "Đây là kết quả kiểm định trên giá quá khứ, không phải lợi nhuận thực tế. Ứng dụng hiện tự chạy trên máy tính của tôi với số vốn nhỏ. Kết quả quá khứ không bảo đảm cho tương lai.",
    },
    tags: ["TypeScript", "Electron", "Binance API", "Backtesting", "Telegram"],
    figures: {
      "300": EXAM,
      "2017": EXAM,
      "2026": EXAM,
      "8": EXAM,
      "1.90": EXAM,
      "1,90": EXAM,
      "1.36": EXAM,
      "1,36": EXAM,
      "1.09": EXAM,
      "1,09": EXAM,
      "0.28": EXAM,
      "0,28": EXAM,
      "39": EXAM,
      "81": EXAM,
      "50": EXAM,
      "10": TRADING_LOG,
      "8.44": TRADING_LOG,
      "8,44": TRADING_LOG,
      "66": TRADING_LOG,
    },
  },
  {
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
  },
  {
    slug: "ai-visor",
    name: "AI Visor",
    status: { en: "Designed and simulated", vi: "Đã thiết kế và mô phỏng" },
    line: {
      en: "A flip-up visor that names what you see, guides your hands and translates a conversation. CAD, electronics and app designed together.",
      vi: "Kính lật đeo đầu nhận biết vật trước mắt, hướng dẫn thao tác và dịch hội thoại. Cơ khí, điện tử và ứng dụng được thiết kế đồng bộ.",
    },
    cv: {
      en: "Flip-up AI visor on an ESP32-S3: mechanical design as code, optics, wiring and power budget, checked in software for collisions, balance and battery life across 6 versions.",
      vi: "Kính AI lật dùng ESP32-S3: thiết kế cơ khí bằng mã nguồn, quang học, sơ đồ dây và cân đối nguồn, kiểm tra bằng phần mềm về va chạm, cân bằng và thời lượng pin qua 6 phiên bản.",
    },
    headline: {
      en: "Flip it down and the AI sees what you see",
      vi: "Lật kính xuống, AI thấy điều bạn thấy",
    },
    intro: {
      en: "For work at a bench, where the help is always on another screen. Flip the front down to see labels, the next step or subtitles on what is in front of you. Flip it up and it gets out of the way.",
      vi: "Dành cho lúc làm việc với đồ thật, khi phần trợ giúp luôn nằm ở một màn hình khác. Lật xuống để thấy nhãn, bước tiếp theo hoặc phụ đề ngay trên những gì trước mắt. Lật lên là không còn vướng.",
    },
    facts: [
      {
        value: same("6"),
        label: {
          en: "full design versions in CAD",
          vi: "phiên bản thiết kế CAD hoàn chỉnh",
        },
      },
      {
        value: { en: "387 g", vi: "387 g" },
        label: {
          en: "computed weight, battery included",
          vi: "khối lượng tính toán, gồm cả pin",
        },
      },
      {
        value: same("ESP32-S3"),
        label: {
          en: "runs the camera, screen and buttons",
          vi: "điều khiển camera, màn hình và nút bấm",
        },
      },
    ],
    story: [
      {
        title: {
          en: "The whole thing is code",
          vi: "Toàn bộ thiết kế là mã nguồn",
        },
        text: {
          en: "Every part is generated from one parameter file. Change the lens, and the housing, hinge and strap follow. The 3D model on this page is that same export.",
          vi: "Mọi chi tiết được sinh từ một tệp tham số. Đổi thấu kính thì vỏ, bản lề và dây đeo tự thay đổi theo. Mô hình 3D trên trang này chính là bản xuất từ đó.",
        },
      },
      {
        title: {
          en: "Checked before a gram of plastic",
          vi: "Kiểm tra trước khi tốn một gam nhựa",
        },
        text: {
          en: "Each version is tested in software for parts that collide, the hinge's full swing, the optics, wall thickness, balance on the head, battery life and pin use.",
          vi: "Mỗi phiên bản được kiểm tra bằng phần mềm: va chạm giữa các chi tiết, hành trình bản lề, quang học, độ dày thành, độ cân bằng trên đầu, thời lượng pin và số chân tín hiệu.",
        },
      },
      {
        title: { en: "Made to be repaired", vi: "Thiết kế để sửa được" },
        text: {
          en: "Camera, screen, battery and sensors are separate plug-in modules. Any one of them comes out without touching the rest.",
          vi: "Camera, màn hình, pin và cảm biến là các mô-đun cắm rời. Có thể tháo từng mô-đun mà không đụng tới phần còn lại.",
        },
      },
      {
        title: { en: "Private by default", vi: "Riêng tư theo mặc định" },
        text: {
          en: "Sound is thrown away once it becomes text, and a photo is kept only when the wearer chooses to.",
          vi: "Âm thanh bị xóa ngay khi chuyển thành văn bản, và ảnh chỉ được giữ khi người đeo muốn.",
        },
      },
    ],
    honest: {
      en: "No unit has been printed yet. The weight and every check are computed from the design.",
      vi: "Chưa có chiếc nào được in ra. Khối lượng và mọi kết quả kiểm tra đều được tính từ bản thiết kế.",
    },
    tags: ["CadQuery", "ESP32-S3", "Optics", "Python", "3D printing"],
    figures: { "6": VISOR, "387": VISOR },
  },
  {
    slug: "voice-studio",
    name: "Voice Studio",
    status: { en: "First version shipped", vi: "Đã phát hành phiên bản đầu" },
    line: {
      en: "An offline Vietnamese AI voice studio for Windows that listens back to every sentence it speaks.",
      vi: "Phần mềm giọng đọc AI tiếng Việt chạy offline trên Windows, tự nghe lại từng câu vừa đọc.",
    },
    cv: {
      en: "Offline Vietnamese voiceover app for Windows (Python, ONNX) that transcribes every sentence back to catch its own mistakes, with consent-based voice cloning and video export.",
      vi: "Ứng dụng lồng tiếng Việt chạy offline trên Windows (Python, ONNX), tự chuyển từng câu ngược thành văn bản để bắt lỗi, nhân bản giọng khi có sự đồng ý và xuất video.",
    },
    headline: {
      en: "It speaks Vietnamese, then checks itself",
      vi: "Đọc tiếng Việt rồi tự kiểm tra",
    },
    intro: {
      en: "Paste a script and get a voiceover with laughs, sighs, pauses and scene changes. Every sentence is transcribed back and compared with the script, so mistakes are marked before you hear them.",
      vi: "Dán kịch bản và nhận bản lồng tiếng có tiếng cười, thở dài, ngắt nghỉ và chuyển cảnh. Từng câu được chuyển ngược thành văn bản để so với kịch bản, nên lỗi được đánh dấu trước khi bạn nghe thấy.",
    },
    facts: [
      {
        value: { en: "$0", vi: "0 đồng" },
        label: { en: "a month to run", vi: "chi phí mỗi tháng" },
      },
      {
        value: same("Offline"),
        label: {
          en: "after a one-time 0.8 GB download",
          vi: "sau một lần tải 0,8 GB",
        },
      },
      {
        value: same("MP3 · SRT · MP4"),
        label: {
          en: "voice, subtitles and finished video",
          vi: "giọng đọc, phụ đề và video hoàn chỉnh",
        },
      },
    ],
    story: [
      {
        title: {
          en: "Only the bad sentence is redone",
          vi: "Chỉ làm lại câu bị lỗi",
        },
        text: {
          en: "Change one line and only that line is spoken again. Several takes are made and the one closest to the script is kept.",
          vi: "Sửa một dòng thì chỉ dòng đó được đọc lại. Phần mềm tạo nhiều lượt đọc và giữ lượt sát kịch bản nhất.",
        },
      },
      {
        title: {
          en: "A dictionary for stubborn words",
          vi: "Từ điển cho những từ khó đọc",
        },
        text: {
          en: "Brand names and English words get a spelling the voice can say. The subtitles keep the original.",
          vi: "Tên thương hiệu và từ tiếng Anh được ghi cách đọc phù hợp. Phụ đề vẫn giữ chữ gốc.",
        },
      },
      {
        title: {
          en: "Cloning asks for consent",
          vi: "Nhân bản giọng phải có sự đồng ý",
        },
        text: {
          en: "A voice can be cloned from a short sample, and only once the owner's name and agreement are recorded.",
          vi: "Có thể nhân bản giọng từ một đoạn mẫu ngắn, và chỉ khi đã ghi nhận họ tên cùng sự đồng ý của chủ giọng.",
        },
      },
      {
        title: {
          en: "Straight to a finished video",
          vi: "Ra thẳng video hoàn chỉnh",
        },
        text: {
          en: "Drop in clips and music, type a line for each clip, and export a vertical video with subtitles.",
          vi: "Thêm các đoạn phim và nhạc, gõ lời cho từng đoạn, rồi xuất video dọc kèm phụ đề.",
        },
      },
    ],
    honest: {
      en: "The speech model is VieNeu-TTS, an open model. The studio around it (checking, expression, dictionary, consent, video) is mine.",
      vi: "Mô hình giọng đọc là VieNeu-TTS, một mô hình mở. Phần studio xung quanh (kiểm tra, biểu cảm, từ điển, xác nhận đồng ý, dựng video) do tôi xây dựng.",
    },
    tags: ["Python", "ONNX Runtime", "Speech recognition", "FFmpeg", "Windows"],
    figures: { "0": VOICE, "0.8": VOICE, "0,8": VOICE },
  },
  {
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
  },
  {
    slug: "firmware-hub",
    name: "Firmware Hub",
    status: { en: "In development", vi: "Đang phát triển" },
    line: {
      en: "A private factory for my devices: sign a release, flash a board from the browser, update it over the air.",
      vi: "Nhà máy riêng cho thiết bị của tôi: ký bản phát hành, nạp bo mạch từ trình duyệt, cập nhật từ xa.",
    },
    cv: {
      en: "Signed firmware releases, browser flashing over USB, a certificate per device and over-the-air updates.",
      vi: "Phát hành firmware có chữ ký, nạp qua USB từ trình duyệt, chứng chỉ cho từng thiết bị và cập nhật từ xa.",
    },
    headline: {
      en: "Plug in a blank board, unplug a finished product",
      vi: "Cắm bo mạch trống, rút ra sản phẩm hoàn chỉnh",
    },
    intro: {
      en: "Every device I design needs the same factory line. The hub is that line, in one browser page, shared by all of them.",
      vi: "Thiết bị nào tôi thiết kế cũng cần cùng một dây chuyền sản xuất. Hub chính là dây chuyền đó, gói trong một trang web dùng chung cho tất cả.",
    },
    facts: [
      {
        value: { en: "Signed", vi: "Có chữ ký" },
        label: {
          en: "a device refuses firmware I did not sign",
          vi: "thiết bị từ chối firmware không do tôi ký",
        },
      },
      {
        value: { en: "One each", vi: "Mỗi máy một" },
        label: {
          en: "every unit has its own certificate",
          vi: "chứng chỉ riêng cho từng thiết bị",
        },
      },
      {
        value: { en: "USB", vi: "USB" },
        label: {
          en: "flashed from the browser, no tools installed",
          vi: "nạp từ trình duyệt, không cần cài công cụ",
        },
      },
    ],
    story: [
      {
        title: { en: "Release", vi: "Phát hành" },
        text: {
          en: "A product's build pipeline signs its firmware and publishes it to a test, beta or stable channel. A published release is never edited.",
          vi: "Quy trình dựng của từng sản phẩm ký firmware và phát hành vào kênh thử nghiệm, beta hoặc ổn định. Bản đã phát hành không bao giờ bị sửa.",
        },
      },
      {
        title: { en: "Flash and register", vi: "Nạp và đăng ký" },
        text: {
          en: "Plug the board in. The page installs the firmware, gives the unit its identity and prints its pairing label.",
          vi: "Cắm bo mạch vào. Trang web cài firmware, cấp danh tính cho thiết bị và in nhãn ghép nối.",
        },
      },
      {
        title: { en: "Update in the field", vi: "Cập nhật khi đã sử dụng" },
        text: {
          en: "Units ask for their newest release by themselves, and a lost one can be shut out.",
          vi: "Thiết bị tự hỏi bản mới nhất, và thiết bị thất lạc có thể bị chặn.",
        },
      },
    ],
    honest: {
      en: "The design and the contract between hub and devices are written; the hub itself is being built.",
      vi: "Thiết kế và giao ước giữa hub với thiết bị đã hoàn thành; bản thân hub đang được xây dựng.",
    },
    tags: ["ESP32", "WebSerial", "Signed updates", "Supabase"],
    figures: {},
  },
];

export const flagship = (slug: string): Flagship => {
  const f = flagships.find((x) => x.slug === slug);
  if (!f) throw new Error(`no flagship "${slug}"`);
  return f;
};

// The Live Game Engine's games, in the order the wall shows them. Each has a
// clip and a still in public/media/games (docs/media.md says how to remake them).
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
