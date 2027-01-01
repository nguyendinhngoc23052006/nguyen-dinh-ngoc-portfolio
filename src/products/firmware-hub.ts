import type { Flagship } from "./types";

export const product: Flagship = {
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
};
