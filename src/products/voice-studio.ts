import { same } from "../text";
import type { Deck, Flagship } from "./types";

const VOICE = "voice-studio README.md, goals-and-roadmap";
const AVS = "voice-studio docs/screenshots";

export const product: Flagship = {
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
};

export const deck: Deck = {
  note: {
    en: "The shipped app on a sample script. Its interface is in Vietnamese, for the team that uses it.",
    vi: "Ứng dụng đã phát hành với một kịch bản mẫu. Giao diện hoàn toàn bằng tiếng Việt.",
  },
  slides: [
    {
      image: "voice-studio/01-sentences",
      title: {
        en: "Every sentence is checked",
        vi: "Từng câu đều được kiểm tra",
      },
      text: {
        en: "The script is on the left with tags for laughs, pauses and speed. On the right each sentence gets a tick once speech recognition has heard the same words back.",
        vi: "Bên trái là kịch bản với các thẻ cười, ngắt nghỉ và tốc độ. Bên phải, mỗi câu được đánh dấu đạt khi phần nhận dạng giọng nói nghe lại đúng nội dung.",
      },
      src: `${AVS}: 01-sentences`,
    },
    {
      image: "voice-studio/02-voices",
      title: {
        en: "A cloned voice needs a name and a yes",
        vi: "Nhân bản giọng cần họ tên và sự đồng ý",
      },
      text: {
        en: "Record or upload a short sample, then name the person who agreed and when. Built-in voices from the North, Center and South need no sample.",
        vi: "Ghi âm hoặc tải lên một đoạn mẫu ngắn, rồi ghi tên người đồng ý và thời điểm. Các giọng có sẵn thuộc ba miền Bắc, Trung, Nam không cần mẫu.",
      },
      src: `${AVS}: 02-voices`,
    },
    {
      image: "voice-studio/03-video",
      title: {
        en: "From voice to finished vertical video",
        vi: "Từ giọng đọc đến video dọc hoàn chỉnh",
      },
      text: {
        en: "Clips, spoken lines, music and subtitles come together in four steps. The clip here is a test pattern.",
        vi: "Đoạn phim, lời thoại, nhạc và phụ đề được ghép trong bốn bước. Đoạn phim trong hình là mẫu thử.",
      },
      src: `${AVS}: 03-video`,
    },
  ],
};
