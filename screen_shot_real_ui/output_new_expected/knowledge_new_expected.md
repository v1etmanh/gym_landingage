# Knowledge New Expected

Ảnh mẫu: `knowledge_new_expected.png`

## Ý tưởng chính
- Trang Knowledge nên giống một **premium media library** thay vì 3 video card đơn giản.
- Một video featured lớn tạo trọng tâm, bên phải là danh sách episode có trạng thái selected.
- Nội dung phụ bên dưới là masonry/editorial grid gồm technique, nutrition, recovery.

## Layout nên code theo
- Page header vẫn dùng ảnh gym thật và overlay tối.
- Tabs/filter: All, Training, Nutrition, Recovery.
- Featured video panel:
  - Ảnh thumbnail lớn.
  - Nút play tròn viền vàng ở giữa.
  - Category label + title + duration.
- Episode rail:
  - 4 item nhỏ, item active có border vàng.
  - Hover item đổi thumbnail/featured video.
- Cards bên dưới có ảnh thật, label mono, duration ở góc.
- CTA cuối: `Apply the lesson on the floor` + `Book a Visit`.

## Hiệu ứng đề xuất
- Play button line-draw hoặc scale nhẹ khi hover.
- Thumbnail hover grayscale -> color.
- Episode active nối với featured bằng line vàng mảnh.
- Cards reveal stagger khi scroll.
- CTA bottom có Gold Thread nối tới button.

## Lưu ý triển khai
- Screenshot hiện tại có video/card đầu bị trống và thumbnail có dấu mũi tên đỏ; cần thay thumbnail sạch.
- Nếu video local không load thumbnail, tạo poster image riêng để tránh ô đen.
