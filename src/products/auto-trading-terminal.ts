import type { Deck, Flagship } from "./types";

const EXAM =
  "auto-trading-terminal@aeeeb20 docs/evidence/holdout-5-trend50-result.txt";
const TRADING_LOG =
  "auto-trading-terminal@aeeeb20 docs/evidence/RESULTS.md and intraday3-build.md";
const ATT = "auto-trading-terminal@b492cd4 docs/design";

export const product: Flagship = {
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
};

export const deck: Deck = {
  note: {
    en: "The app's own screens filled with made-up demo data. None of these balances, gains or accounts are real.",
    vi: "Giao diện thật của ứng dụng với dữ liệu mẫu tự tạo. Không có số dư, khoản lãi hay tài khoản nào ở đây là thật.",
  },
  slides: [
    {
      image: "auto-trading-terminal/01-session",
      title: {
        en: "One account at a glance (demo data)",
        vi: "Toàn cảnh một tài khoản (dữ liệu mẫu)",
      },
      text: {
        en: "The bot's money against simply holding the same coins, then every coin with its trend line, its stop order at the exchange and the reason for the last decision in plain words. A gap in the chart means nothing was recorded, so nothing is drawn.",
        vi: "Số tiền của bot so với việc chỉ nắm giữ cùng các đồng coin, kèm từng đồng coin với đường xu hướng, lệnh dừng lỗ tại sàn và lý do của quyết định gần nhất bằng lời dễ hiểu. Khoảng trống trên biểu đồ nghĩa là không có dữ liệu ghi nhận nên không vẽ gì.",
      },
      src: `${ATT}: 01-session`,
    },
    {
      image: "auto-trading-terminal/02-overview",
      title: {
        en: "Several accounts, one screen (demo data)",
        vi: "Nhiều tài khoản trên một màn hình (dữ liệu mẫu)",
      },
      text: {
        en: "Each session trades on its own key with its own limits. The overview adds them up and puts the one that needs attention at the very top, with the button that fixes it.",
        vi: "Mỗi phiên giao dịch bằng khóa riêng với giới hạn riêng. Trang tổng quan cộng dồn tất cả và đưa phiên cần xử lý lên trên cùng, kèm nút để khắc phục.",
      },
      src: `${ATT}: 02-overview`,
    },
    {
      image: "auto-trading-terminal/03-add-key",
      title: {
        en: "Setting up a key that cannot withdraw",
        vi: "Tạo khóa không thể rút tiền",
      },
      text: {
        en: "The app walks through making the exchange key and names every permission to leave unticked. A key that could withdraw or transfer money is refused.",
        vi: "Ứng dụng hướng dẫn từng bước tạo khóa trên sàn và nêu rõ những quyền không được chọn. Khóa có thể rút hoặc chuyển tiền sẽ bị từ chối.",
      },
      src: `${ATT}: 03-add-key`,
    },
  ],
};
