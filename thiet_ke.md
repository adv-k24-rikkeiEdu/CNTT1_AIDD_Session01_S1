# S01-S1 — Định nghĩa “việc trong tuần”

## 1. Định nghĩa một câu

**“Việc trong tuần” là những việc chưa xong có ngày hạn nằm từ thứ Hai đến hết Chủ nhật của tuần chứa thời điểm `now` theo giờ máy, kể cả việc đã quá hạn trong chính tuần đó, loại việc quá hạn từ tuần trước và việc chưa có hạn, đồng thời giữ nguyên thứ tự của danh sách đầu vào.**

Tuần được biểu diễn bằng khoảng nửa kín **[thứ Hai 00:00, thứ Hai kế tiếp 00:00)**. Ví dụ, tuần chứa ngày 07/12/2026 gồm các ngày từ 07/12 đến 13/12/2026. Mục này có thể xem vào bất cứ ngày nào, không chỉ vào thứ Hai.

## 2. Lý do chọn

Đây là danh sách các việc còn phải xử lý có hạn thuộc tuần lịch hiện tại. Mốc thứ Hai phù hợp nhịp xem kế hoạch đầu tuần của chị Linh và giữ một phạm vi ổn định suốt tuần. Ngày 08/12 vẫn cần thấy T2 hạn 07/12 nếu T2 chưa xong: bỏ việc trễ trong chính tuần sẽ khiến công việc biến mất khi vẫn còn cần xử lý.

Việc đã xong được loại để danh sách tập trung vào phần việc còn lại. Việc cũ từ tuần trước thuộc mục “quá hạn”, còn việc không có hạn thuộc mục “chưa lên lịch”; chúng không tự động được gán vào tuần này. Định nghĩa này cần được chị Linh xác nhận trước khi áp dụng cho sản phẩm thật.

## 3. Những cách hiểu khác đã loại

| Cách hiểu khác | Vì sao không chọn |
|---|---|
| “Trong tuần” là 7 ngày kể từ hôm nay | Phạm vi sẽ trượt mỗi ngày, có thể sang tuần sau và bỏ các hạn đầu tuần hiện tại; không thể hiện một tuần lịch cố định. |
| Tuần bắt đầu Chủ nhật, kết thúc thứ Bảy | Cũng là một quy ước hợp lệ nhưng khác nhịp xem kế hoạch thứ Hai đã chọn; việc hạn Chủ nhật sẽ thuộc tuần khác so với định nghĩa này. |
| Lấy mọi việc quá hạn cùng mọi việc đến hạn tuần này | Hữu ích cho màn hình tổng hợp tồn đọng, nhưng sẽ trộn việc từ nhiều tuần vào danh sách “trong tuần”; nên là một mục riêng. |
| Lấy cả việc đã xong hoặc chưa có hạn | Việc đã xong không còn cần xử lý, còn việc chưa có hạn chưa đủ thông tin để xác định thuộc tuần nào. |

## 4. Dữ liệu và điều kiện lọc

Dữ liệu T1–T8 và toàn bộ phần giữa hai mốc “Mã nền” được chép nguyên từ `C1/starter/script.js` của tệp phát C1.zip. Không sửa dữ liệu để làm khớp kết quả.

| ID | Ngày hạn | Đã xong | Kết luận khi xem tuần 07–13/12/2026 |
|---|---|---|---|
| T1 | 06/12/2026 | Không | Loại: hạn ở tuần trước. |
| T2 | 07/12/2026 | Không | Lấy, kể cả khi xem vào 08/12: vẫn là hạn trong tuần này. |
| T3 | 06/12/2026 | Có | Loại: đã xong, đồng thời nằm ngoài tuần. |
| T4 | 08/12/2026 | Không | Lấy. |
| T5 | 07/12/2026 | Có | Loại: đã xong, dù hạn trong tuần. |
| T6 | 08/12/2026 | Không | Lấy. |
| T7 | 01/01/2027 | Không | Loại: ở tuần khác. |
| T8 | `null` | Không | Loại: chưa có hạn. |

Với dữ liệu có ngày dạng `YYYY-MM-DD` hợp lệ như đề bài, điều kiện là:

```text
done === false
và due là chuỗi ngày
và ngày thứ Hai đầu tuần <= due < ngày thứ Hai kế tiếp
```

`thisWeek(tasks, now)` trả về một mảng mới bằng `filter`, không sửa mảng đầu vào, không sửa thuộc tính của các việc và không thay đổi đối tượng `now`. Hàm nhận danh sách qua tham số, không phụ thuộc vào biến dữ liệu mẫu ở ngoài hàm.

## 5. Bảng trường hợp

Tất cả thời điểm bên dưới đều là **giờ địa phương của máy đang chạy**. Mong đợi được ghi trước theo định nghĩa, không lấy từ kết quả hàm.

| Thời điểm | Tuần được chọn | Mong đợi ID | Lý do kiểm tra |
|---|---|---|---|
| Chủ nhật 06/12/2026 23:59:59 | 30/11–06/12 | T1 | Ngay trước ranh giới tuần; T3 đã xong nên bị loại. |
| Thứ Hai 07/12/2026 00:00 | 07–13/12 | T2, T4, T6 | Ngay sau ranh giới tuần; ngày 06/12 bị loại. |
| Thứ Hai 07/12/2026 06:30 | 07–13/12 | T2, T4, T6 | Sáng sớm; nếu lấy ngày UTC ở Việt Nam có thể bị lùi về Chủ nhật. |
| Thứ Hai 07/12/2026 09:00 | 07–13/12 | T2, T4, T6 | Trường hợp xem kế hoạch đầu tuần thông thường. |
| Thứ Ba 08/12/2026 06:30 | 07–13/12 | T2, T4, T6 | T2 trễ trong tuần vẫn được giữ, T5 đã xong vẫn bị loại. |
| Chủ nhật 13/12/2026 23:59:59 | 07–13/12 | T2, T4, T6 | Giây cuối tuần vẫn giữ các việc chưa xong trong tuần đó. |
| Thứ Hai 14/12/2026 00:00 | 14–20/12 | Rỗng | Sang tuần mới, các hạn tuần cũ không tự chuyển sang. |
| Chủ nhật 27/12/2026 23:59:59 | 21–27/12 | Rỗng | Ngay trước tuần chứa ngày đầu năm mới. |
| Thứ Hai 28/12/2026 00:00 | 28/12–03/01 | T7 | Tuần đi qua ranh giới tháng và năm. |
| Thứ Sáu 01/01/2027 06:30 | 28/12–03/01 | T7 | Sáng sớm ngày đầu năm; hạn hôm nay vẫn thuộc tuần. |
| Chủ nhật 03/01/2027 23:59:59 | 28/12–03/01 | T7 | Cuối tuần đi qua năm, T7 chưa xong nên vẫn được lấy. |
| Thứ Hai 04/01/2027 00:00 | 04–10/01 | Rỗng | Sau ranh giới tuần đi qua năm, T7 bị loại. |

## 6. Cách triển khai

1. `getDay()` trả Chủ nhật là 0; biểu thức `(now.getDay() + 6) % 7` đổi thành số ngày đã trôi qua kể từ thứ Hai.
2. Tạo một `Date` mới từ năm, tháng, ngày **địa phương** của `now`, rồi dùng `setDate` lùi về thứ Hai. Không đổi `now` của bên gọi.
3. Tạo một ngày mới từ đầu tuần và cộng 7 **ngày lịch** để lấy thứ Hai kế tiếp. Không cộng cố định `7 * 24 * 60 * 60 * 1000`, vì tuần ở nơi có đổi giờ mùa hè có thể không dài đúng 168 giờ.
4. Dùng `todayLocal` có sẵn để tạo chuỗi hai mốc. So sánh chuỗi ngày chuẩn sẽ cho thứ tự lịch đúng, kể cả qua tháng hoặc năm.
5. Lọc việc chưa xong, có hạn trong khoảng đã xác định. Kiểm tra chuỗi giúp loại `null` của T8 trước khi so sánh.

Không dùng `toISOString()` để xác định ngày hay tuần, không phân tích `YYYY-MM-DD` bằng `new Date(task.due)` và không chuyển ngày địa phương sang UTC. Hợp đồng đầu vào là `tasks` đúng cấu trúc của đề và `now` là một `Date` hợp lệ; đây không phải hàm xác thực dữ liệu ngày tùy ý.

Tệp xuất theo CommonJS:

```js
module.exports = { thisWeek, cases, tasks };
```

Điều kiện `require.main === module` giúp chỉ in bảng khi chạy trực tiếp. Khi giảng viên `require` tệp để gọi hàm, bảng không tự in ra.

## 7. Kết quả chạy thật

Chạy trong thư mục bài:

```powershell
node tuan_nay.js
```

Đã kiểm tra cú pháp bằng `node --check tuan_nay.js` và chạy bảng 12 hàng trên Node v24.14.1 với ba giá trị `TZ`:

| Múi giờ khi chạy | Kết quả đối chiếu | Bản ghi |
|---|---|---|
| `Asia/Ho_Chi_Minh` (Node hiển thị tên tương đương `Asia/Saigon`) | 12/12 hàng khớp | [ket_qua_viet_nam.txt](ket_qua_viet_nam.txt) |
| `UTC` | 12/12 hàng khớp | [ket_qua_utc.txt](ket_qua_utc.txt) |
| `America/New_York` | 12/12 hàng khớp | [ket_qua_new_york.txt](ket_qua_new_york.txt) |

Đây là kết quả của bảng trường hợp công khai trong bài làm, không phải kết quả bộ kiểm ẩn của giảng viên. Chỉ đổi `TZ` cho tiến trình chạy Node để kiểm tra; không đổi múi giờ hệ thống Windows và đã trả biến môi trường về giá trị ban đầu sau khi chạy.
