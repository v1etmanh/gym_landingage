# 🏋️ VIO FITNESS — Landing Page Design Specification

> **Tài liệu thiết kế chi tiết cho dự án landing page VIO FITNESS**  
> Phong cách: Premium, Modern, Energetic (Dark Theme with Bronze/Gold & Red-Orange Accents)  
> Lấy cảm hứng từ: Ellite Fitness Club Template  
> Ngày cập nhật: 2026-07-12

---

## 📐 1. Tổng Quan Dự Án

### 1.1 Về VIO FITNESS
VIO FITNESS là không gian tập luyện hiện đại mang tinh thần quốc tế tại trung tâm Đà Nẵng, nơi người Việt và người nước ngoài cùng kết nối thông qua sức khỏe và phong cách sống năng động.
Tại VIO, mỗi hội viên không chỉ tìm thấy một nơi để rèn luyện thể chất, mà còn cảm nhận được sự đồng hành, gắn kết và thuộc về một cộng đồng cùng hướng đến phiên bản khỏe mạnh hơn mỗi ngày.
Bộ nhận diện thương hiệu được phát triển theo phong cách hiện đại, sang trọng và năng lượng, thể hiện tinh thần chuyển động và không ngừng tiến về phía trước.

### 1.2 Cấu trúc Trang (Web Interface)
Dựa trên phong cách Ellite Fitness Club và yêu cầu cụ thể, giao diện web gồm các phần chính:

| Section | Nội dung chính | File Mockup Tham Khảo |
|---------|----------------|-----------------------|
| **Home (Hero)** | Hình ảnh giao diện nổi bật, câu khẩu hiệu mạnh mẽ, CTA "Khám Phá Ngay". Thể hiện tinh thần chuyển động. | `home_mockup.png` |
| **Booking + About Us**| Giới thiệu về VIO (vị trí Đà Nẵng, tinh thần cộng đồng quốc tế) kết hợp với tính năng Đặt lịch tập (Booking). | `booking_about_mockup.png` |
| **Kiến Thức Hay Ho** | Các bài viết, video chia sẻ kiến thức tập luyện, dinh dưỡng bổ ích. | `knowledge_blog_mockup.png` |
| **Giá & Dịch Vụ** | Các gói tập luyện (Prices) và các dịch vụ đi kèm (Services) trình bày dạng card sang trọng. | `prices_services_mockup.png` |
| **Contact** | Thông tin liên hệ, bản đồ vị trí (Đà Nẵng), form đăng ký tư vấn. | `contact_mockup.png` |

---

## 🎨 2. Bộ Nhận Diện & Màu Sắc (Color Palette)

Dựa trên Brand Guideline (3 screenshots), bảng màu được điều chỉnh để phản ánh sự sang trọng và năng lượng:

| Tên | Hex | Sử dụng |
|-----|-----|---------|
| **VIO Accent Red** | `#E33B24` | (Cam Đỏ) Năng lượng, CTA buttons, Highlights, Element logo |
| **Bronze Gold** | `#D4B46A` | (Vàng Đồng) Sự sang trọng, màu phụ trợ cho background hoặc text nổi bật |
| **Dark Brown/Black**| `#1A1514` | Background chính, tạo độ sâu và cảm giác Premium (kết hợp gradient với Đen/Đồng) |
| **Pure White** | `#FFFFFF` | Text chính trên nền tối |
| **Light Gray** | `#A0A0A0` | Text phụ, subtitles |

### 2.1 Gradient & Overlay
```css
:root {
  /* Dark Bronze Gradient cho Background */
  --gradient-bg: linear-gradient(135deg, #0A0808 0%, #2A1F1D 100%);
  
  /* Text gradient cho accent headings */
  --gradient-text: linear-gradient(135deg, #D4B46A, #E33B24);
}
```

---

## 🔤 3. Typography (Kiểu Chữ)

- **Headings**: Montserrat (UPPERCASE, Bold, thể hiện sự mạnh mẽ, hiện đại)
- **Body**: Inter (Dễ đọc, thân thiện)

---

## 🧩 4. Bố Cục & Layout Cụ Thể (Học từ Ellite Template)

### 4.1 Home (Hero Section)
- **Background**: Ảnh không gian phòng tập tối màu, phủ overlay `--gradient-bg`.
- **Text**: Header lớn, thiết kế typography tương tự Ellite ("Train Harder..."). Animation trượt lên (Fade-up).
- **Điểm nhấn**: Chữ "VIO FITNESS" mạnh mẽ, sử dụng màu VIO Accent Red.

### 4.2 Booking + About Us
- **Layout**: Grid 2 cột (Desktop) -> 1 cột (Mobile).
- **Trái (About Us)**: Nhấn mạnh vị trí "Trung tâm Đà Nẵng", "Cộng đồng quốc tế". Sử dụng các Counter đếm số sinh động (Số hội viên, Số trainer).
- **Phải (Booking)**: Form đặt lịch trải nghiệm trực quan, dùng hiệu ứng Glassmorphism (nền trong suốt mờ).

### 4.3 Giá & Dịch Vụ (Prices & Services)
- Trình bày dạng **3 Cards** xếp ngang.
- Card nổi bật (Gói Premium) sử dụng viền màu VIO Accent Red và hiệu ứng Glow.
- Dịch vụ đi kèm các progress bars (thanh tiến trình) hiển thị phần trăm hiệu quả như Ellite Template.

### 4.4 Kiến Thức Hay Ho (Blog/Tips)
- Các thẻ bài viết (Article Cards) chia sẻ kiến thức.
- **Hiệu ứng Hover**: Ảnh zoom nhẹ bên trong khung, mảng text trượt lên hoặc đổi màu text sang Bronze Gold.

### 4.5 Liên Hệ (Contact)
- Layout tối giản, form liên hệ bên trái, bản đồ vị trí phòng tập tại Đà Nẵng bên phải.
- Nút CTA lớn nổi bật.

---

## 📁 5. Assets & Mockups (Tạo bằng AI)

Các file mockup UI đã được sinh ra dựa theo yêu cầu và đặt tại `public/expected_output/`:
- ![Home Mockup](file:///d:/work_space/gym_landing_page/public/expected_output/home_mockup.png)
- ![Booking & About Mockup](file:///d:/work_space/gym_landing_page/public/expected_output/booking_about_mockup.png)
- ![Knowledge Mockup](file:///d:/work_space/gym_landing_page/public/expected_output/knowledge_blog_mockup.png)
- ![Prices & Services Mockup](file:///d:/work_space/gym_landing_page/public/expected_output/prices_services_mockup.png)
- ![Contact Mockup](file:///d:/work_space/gym_landing_page/public/expected_output/contact_mockup.png)
