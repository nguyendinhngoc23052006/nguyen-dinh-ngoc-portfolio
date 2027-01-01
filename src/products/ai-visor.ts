import { same } from "../text";
import type { Deck, Flagship } from "./types";

const VISOR =
  "iot-ai-visor@acb8e11 docs/prototype/results/hardware.json, hardware/v1-v6";
const VSR = "iot-ai-visor@acb8e11 hardware/v6, rendered from its CAD model";

export const product: Flagship = {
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
};

export const deck: Deck = {
  note: {
    en: "Pictures rendered from the sixth version's CAD model. No unit has been printed yet.",
    vi: "Hình dựng từ mô hình CAD của phiên bản thứ sáu. Chưa có chiếc nào được in ra.",
  },
  slides: [
    {
      image: "ai-visor/01-down",
      title: {
        en: "Down: both eyes on one screen",
        vi: "Lật xuống: hai mắt cùng nhìn một màn hình",
      },
      text: {
        en: "The front holds the camera, screen, mirror and lens. The picture is folded by the mirror so the front can stay shallow.",
        vi: "Mặt trước chứa camera, màn hình, gương và thấu kính. Hình ảnh được gập qua gương để mặt trước gọn hơn.",
      },
      src: `${VSR}: 01-down`,
    },
    {
      image: "ai-visor/02-up",
      title: { en: "Up: out of the way", vi: "Lật lên: không còn vướng" },
      text: {
        en: "The hinge lifts the whole front clear of both eyes, and a switch in it turns the screen off.",
        vi: "Bản lề nâng toàn bộ mặt trước khỏi tầm mắt, và công tắc bên trong tắt màn hình.",
      },
      src: `${VSR}: 02-up`,
    },
    {
      image: "ai-visor/03-side",
      title: {
        en: "The weight is balanced front to back",
        vi: "Khối lượng cân bằng trước và sau",
      },
      text: {
        en: "The battery sits behind the head to counter the front. The balance is computed for every version.",
        vi: "Pin nằm sau đầu để đối trọng với mặt trước. Độ cân bằng được tính lại ở mỗi phiên bản.",
      },
      src: `${VSR}: 03-side`,
    },
    {
      image: "ai-visor/04-back",
      title: {
        en: "The battery comes off with its own lid",
        vi: "Pin tháo được qua nắp riêng",
      },
      text: {
        en: "Battery, charger and power button share one pod on the strap, and the cell can be swapped without opening anything else.",
        vi: "Pin, mạch sạc và nút nguồn nằm chung một hộp trên dây đeo, có thể thay pin mà không cần mở phần khác.",
      },
      src: `${VSR}: 04-back`,
    },
  ],
};
