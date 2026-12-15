# S01-S1 — Định nghĩa “việc trong tuần”

Bài tập về nhà Session 01 — AI Driven Software Development, lớp CNTT1.

- **Thiết kế và bảng trường hợp:** [thiet_ke.md](thiet_ke.md).
- **Mã nguồn:** [tuan_nay.js](tuan_nay.js), xuất `thisWeek(tasks, now)` và `cases` theo CommonJS.
- Định nghĩa: việc chưa xong có hạn thuộc tuần từ thứ Hai đến hết Chủ nhật theo giờ máy; giữ việc trễ trong chính tuần, loại việc từ tuần trước và việc chưa có hạn.

Chạy bằng Node 18 trở lên, không cần cài thư viện:

```sh
node tuan_nay.js
```

Bảng 12 hàng đã chạy khớp trên Node v24.14.1 tại ba múi giờ: [Việt Nam](ket_qua_viet_nam.txt), [UTC](ket_qua_utc.txt), [New York](ket_qua_new_york.txt). Chưa chạy bộ kiểm ẩn của giảng viên.

Đây là bản có trợ lý AI hỗ trợ soạn và chạy kiểm tra. Đề quy định AI-0; không mô tả bản này là người học tự thực hiện không dùng AI. Người học cần tự đọc, hiểu và thực hiện lại theo quy định lớp.
