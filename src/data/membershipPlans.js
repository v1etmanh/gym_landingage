const basePlans = [
  { key: '1-day', price: '200.000', currency: 'VND' },
  { key: '3-days', price: '500.000', currency: 'VND' },
  { key: '1-week', price: '900.000', currency: 'VND' },
  { key: '2-weeks', price: '1.250.000', currency: 'VND' },
  { key: '1-month', price: '1.650.000', currency: 'VND' },
  { key: '2-months', price: '2.900.000', currency: 'VND' },
  { key: '3-months', price: '3.900.000', currency: 'VND', featured: true },
  { key: '4-months', price: '4.800.000', currency: 'VND' },
  { key: '5-months', price: '5.700.000', currency: 'VND' },
  { key: '6-months', price: '6.600.000', currency: 'VND' },
  { key: '12-months', price: '10.200.000', currency: 'VND', featured: true },
];

const copy = {
  en: {
    '1-day': { category: 'Day Pass', duration: '1 Day', note: 'Quick visit. Easy check-in.' },
    '3-days': { category: 'Short Term Pass', duration: '3 Days', note: 'Short stay training access.' },
    '1-week': { category: 'Weekly Pass', duration: '1 Week', note: 'Best for a short routine.' },
    '2-weeks': { category: 'Weekly Pass', duration: '2 Weeks', note: 'More time. More flexibility.' },
    '1-month': { category: 'Membership Plans', duration: '1 Month', note: 'Simple monthly access.' },
    '2-months': { category: 'Membership Plans', duration: '2 Months', note: 'A stronger rhythm.' },
    '3-months': { category: 'Membership Plans', duration: '3 Months', note: 'Most balanced value.' },
    '4-months': { category: 'Membership Plans', duration: '4 Months', note: 'Stay consistent longer.' },
    '5-months': { category: 'Membership Plans', duration: '5 Months', note: 'Solid long-term value.' },
    '6-months': { category: 'Membership Plans', duration: '6 Months', note: 'Half-year commitment.' },
    '12-months': {
      category: 'Long Term Membership',
      duration: '12 Months',
      note: 'Unlimited gym access. Air-conditioned luxury training space.',
      features: ['Unlimited gym access', 'Air-conditioned luxury training space'],
    },
  },
  vi: {
    '1-day': { category: 'Vé Ngày', duration: '1 Ngày', note: 'Ghé tập nhanh. Check-in dễ dàng.' },
    '3-days': { category: 'Gói Ngắn Hạn', duration: '3 Ngày', note: 'Phù hợp cho lịch lưu trú ngắn.' },
    '1-week': { category: 'Gói Tuần', duration: '1 Tuần', note: 'Tốt cho một routine ngắn.' },
    '2-weeks': { category: 'Gói Tuần', duration: '2 Tuần', note: 'Thêm thời gian. Thêm linh hoạt.' },
    '1-month': { category: 'Gói Hội Viên', duration: '1 Tháng', note: 'Truy cập theo tháng đơn giản.' },
    '2-months': { category: 'Gói Hội Viên', duration: '2 Tháng', note: 'Nhịp tập ổn định hơn.' },
    '3-months': { category: 'Gói Hội Viên', duration: '3 Tháng', note: 'Giá trị cân bằng nhất.' },
    '4-months': { category: 'Gói Hội Viên', duration: '4 Tháng', note: 'Duy trì đều đặn lâu hơn.' },
    '5-months': { category: 'Gói Hội Viên', duration: '5 Tháng', note: 'Giá trị dài hạn tốt.' },
    '6-months': { category: 'Gói Hội Viên', duration: '6 Tháng', note: 'Cam kết nửa năm.' },
    '12-months': {
      category: 'Hội Viên Dài Hạn',
      duration: '12 Tháng',
      note: 'Truy cập phòng tập không giới hạn. Không gian tập luyện cao cấp có điều hòa.',
      features: ['Truy cập phòng tập không giới hạn', 'Không gian tập luyện cao cấp có điều hòa'],
    },
  },
};

export const getMembershipPlans = (language = 'en') => basePlans.map((plan) => ({
  ...plan,
  ...copy[language][plan.key],
}));

export const membershipPlans = getMembershipPlans('en');
