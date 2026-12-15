// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Danh sách việc của nhóm chị Linh, dùng chung cho các bài tập Session 01.
const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
  { id: 'T4', title: 'Chốt danh sách khách mời', due: '2026-12-08', done: false },
  { id: 'T5', title: 'Đặt phòng họp', due: '2026-12-07', done: true },
  { id: 'T6', title: 'Gửi biên bản họp', due: '2026-12-08', done: false },
  { id: 'T7', title: 'Tổng kết năm', due: '2027-01-01', done: false },
  { id: 'T8', title: 'Viết tài liệu hướng dẫn', due: null, done: false },
];

// Ngày hôm nay theo giờ của máy, dạng 'YYYY-MM-DD' (bản đúng chốt ở Lesson 01).
function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Việc quá hạn: chưa xong và có hạn trước hôm nay.
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: S1. Việc trong tuần =====
// Tuần hiện tại: từ thứ Hai 00:00 đến trước thứ Hai kế tiếp, theo giờ máy.
// Chỉ lấy việc chưa xong, có hạn trong tuần; giữ nguyên thứ tự và dữ liệu đầu vào.
function thisWeek(tasks, now) {
  const daysSinceMonday = (now.getDay() + 6) % 7;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  start.setDate(start.getDate() - daysSinceMonday);

  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  end.setDate(end.getDate() + 7);

  const startDay = todayLocal(start);
  const endDay = todayLocal(end);
  return tasks.filter(task => task.done === false
    && typeof task.due === 'string'
    && task.due >= startDay
    && task.due < endDay);
}

// Tháng của Date bắt đầu từ 0: 11 là tháng 12, 0 là tháng 1.
// expected được ghi theo định nghĩa, không được tính bằng thisWeek.
const cases = [
  {
    label: 'Chủ nhật 06/12/2026 23:59:59',
    now: new Date(2026, 11, 6, 23, 59, 59),
    expected: ['T1'],
  },
  {
    label: 'Thứ Hai 07/12/2026 00:00',
    now: new Date(2026, 11, 7, 0, 0),
    expected: ['T2', 'T4', 'T6'],
  },
  {
    label: 'Thứ Hai 07/12/2026 06:30',
    now: new Date(2026, 11, 7, 6, 30),
    expected: ['T2', 'T4', 'T6'],
  },
  {
    label: 'Thứ Hai 07/12/2026 09:00',
    now: new Date(2026, 11, 7, 9, 0),
    expected: ['T2', 'T4', 'T6'],
  },
  {
    label: 'Thứ Ba 08/12/2026 06:30',
    now: new Date(2026, 11, 8, 6, 30),
    expected: ['T2', 'T4', 'T6'],
  },
  {
    label: 'Chủ nhật 13/12/2026 23:59:59',
    now: new Date(2026, 11, 13, 23, 59, 59),
    expected: ['T2', 'T4', 'T6'],
  },
  {
    label: 'Thứ Hai 14/12/2026 00:00',
    now: new Date(2026, 11, 14, 0, 0),
    expected: [],
  },
  {
    label: 'Chủ nhật 27/12/2026 23:59:59',
    now: new Date(2026, 11, 27, 23, 59, 59),
    expected: [],
  },
  {
    label: 'Thứ Hai 28/12/2026 00:00',
    now: new Date(2026, 11, 28, 0, 0),
    expected: ['T7'],
  },
  {
    label: 'Thứ Sáu 01/01/2027 06:30',
    now: new Date(2027, 0, 1, 6, 30),
    expected: ['T7'],
  },
  {
    label: 'Chủ nhật 03/01/2027 23:59:59',
    now: new Date(2027, 0, 3, 23, 59, 59),
    expected: ['T7'],
  },
  {
    label: 'Thứ Hai 04/01/2027 00:00',
    now: new Date(2027, 0, 4, 0, 0),
    expected: [],
  },
];

module.exports = { thisWeek, cases, tasks };

if (require.main === module) {
  console.log('Múi giờ máy:', Intl.DateTimeFormat().resolvedOptions().timeZone);
  for (const row of cases) {
    const actual = thisWeek(tasks, row.now).map(task => task.id).join(', ');
    const expected = row.expected.join(', ');
    console.log(`${row.label} | mong đợi: ${expected || '(rỗng)'} | thực tế: ${actual || '(rỗng)'}`);
  }
}

