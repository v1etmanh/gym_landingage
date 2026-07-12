# Home New Expected

Ảnh mẫu: `home_new_expected.png`

## Ý tưởng chính
- Trang chủ chuyển từ bố cục tối giản sang hướng **luxury editorial + performance**.
- Hero dùng ảnh phòng tập full-bleed, overlay tối, headline lớn: `TRAIN TOGETHER. BELONG TOGETHER.`
- `Gold Thread` phải nhìn rõ hơn hiện tại: một đường vàng mảnh bắt đầu từ hero và chạy xuyên qua các section để tạo cảm giác có câu chuyện khi scroll.

## Layout nên code theo
- Nav mảnh, trong suốt trên hero, khi scroll chuyển sang nền blur/tối.
- Hero 100vh với text trái, ảnh thật chiếm toàn màn hình, CTA vàng sắc cạnh.
- Dải feature icon sau hero dùng border hairline, chạy marquee nhẹ.
- Brand story chia 2 cột: ảnh VIO/không gian thật bên trái, statement + stat bên phải.
- Program cards dùng ảnh thật, border 1px, hover ảnh chuyển grayscale sang màu.
- Facility gallery dạng horizontal/pinned scroll, không để ô rỗng.
- Membership preview chỉ hiển thị vài gói chính, full bảng giá để ở trang Services.
- Reviews và contact preview dùng card phẳng, không shadow/glow.

## Hiệu ứng đề xuất
- Hero image clip-path wipe khi load.
- Headline split-word reveal.
- Gold Thread dùng GSAP `strokeDashoffset` + `ScrollTrigger scrub`.
- Program/gallery image hover: grayscale -> color, scale 1.03.
- Button magnetic nhẹ, không bounce.

## Lưu ý triển khai
- Dùng ảnh thật từ `public/landscape`, lọc bỏ file bị lỗi artifact xanh/xám.
- Không dùng gradient neon, orb, glow blur.
- Nếu dùng generated mockup làm guideline, phần chữ nhỏ trong ảnh chỉ là visual direction; khi code phải nhập text chuẩn từ `translations.js`.
