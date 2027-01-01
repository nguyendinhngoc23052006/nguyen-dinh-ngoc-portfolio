import type { Deck, Project } from "./types";

export const product: Project = {
  title: "Face recognition in the browser",
  line: {
    en: "In-tab, serverless; tuned on 123 people across six ethnic groups.",
    vi: "Chạy trong trình duyệt; hiệu chỉnh trên 123 người, sáu dân tộc.",
  },
  desc: {
    en: "Face detection and recognition that runs entirely in one browser tab with OpenCV's YuNet and SFace models. Match thresholds were tuned on 123 people across six ethnic groups and set by the group with the weakest results rather than the average; it refuses a face that matches someone enrolled under another name, and a new face under a name already enrolled.",
    vi: "Phát hiện và nhận diện khuôn mặt chạy hoàn toàn trong một thẻ trình duyệt, sử dụng các mô hình YuNet và SFace của OpenCV. Ngưỡng so khớp được hiệu chỉnh trên 123 người thuộc sáu nhóm dân tộc và được đặt theo nhóm có kết quả thấp nhất chứ không theo mức trung bình; hệ thống từ chối khuôn mặt trùng với người đã đăng ký dưới tên khác và khuôn mặt mới dưới một tên đã có.",
  },
  tags: ["OpenCV", "YuNet", "SFace", "WebAssembly", "Computer vision"],
  url: "https://demo-computer-vision-nhom-10.pages.dev",
  source:
    "https://github.com/nguyendinhngoc23052006/demo-computer-vision-nhom-10",
  deck: "face-demo",
};

export const deck: Deck = {
  note: {
    en: "The live demo in a browser with a simulated camera, so no real face is shown.",
    vi: "Bản trình diễn đang hoạt động, chạy trong trình duyệt với camera giả lập nên không có khuôn mặt thật nào được hiển thị.",
  },
  slides: [
    {
      image: "face-demo/01-start-screen",
      title: {
        en: "Add a face, then point the camera",
        vi: "Thêm khuôn mặt, rồi hướng camera vào người cần nhận diện",
      },
      text: {
        en: "Everything runs in this one browser tab: add a person with a name and a photo, then switch to the camera to recognise them.",
        vi: "Mọi thứ chạy ngay trong một thẻ trình duyệt: thêm một người với tên và ảnh, sau đó chuyển sang camera để nhận diện.",
      },
      src: "demo-computer-vision-nhom-10.pages.dev",
    },
    {
      image: "face-demo/04-add-face-form",
      title: {
        en: "Enrol from a photo or the camera",
        vi: "Đăng ký từ ảnh hoặc camera",
      },
      text: {
        en: "A face can be enrolled from a photo or straight from the camera. A face that matches someone enrolled under another name is refused, as is a new face under a name already enrolled; a matching photo of the same person is kept as an extra photo.",
        vi: "Khuôn mặt có thể được đăng ký từ ảnh hoặc trực tiếp từ camera. Hệ thống từ chối khuôn mặt trùng với người đã đăng ký dưới tên khác, cũng như khuôn mặt mới dưới một tên đã được đăng ký; ảnh khớp của cùng một người được lưu thêm.",
      },
      src: "demo-computer-vision-nhom-10.pages.dev; project README",
    },
    {
      image: "face-demo/02-camera-tab-idle",
      title: {
        en: "Recognised, not sure, unknown",
        vi: "Nhận ra, chưa chắc chắn, không xác định",
      },
      text: {
        en: "Recognition answers in three states rather than guessing. The match thresholds were tuned on 123 people across six ethnic groups and set by the group with the weakest results, not the average.",
        vi: "Kết quả nhận diện có ba trạng thái thay vì phỏng đoán. Ngưỡng so khớp được hiệu chỉnh trên 123 người thuộc sáu nhóm dân tộc và được đặt theo nhóm có kết quả thấp nhất chứ không theo mức trung bình.",
      },
      src: "demo-computer-vision-nhom-10.pages.dev; project README",
    },
    {
      image: "face-demo/03-camera-running",
      title: {
        en: "The camera stays in the tab",
        vi: "Hình ảnh từ camera không rời khỏi thẻ trình duyệt",
      },
      text: {
        en: "With the camera on, detection and recognition run on the device with OpenCV's YuNet and SFace models compiled for the browser; no frame is sent to a server. This capture used a simulated camera.",
        vi: "Khi bật camera, việc phát hiện và nhận diện chạy ngay trên thiết bị bằng các mô hình YuNet và SFace của OpenCV được biên dịch cho trình duyệt; không khung hình nào được gửi lên máy chủ. Ảnh chụp này dùng camera giả lập.",
      },
      src: "demo-computer-vision-nhom-10.pages.dev; project README",
    },
  ],
};
