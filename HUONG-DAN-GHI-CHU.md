# Cách thêm ghi chú học

Người học gửi nội dung buổi học (chữ, ảnh chụp vở, tệp). Mỗi môn mỗi ngày là một mục trong `GHI_CHU` ở file `ghi-chu.js`:

```js
{ mon: 'Luật dân sự 1',            // đúng tên môn trong data.js
  ngay: '2027-09-06',              // năm-tháng-ngày của buổi học
  bai: 'Giao dịch dân sự',         // tên bài
  tomTat: 'Hai đến ba câu về ý chính của buổi học.',
  y: ['Ý chính 1', 'Ý chính 2'],
  luat: ['Điều 117 Bộ luật Dân sự 2015: điều kiện có hiệu lực'],   // có thể bỏ
  hoi: [['Câu hỏi tự kiểm tra?', 'Đáp án ngắn.']],                 // có thể bỏ
  xem: ['Chỗ chưa rõ, cần hỏi giảng viên'] },                      // có thể bỏ
```

Quy tắc:

- Tóm tắt từ nội dung người học gửi. Phần tự bổ sung phải ghi rõ "(bổ sung)".
- Đối chiếu số điều luật với văn bản đang có hiệu lực. Chỗ ghi chép khác với luật, hoặc không đọc được, đưa vào `xem`, không tự sửa im lặng.
- Trang công khai: không đưa tên, số điện thoại, điểm số, thông tin vụ việc thật của người khác, hay ảnh và tài liệu nguyên văn của giảng viên.
- Dấu nháy đơn trong nội dung viết là `\'`. Chạy `node kiem-tra.js` trước khi đẩy lên.
