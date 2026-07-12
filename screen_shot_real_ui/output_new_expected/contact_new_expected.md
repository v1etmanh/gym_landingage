# Contact New Expected

Ảnh mẫu: `contact_new_expected.png`

## Ý tưởng chính
- Trang Contact đổi thành cảm giác **club arrival**: người dùng như đang bước vào VIO, không chỉ điền form.
- Hero nên dùng reception/entrance/facility ảnh thật, heading `Visit VIO`.
- Map không được là ô trống; nếu iframe map fail trong screenshot/test thì cần có fallback styled map panel.

## Layout nên code theo
- Hero full-width với reception/interior background, nav overlay.
- Main content 2 cột:
  - Trái: contact info, opening hours, review cue.
  - Phải: consultation form trong panel hairline.
- Location section:
  - Styled map hoặc Google Maps iframe có fallback.
  - Marker card chứa tên VIO + địa chỉ + nút direction.
  - Image strip: Main entrance, Reception, Training floor, Recovery lounge.

## Hiệu ứng đề xuất
- Form input focus: border vàng 1px, background gold wash rất nhẹ.
- Map marker pulse nhẹ, không glow mạnh.
- Gold Thread route từ hero xuống form rồi tới map marker.
- Image strip hover mở caption và đổi grayscale sang color.
- Submit/Book button có icon lịch hoặc send, button vuông sắc cạnh.

## Lưu ý triển khai
- Hiện screenshot Contact đang có map rỗng. Cần reserve height và fallback state nếu iframe không render khi chụp.
- Form nên có trạng thái validation/success rõ, nhưng vẫn giữ tone premium.
