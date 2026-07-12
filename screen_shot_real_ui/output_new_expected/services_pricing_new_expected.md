# Services & Pricing New Expected

Ảnh mẫu: `services_pricing_new_expected.png`

## Ý tưởng chính
- Trang giá không nên là một grid card lớn đều nhau vì hiện tại hàng cuối bị dư khoảng trống.
- Concept mới dùng **pricing board** có sidebar category: Day Pass, Short Term, Weekly, Monthly, Long Term.
- Gói phổ biến như `3 Months` và `12 Months` được highlight bằng border vàng tinh tế, không glow.

## Layout nên code theo
- Hero/page header dùng ảnh phòng tập thật, title lớn `Services & Pricing`.
- Section `Complete Training Programs` chia 2 cột: copy + list lợi ích bên trái, ảnh facility lớn bên phải.
- Pricing area:
  - Sidebar category sticky ở desktop.
  - Các gói ngắn hạn là row/card ngang để dễ scan.
  - Gói monthly có thể chia 2 cột.
  - Gói long-term span full width ở cuối.
- Bên dưới pricing có service strip gồm Personal Training, Strength Floor, Group Conditioning, Recovery & Spa.

## Hiệu ứng đề xuất
- Category sidebar active state có gold wash rất nhẹ.
- Card hover nâng bằng thay đổi background/border, không dùng shadow nặng.
- Price number dùng mono font, tabular-nums.
- Small square arrow button hover fill gold.
- Gold Thread đi qua divider giữa hero, pricing và service strip.

## Lưu ý triển khai
- Bảng giá thật nằm trong `specs/blueprint.md`, cần map lại từ `src/data/membershipPlans.js`.
- Không để block rỗng như screenshot hiện tại ở hàng `12 Months`.
- Giữ unit `VND`, spacing số nhất quán: `10.200.000`.
