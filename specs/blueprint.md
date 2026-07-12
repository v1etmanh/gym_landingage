# VIO FITNESS — Landing Page & SEO Blueprint

> Tài liệu này là **kim chỉ nam về style** để agent (Claude Code / dev khác) build và tự refine landing page. Phần Design System là phần quan trọng nhất — mọi quyết định UI khi implement nên trace ngược lại được token ở đây, không tự bịa màu/spacing mới. Phần cấu trúc trang chỉ là khung, agent được quyền enhance layout miễn giữ đúng ngôn ngữ thị giác.

---

## 0. Snapshot dự án

| | |
|---|---|
| Client | VIO FITNESS — phòng gym tại trung tâm Đà Nẵng |
| Định vị | Không gian tập luyện quốc tế, nơi người Việt và expat cùng tập luyện |
| Deliverable | Landing page 1 trang (SEO-first) + nền tảng để mở rộng multi-page sau |
| Reference cấu trúc | ellite-fitnessclub-template (webflow) — chỉ tham khảo **layout logic**, không tham khảo style (template đó là default Webflow, không có cá tính) |
| Brand kit gốc | `#100700` Deep Black · `#FFFFFF` Ivory White · `#C5A251` Antique Gold |
| Font gốc | SVN-Gilroy family (đã thấy Light / Regular / Medium trong file gốc — cần hỏi client có Bold/Black không) |

---

## 1. Định vị thương hiệu (rút gọn từ brand guideline)

VIO không bán "phòng tập", VIO bán **sự kết nối** — giữa người Việt và người nước ngoài, giữa hôm nay và phiên bản khỏe mạnh hơn của ngày mai. Guideline gốc nhấn hai từ khoá: **chuyển động** (không ngừng tiến về phía trước) và **sang trọng** (chuyên nghiệp, đẳng cấp, không rẻ tiền). Đây là lý do brand kit chọn đen sâu + gold antique thay vì đen + neon như gym thông thường — VIO định vị gần "private club" hơn là "phòng tập giá rẻ".

→ Hệ quả cho design: **không dùng ngôn ngữ thị giác gym-đại-trà** (neon xanh/cam, gradient rực, banner giảm giá chớp nháy). Dùng ngôn ngữ **luxury editorial + performance**, gần với brand hospitality/fashion hơn là phòng gym bình dân.

---

## 2. Design System — phần ưu tiên

### 2.1 Màu sắc

**Core (bất biến, từ brand kit — không được đổi):**

| Token | Hex | Vai trò |
|---|---|---|
| `--color-black` | `#100700` | Nền chủ đạo (90% diện tích trang) |
| `--color-ivory` | `#FFFFFF` | Chữ chính trên nền đen, nền cho khối tương phản hiếm hoi |
| `--color-gold` | `#C5A251` | Accent duy nhất — CTA, hairline, hover state, số liệu |

**Extended (suy ra từ core để đủ dùng cho UI, agent tự do dùng nội bộ, KHÔNG thêm hue lạ):**

| Token | Hex | Vai trò |
|---|---|---|
| `--color-onyx` | `#1B1109` | Nền panel/card nổi nhẹ hơn nền chính (không dùng bóng đổ, dùng chênh sáng) |
| `--color-hairline` | `#3A2E1E` | Đường kẻ phân cách 1px, border |
| `--color-ash` | `#948573` | Chữ phụ / caption / metadata, xám ấm chứ không xám lạnh |
| `--color-gold-wash` | `rgba(197,162,81,0.10)` | Nền hover/active rất nhẹ — **không dùng để tạo glow/blur phát sáng** |

**Cấm tuyệt đối:** gradient nhiều màu, glow/blur ánh sáng kiểu "AI slop", neon xanh-cam kiểu gym rẻ tiền, đỏ cảnh báo (trừ form validation thực sự cần).

### 2.2 Typography

| Role | Font | Style ghi chú |
|---|---|---|
| Display / Hero headline | SVN-Gilroy Medium (hoặc Bold nếu client cung cấp) | Uppercase, letter-spacing âm nhẹ ở size lớn (-1 đến -2%), dòng ngắn, ngắt dòng chủ động theo nhịp câu chứ không theo chiều rộng màn hình |
| Heading (H2/H3 section) | SVN-Gilroy Medium | Sentence case hoặc uppercase tuỳ section, giữ nhất quán trong cùng 1 section |
| Body | SVN-Gilroy Light / Regular | Size 16–18px, line-height 1.6, màu `--color-ash` cho đoạn dài (đỡ chói trên nền đen), `--color-ivory` cho đoạn ngắn quan trọng |
| Utility / label / số liệu | **1 font mono phụ** (đề xuất: Fragment Mono hoặc IBM Plex Mono) | Đây là "aesthetic risk" có chủ đích — dùng cho eyebrow label (VD: "PROGRAM — 01"), giờ lớp học, giá tiền, số liệu thống kê. Tạo cảm giác "technical/international club" thay vì thuần thời trang, tách biệt rõ ràng khỏi Gilroy để không lẫn |

Lý do chọn thêm mono: guideline gốc có hẳn 1 trang "Number" riêng — nghĩa là số liệu là 1 yếu tố nhận diện được cân nhắc kỹ, không phải phụ. Mono giúp số liệu (giá, giờ tập, thống kê) có nhịp điệu riêng, tách khỏi text thường.

### 2.3 Layout & spacing

- Grid 12 cột, max-width nội dung **1320px**, full-bleed cho ảnh/video hero.
- Spacing scale base-8 (8/16/24/32/48/64/96/128px) — giữ kỷ luật, không spacing tuỳ tiện.
- Section padding dọc: 96–140px desktop (không gian rộng = cảm giác sang trọng), 56–72px mobile.
- **Không dùng pill button, không dùng border-radius lớn.** Radius tối đa 2–4px hoặc 0px hoàn toàn — hợp với logomark hình học của VIO. Button primary: fill gold, chữ đen, sharp corner. Button secondary: outline 1px gold, nền trong suốt.
- Card/section không dùng box-shadow rực — phân tách bằng hairline `--color-hairline` hoặc chênh màu nền (`--color-onyx` vs `--color-black`), giữ cảm giác phẳng, editorial.
- Numbering kiểu "01 / 02 / 03" **chỉ dùng nếu nội dung thực sự có thứ tự** (VD: quy trình đăng ký, lịch tập theo bước) — không rải khắp trang cho có vẻ structured.

### 2.4 Signature element — thứ khiến trang này không giống template nào khác

**"The Gold Thread"** — một đường path SVG 1px màu gold bắt nguồn từ chính logomark chữ V ở hero, sau đó "chảy" xuyên suốt trang như một sợi chỉ dẫn đường, vẽ dần theo scroll (GSAP ScrollTrigger `scrub`), đi qua các điểm nối giữa section. Đây là hiện thân trực quan của đúng 2 từ khoá trong brand story: **"kết nối"** (thread nối các phần) và **"không ngừng tiến về phía trước"** (thread luôn vẽ tới, không bao giờ vẽ lùi). Tất cả animation khác trong trang nên phục vụ ý tưởng này, không cạnh tranh với nó — đây là nơi "chi tiêu" sự phá cách, phần còn lại giữ kỷ luật.

---

## 3. Cấu trúc trang (khung — agent được enhance)

```
┌─────────────────────────────────────────┐
│ NAV — trong suốt, nền blur khi scroll     │
│ logomark trái · menu giữa/phải · CTA gold │
├─────────────────────────────────────────┤
│ HERO                                      │
│  headline lớn, 2 dòng, ngắt theo nhịp     │
│  subhead ngắn (định vị "quốc tế")         │
│  CTA chính: "Đặt lịch tham quan"          │
│  ảnh/video gym thật, tối, rim-light gold  │
│  → Gold Thread bắt đầu từ đây             │
├─────────────────────────────────────────┤
│ BRAND STORY / ABOUT                       │
│  trích đúng tinh thần từ guideline gốc    │
│  số liệu inline (năm kinh nghiệm, số      │
│  hội viên, số quốc tịch) — không làm to,  │
│  không gradient, đặt trong dòng text      │
├─────────────────────────────────────────┤
│ PROGRAMS / DỊCH VỤ                        │
│  Personal Training · Strength · Group     │
│  Class · Cardio/HIIT — hairline-separated │
│  ảnh grayscale → color khi hover          │
├─────────────────────────────────────────┤
│ WHY VIO (khác biệt quốc tế + cộng đồng)   │
├─────────────────────────────────────────┤
│ FACILITY GALLERY                          │
│  horizontal scroll pin (GSAP) — cảm giác  │
│  "đi một vòng phòng gym thật"             │
├─────────────────────────────────────────┤
│ HUẤN LUYỆN VIÊN                           │
├─────────────────────────────────────────┤
│ MEMBERSHIP / BẢNG GIÁ                     │
│  giá bằng mono font, 1 gói highlight gold │
├─────────────────────────────────────────┤
│ TESTIMONIALS                              │
│  marquee chậm, ảnh hội viên thật           │
├─────────────────────────────────────────┤
│ FAQ (accordion, indicator gold)           │
├─────────────────────────────────────────┤
│ LOCATION — bản đồ, giờ mở cửa, địa chỉ    │
├─────────────────────────────────────────┤
│ CTA FOOTER + social + sitemap             │
│  → Gold Thread kết thúc tại đây           │
└─────────────────────────────────────────┘
```

---

## 4. Motion direction (Framer Motion + GSAP)

- **Page load:** logomark vẽ nét (stroke-dashoffset), headline hero split-reveal theo ký tự/từ, ảnh hero clipPath wipe — không dùng fade+slide chung chung.
- **Scroll narrative:** Gold Thread scrub theo scroll progress; section reveal bằng translateY nhẹ (16–24px) + opacity, KHÔNG dùng scale bounce.
- **Hover:** button có magnetic effect nhẹ (dịch theo con trỏ trong bán kính nhỏ), ảnh chuyển grayscale→color, không dùng glow/shadow pulse.
- **Easing:** `power3.out` cho reveal (0.6–0.9s), `power2.out` cho hover (0.2–0.3s). Tránh elastic/bounce — không hợp tinh thần "sang trọng".
- Tôn trọng `prefers-reduced-motion`; mọi animation transform-based (translate/opacity/clipPath), tránh animate box-shadow/filter nặng để giữ 60fps.
- Horizontal gallery: GSAP ScrollTrigger `pin` + `scrub`, không dùng slider library mặc định (Swiper mặc định sẽ phá vibe editorial).

---

## 5. Giọng văn nội dung

- Song ngữ tự nhiên VI/EN xen kẽ được (đúng tinh thần "người Việt và người nước ngoài cùng kết nối") — không cần toggle ngôn ngữ cứng nhắc nếu client không yêu cầu, nhưng nav/CTA nên có phiên bản EN rõ để khách nước ngoài không bối rối.
- Tránh sáo rỗng kiểu gym ("No pain no gain", "Beast mode") — giọng văn tự tin, điềm tĩnh, gần business/hospitality hơn hype.
- Copy ngắn, câu chủ động, không dùng dấu gạch ngang (theo phong cách Luc hay dùng cho Innoir — nếu áp dụng nhất quán, dùng dấu chấm để ngắt nhịp thay vì gạch ngang).
- Ví dụ hướng headline (agent tinh chỉnh lại theo content thật):
  - "Nơi phong độ quốc tế bắt đầu tại Đà Nẵng."
  - "Train together. Belong together."

---

## 6. SEO Blueprint

**Từ khoá cụm chính** (cần research volume thực tế trước khi chốt):
- VN: "phòng gym Đà Nẵng", "phòng tập gym trung tâm Đà Nẵng", "gym quốc tế Đà Nẵng", "personal training Đà Nẵng"
- EN (nhắm expat): "international gym Da Nang", "gym for expats Da Nang", "personal trainer Da Nang"

**Kỹ thuật:**
- Next.js App Router, SSG/ISR cho landing page tĩnh, ảnh qua `next/image` (AVIF/WebP), lazy-load mọi section dưới fold.
- Structured data `LocalBusiness` + `HealthClub` (địa chỉ, giờ mở cửa, giá từ, ảnh, rating nếu có).
- Metadata riêng cho từng section quan trọng nếu tách route sau này (Programs, Membership, Trainers).
- `alt` ảnh mô tả thật (không nhồi keyword), heading hierarchy H1 duy nhất ở hero, H2 theo section.
- Vì trang có nhiều motion nặng (GSAP/Framer) → theo dõi kỹ Core Web Vitals, đặc biệt CLS (reserve kích thước ảnh/video trước khi load) và INP (debounce magnetic hover, không tính toán scroll listener nặng ngoài rAF).
- Local SEO: đồng bộ NAP (Name-Address-Phone) với Google Business Profile, nhúng bản đồ thật, không dùng ảnh bản đồ giả.

---

## 7. Tech stack đề xuất

Next.js (App Router) + Tailwind (config map thẳng token ở mục 2) + Framer Motion (micro-interaction React-driven) + GSAP/ScrollTrigger (cinematic scroll sequence, Gold Thread, horizontal gallery) + deploy Vercel. CSS variables cho toàn bộ token màu để đổi theme sau này (VD trang con Membership có thể cần variant sáng) không phải sửa rải rác.

---

## 8. Checklist "No AI Slop" — tự kiểm tra trước khi ship

- [ ] Không có nền cream #F4F1EA + serif + cam đất — đây là default AI, VIO không dùng.
- [ ] Không có nền đen + 1 accent xanh/vermilion phát sáng kiểu generic dark-mode SaaS.
- [ ] Không glow/blur ánh sáng giả, không particle bay lơ lửng.
- [ ] Không numbered marker 01/02/03 rải khắp nơi nếu nội dung không thật sự tuần tự.
- [ ] Không pill button, không card đổ bóng nặng.
- [ ] Mọi animation phục vụ ý tưởng Gold Thread, không animation rời rạc thêm cho vui.
- [ ] Ảnh gym là ảnh thật (hoặc dàn dựng thật), không stock photo mô hình gym nước ngoài lệch vibe Đà Nẵng.

---

## 9. Asset cần chuẩn bị (để hỏi client / Luc tự có)

- File vector logo (wordmark + logomark riêng), bản gold/ivory/black.
- Font file SVN-Gilroy đầy đủ weight (xác nhận có Bold/Black không).
- Ảnh/video thật của phòng gym VIO (không placeholder) — không gian, thiết bị, ánh sáng.
- Ảnh huấn luyện viên + tên/chuyên môn.
- Bảng giá thật (VND), thời hạn từng gói.
- Địa chỉ, giờ mở cửa, số điện thoại, link Google Maps, social (Instagram chính thức).
- Quote + ảnh hội viên thật cho testimonial (có consent).
- Lịch lớp học nhóm (nếu có) cho phần Programs.

---

**Tóm lại cho agent:** giữ kỷ luật với bảng token màu/type/spacing ở mục 2, chi tiêu sự sáng tạo vào Gold Thread, còn lại (copy, layout chi tiết từng section) tự do refine miễn không phá 8 điều cấm ở mục 8.



MEMEBERSHIP VIO FITNESS - MEMBERSHIP PACKAGES
DAY PASS

• 1 Day - 200.000 VND

SHORT TERM PASS

• 3 Days - 500.000 VND

WEEKLY PASS

• 1 Week - 900.000 VND

• 2 Weeks - 1.250.000 VND

MEMBERSHIP PLANS

• 1 Month - 1.650.000 VND

• 2 Months - 2.900.000 VND

• 3 Months - 3.900.000 VND

• 4 Months - 4.800.000 VND

• 5 Months - 5.700.000 VND

• 6 Months - 6.600.000 VND

LONG TERM MEMBERSHIP

• 12 Months - 10.200.000 VND

• Unlimited gym access

• Air-conditioned luxury training space.