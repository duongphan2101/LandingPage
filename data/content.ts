import type { Spec, Testimonial } from "@/services/api";

export type ChassisFinish = "gray" | "silver";

export type HingeMode = {
  id: "laptop" | "presentation" | "tent" | "tablet";
  label: string;
  angleDeg: number;
  desc: string;
};

export const chassisFinishes: {
  id: ChassisFinish;
  label: string;
  swatch: string;
  metalHex: string;
  deckHex: string;
  edgeHex: string;
}[] = [
  {
    id: "gray",
    label: "Xám Obsidian",
    swatch: "#4b5260",
    metalHex: "#444b57",
    deckHex: "#2d323b",
    edgeHex: "#7b8494",
  },
  {
    id: "silver",
    label: "Bạc Moonstone",
    swatch: "#c7ced9",
    metalHex: "#b8c1cf",
    deckHex: "#9aa4b4",
    edgeHex: "#e3e8f0",
  },
];

export const hingeModes: HingeMode[] = [
  {
    id: "laptop",
    label: "Laptop",
    angleDeg: 112,
    desc: "Gõ phím, lập trình và đa nhiệm tối đa với màn hình 16\".",
  },
  {
    id: "presentation",
    label: "Trình chiếu",
    angleDeg: 195,
    desc: "Xoay ngược bàn phím ra sau để họp nhóm và chia sẻ bản vẽ.",
  },
  {
    id: "tent",
    label: "Chế độ Lều",
    angleDeg: 285,
    desc: "Đứng vững trên bàn hẹp khi xem HDR hoặc đọc tài liệu.",
  },
  {
    id: "tablet",
    label: "Tablet 360°",
    angleDeg: 356,
    desc: "Gập phẳng hoàn toàn thành bảng vẽ kỹ thuật số cùng S Pen.",
  },
];

export interface StoryChapter {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  align: "left" | "right";
  telemetry: { label: string; value: string }[];
  range: [number, number];
}

export const storyChapters: StoryChapter[] = [
  {
    id: "hero",
    index: "01",
    eyebrow: "Khởi nguồn · 2025 · Copilot+ PC",
    title: "Galaxy Book5 Pro 360.",
    highlight: "Sáng tạo không giới hạn.",
    description:
      "Thân máy nhôm nguyên khối 12.8mm chứa đựng màn hình Dynamic AMOLED 2X 16\" 3K 120Hz, Intel® Core™ Ultra 7 Series 2, bản lề 360° và S Pen đi kèm.",
    align: "left",
    telemetry: [
      { label: "Màn hình", value: "16\" 3K" },
      { label: "Bộ nhớ", value: "16 GB" },
      { label: "Thời lượng", value: "25 giờ" },
    ],
    range: [0, 0.2],
  },
  {
    id: "display",
    index: "02",
    eyebrow: "Thị giác · Dynamic AMOLED 2X",
    title: "Màu sắc chuẩn rạp,",
    highlight: "chống phản chiếu 3K.",
    description:
      "Tấm nền AMOLED 16 inch độ phân giải 3K 120Hz phủ DCI-P3 sống động, lớp phủ chống chói giúp hiển thị rõ nét ngay cả cạnh cửa sổ nắng gắt và thao tác cảm ứng mượt mà.",
    align: "right",
    telemetry: [
      { label: "Tần số quét", value: "120 Hz" },
      { label: "Chuẩn màu", value: "DCI-P3" },
      { label: "Cảm ứng", value: "Đa điểm" },
    ],
    range: [0.2, 0.4],
  },
  {
    id: "hinge",
    index: "03",
    eyebrow: "Cơ khí · Bản lề xoay 360°",
    title: "Một thiết bị.",
    highlight: "Bốn hình thái làm việc.",
    description:
      "Cụm bản lề kép tinh xảo giữ màn hình chắc chắn ở mọi góc độ — chuyển tức thì từ Laptop sang Trình chiếu, Lều hoặc gập phẳng Tablet để phác thảo tự nhiên.",
    align: "left",
    telemetry: [
      { label: "Biên độ gập", value: "0°–360°" },
      { label: "Trọng lượng", value: "1.69 kg" },
      { label: "Độ mỏng", value: "12.8 mm" },
    ],
    range: [0.4, 0.66],
  },
  {
    id: "spen",
    index: "04",
    eyebrow: "Tương tác · S Pen & Core Ultra 7",
    title: "Độ trễ cực thấp,",
    highlight: "sức mạnh AI ngay trên máy.",
    description:
      "S Pen chính hãng đi kèm hộp với 4096 mức áp lực, không cần sạc. Song hành cùng Intel Core Ultra 7 256V, đồ hoạ Arc™ 140V và 2 cổng Thunderbolt 4 tốc độ cao.",
    align: "right",
    telemetry: [
      { label: "Lực nhấn bút", value: "4096 mức" },
      { label: "Đồ hoạ", value: "Arc 140V" },
      { label: "Thunderbolt", value: "2× TB4" },
    ],
    range: [0.66, 0.84],
  },
  {
    id: "battery",
    index: "05",
    eyebrow: "Tự do · Pin 76Wh & Galaxy Ecosystem",
    title: "Mang đi cả ngày,",
    highlight: "đồng bộ không gián đoạn.",
    description:
      "Viên pin 76Wh cho tới 25 giờ phát video, sạc nhanh USB-C 65W. Kết nối Multi Control, Second Screen và Quick Share tức thì cùng điện thoại và máy tính bảng Galaxy.",
    align: "left",
    telemetry: [
      { label: "Dung lượng pin", value: "76 Wh" },
      { label: "Sạc nhanh", value: "65W USB-C" },
      { label: "Bảo hành", value: "12 tháng" },
    ],
    range: [0.84, 1.0],
  },
];

export const features = [
  {
    icon: "Cpu",
    badge: "SERIES 2 · 256V",
    featured: true,
    title: "Intel Core Ultra 7",
    desc: "Trang bị bộ xử lý Intel Core Ultra 7 thế hệ mới với kiến trúc hybrid hiệu suất cao, tích hợp Intel AI Boost (NPU) chuyên xử lý các tác vụ trí tuệ nhân tạo ngay trên thiết bị. Máy vận hành mượt mà khi lập trình, chỉnh sửa ảnh, dựng video, họp trực tuyến hay chạy nhiều ứng dụng cùng lúc, đồng thời tối ưu điện năng để kéo dài thời lượng pin.",
  },
  {
    icon: "Monitor",
    badge: "3K · 120HZ · ANTI-REFLECTIVE",
    featured: true,
    title: "Màn hình Dynamic AMOLED 2X 16\"",
    desc: "Màn hình Dynamic AMOLED 2X độ phân giải 3K mang lại hình ảnh sắc nét, màu sắc sống động và độ tương phản sâu. Tần số quét 120Hz giúp thao tác cuộn trang và chuyển cảnh mượt mà, kết hợp cảm ứng đa điểm, HDR và độ phủ màu DCI-P3 ấn tượng cho thiết kế, dựng nội dung và giải trí.",
  },
  {
    icon: "RotateCw",
    badge: "4 CHẾ ĐỘ",
    featured: false,
    title: "Bản lề xoay 360°",
    desc: "Chuyển đổi linh hoạt giữa Laptop, Tablet, Lều và Trình chiếu chỉ với một thao tác gập mở. Đáp ứng trọn vẹn nhu cầu ghi chú, thuyết trình, xem phim và làm việc nhóm.",
  },
  {
    icon: "PenTool",
    badge: "4096 MỨC LỰC",
    featured: false,
    title: "S Pen đi kèm",
    desc: "S Pen chính hãng độ trễ thấp, nhận diện lực nhấn chính xác và không cần sạc. Ghi chú trực tiếp lên tài liệu, phác thảo ý tưởng hay chỉnh sửa ảnh tự nhiên như trên giấy.",
  },
  {
    icon: "Battery",
    badge: "76WH · 65W USB-C",
    featured: false,
    title: "Pin 76Wh cả ngày dài",
    desc: "Thời lượng lên đến 25 giờ phát video trong điều kiện tiêu chuẩn cùng sạc nhanh USB-C 65W, đáp ứng nhu cầu học tập, làm việc và di chuyển liên tục.",
  },
  {
    icon: "Smartphone",
    badge: "MULTI CONTROL",
    featured: false,
    title: "Galaxy Ecosystem",
    desc: "Kết nối liền mạch qua Multi Control, Second Screen, Quick Share, Phone Link và Samsung Notes — đồng bộ tức thì giữa laptop, điện thoại và tablet Galaxy.",
  },
] as const;

export interface GroupedSpec extends Spec {
  category: "performance" | "display" | "connectivity" | "design";
}

export const specCategories = [
  { id: "all", label: "Tất cả" },
  { id: "performance", label: "Hiệu năng" },
  { id: "display", label: "Hiển thị" },
  { id: "connectivity", label: "Pin & Kết nối" },
  { id: "design", label: "Thiết kế" },
] as const;

export const specs: GroupedSpec[] = [
  {
    category: "performance",
    label: "Bộ xử lý",
    value: "Intel® Core™ Ultra 7 Series 2 Processor 256V",
  },
  {
    category: "performance",
    label: "Đồ hoạ",
    value: "Intel® Arc™ 140V GPU (8GB)",
  },
  {
    category: "performance",
    label: "RAM",
    value: "16 GB LPDDR5X Memory (On Package)",
  },
  {
    category: "performance",
    label: "Bộ nhớ",
    value: "512 GB / 1 TB NVMe SSD",
  },
  {
    category: "performance",
    label: "Trợ lý AI",
    value: "Microsoft Copilot+ PC*",
  },
  {
    category: "display",
    label: "Màn hình",
    value: "16\" Dynamic AMOLED 2X · 3K · 120Hz · Chống phản chiếu · Cảm ứng",
  },
  {
    category: "display",
    label: "Bút cảm ứng",
    value: "S Pen đi kèm (4096 mức lực, không cần sạc)",
  },
  {
    category: "display",
    label: "Webcam",
    value: "FHD 1080p",
  },
  {
    category: "connectivity",
    label: "Pin & Sạc",
    value: "76Wh · Sạc nhanh 65W USB-C",
  },
  {
    category: "connectivity",
    label: "Cổng kết nối",
    value: "2× Thunderbolt 4 · USB-A · HDMI · microSD",
  },
  {
    category: "connectivity",
    label: "Hệ điều hành",
    value: "Windows bản quyền",
  },
  {
    category: "design",
    label: "Kích thước",
    value: "355.4 × 252.2 × 12.8 mm · 1.69 kg",
  },
  {
    category: "design",
    label: "Màu sắc",
    value: "Xám Obsidian, Bạc Moonstone",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Nguyễn Minh Anh",
    role: "Kiến trúc sư",
    quote:
      "Màn hình AMOLED 16\" quá đẹp để dựng bản vẽ, gập lại thành tablet dùng S Pen ghi chú mặt bằng cực kỳ tiện.",
    rating: 5,
  },
  {
    id: "2",
    name: "Trần Hoàng",
    role: "Kỹ sư phần mềm",
    quote:
      "Core Ultra 7 chạy Docker, IDE và trình duyệt cả chục tab vẫn mát, pin trụ nguyên một ngày làm việc ở văn phòng.",
    rating: 5,
  },
  {
    id: "3",
    name: "Lê Thu Hà",
    role: "Content Creator",
    quote:
      "Kết nối với Galaxy phone qua Quick Share nhanh không tưởng. Máy mỏng nhẹ 12.8mm, mang đi quay dựng cả ngày không mỏi.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "Galaxy Book5 Pro 360 có mấy tuỳ chọn cấu hình?",
    a: "Phiên bản hiện tại trang bị Intel® Core™ Ultra 7 Series 2 (256V), đồ hoạ Intel® Arc™ 140V, 16 GB RAM LPDDR5X và tuỳ chọn SSD NVMe 512 GB hoặc 1 TB.",
  },
  {
    q: "Máy có đi kèm S Pen không?",
    a: "Có. S Pen chính hãng được tặng kèm trong hộp máy, hỗ trợ 4096 mức áp lực, độ trễ thấp, không cần sạc và có thể gắn từ tính vào thân máy.",
  },
  {
    q: "Thời lượng pin thực tế bao lâu?",
    a: "Pin 76Wh cho tới 25 giờ phát video theo công bố của Samsung; sử dụng hỗn hợp văn phòng thường đạt 12–15 giờ. Sạc nhanh 65W qua USB-C.",
  },
  {
    q: "Có tương thích với hệ sinh thái Galaxy không?",
    a: "Có, tích hợp đầy đủ Quick Share, Multi Control, Second Screen, Samsung Notes và Link to Windows với điện thoại và máy tính bảng Galaxy.",
  },
  {
    q: "Chính sách bảo hành như thế nào?",
    a: "Bảo hành chính hãng Samsung Việt Nam 12 tháng, hỗ trợ tại hơn 80 trung tâm bảo hành trên toàn quốc.",
  },
];

export const demoHighlights = [
  { time: "00:00", label: "Thiết kế nhôm 12.8mm & bản lề 360°" },
  { time: "00:45", label: "Dynamic AMOLED 2X 3K dưới ánh sáng mạnh" },
  { time: "01:30", label: "S Pen & hệ sinh thái Galaxy AI" },
];
