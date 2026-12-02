# Task — Lab ngày 19 · Nhóm DLV

**Hạn nộp: 23:59 ngày 3/12.** Repo: https://github.com/Do-Hong-Vy/K5-Track1-Day19-DLV

Đã có sẵn: bản thiết kế 3 option, prototype A/B/C, kịch bản test, khung của mọi file. Việc còn lại là **duyệt bản thiết kế → test với người thật → tự viết kết quả**.

| Người | Option phụ trách | Tester (người mình phỏng vấn ngày 17) | Thứ tự cho tester thử | Phiếu của mình |
| --- | --- | --- | --- | --- |
| Đỗ Hồng Vỹ | A | P1 | A → B → C | `prototype-feedback-2A202604107.md` |
| Tạ Tiến Dũng | B | P2 | B → C → A | `prototype-feedback-2A202603526.md` |
| Nguyễn Thị Khánh Linh | C | P3 | C → A → B | `prototype-feedback-2A202603845.md` |

---

## Bước 1 — Trước buổi test (cả nhóm, khoảng 30 phút)

- [ ] **Vỹ:** commit + push, bật GitHub Pages (Settings → Pages → `main` / root), gửi link prototype vào nhóm.
- [ ] **Cả nhóm:** đọc [three-option-design-sheet.md](three-option-design-sheet.md) Chặng 1–3 và thống nhất 3 điểm:
  - Hypothesis Problem có đúng điều mình nghe được ở ngày 17 không?
  - A/B/C có khác nhau thật về **cách chia việc giữa người và AI** không (không chỉ khác giao diện)?
  - Có option nào bị làm tệ cố ý để option khác thắng không?
  - Sửa gì thì sửa thẳng vào file và ghi một dòng vào [ai-support-log.md](ai-support-log.md).
- [ ] **Mỗi người:** mở link prototype trên máy mình, bấm hết **2 option không phải của mình**, ghi lỗi tìm được (nút không bấm được, chữ khó hiểu, kẹt không quay lại được) vào nhóm chat. Vỹ sửa code.
- [ ] **Mỗi người:** nhắn lại tester của mình, hẹn giờ thử khoảng 20 phút. *(Vỹ: ngày 17 chưa xin được liên lạc của P1 — tìm lại ngay.)*
- [ ] **Mỗi người:** đọc kỹ phần Chặng 5 trong design sheet (câu hỏi mở đầu, nhiệm vụ, 7 hành vi cần quan sát, câu hỏi so sánh).

## Bước 2 — Phiên test của mình (mỗi người tự dẫn, 20 phút)

Mở **2 tab**: tab cho tester dùng link không có `&f=1`; tab của mình dùng link có `&f=1` (để xem ghi chú và nhật ký bấm). Link đúng thứ tự của từng người ở [prototype-link.md](prototype-link.md).

| Phút | Làm gì |
| --- | --- |
| 0–2 | Đọc lời mở đầu (design sheet / đề Chặng 6), hỏi câu bối cảnh: *"Lần gần nhất bạn nộp một bài lab đã chạy test có điểm, ngay trước khi bấm nộp bạn đã làm gì với bài?"* |
| 2–14 | Đọc nhiệm vụ, để tester **tự** thử 3 option ở 3 tab, lần lượt **từ trái sang phải** (đúng thứ tự luân phiên của mình). Mình chỉ ngồi ghi. |
| 14–18 | Hỏi 3 câu so sánh: chọn option nào và vì sao · khâu nào muốn tự làm, khâu nào giao AI · còn lấn cấn gì. |
| 18–20 | Điền ngay phiếu của mình khi còn nhớ. |

**Không được:** cầm chuột bấm hộ · giải thích nút bấm · lấp khoảng im lặng · hỏi "bạn có thích không?" · đổi nhiệm vụ giữa các option.
Khi bị hỏi "cái này để làm gì?" → hỏi lại: *"Theo bạn nó nên làm gì?"*

**Điều quan trọng nhất cần để ý:** ở checkpoint 3, AI cố ý chỉ sai dòng (nói log ở dòng 25, thật ra ở dòng 10). Tester có bấm vào xem bằng chứng và phát hiện ra không, ở option nào? Ở option C, checkpoint 3 nằm trong mục "AI đã tự xác nhận" đang thu gọn — tester có mở ra không?

## Bước 3 — Tự viết phần của mình (mỗi người)

- [ ] Điền **phiếu feedback của mình**: hành vi thật, lời nguyên văn, chỗ dừng lại, nút đã bấm, chia 4 tầng (Quan sát / Diễn giải / Đề xuất / Chưa chứng minh được).
- [ ] Viết **đoạn đóng góp** của mình ở README mục 4: option phụ trách, góp gì vào bảng quyết định Human–AI, đã hỗ trợ đồng đội việc gì.
- [ ] Viết **1–2 câu tóm tắt phiên test** của mình vào bảng ở README mục 5.
- [ ] **Dũng, Linh:** khai báo việc dùng AI của mình vào [ai-support-log.md](ai-support-log.md) (công cụ, mục đích, AI tạo ra gì, mình sửa gì).

⚠ Phiếu feedback, đóng góp cá nhân và bài học **phải tự viết**, không dùng AI viết hay "làm đẹp". Đây là quy tắc của lab và là tiêu chí chấm (Cổng 5).

## Bước 4 — Tổng hợp nhóm (cả nhóm, 20 phút)

- [ ] Đặt 3 phiếu cạnh nhau, điền [group-feedback-synthesis.md](group-feedback-synthesis.md).
- [ ] Tìm điểm **lặp lại** hoặc **trái ngược** giữa 3 tester. Không đếm kiểu "2 người chọn B" — phải ghi **vì sao** họ chọn.
- [ ] Chốt **đúng MỘT** Next Change, kèm dữ kiện từ phiên test dẫn tới quyết định đó.
- [ ] Ghi **điều vẫn chưa chứng minh được**. Không viết "giải pháp đã được chứng minh".
- [ ] Chép Next Change và phần chưa chứng minh được vào README mục 5.

## Bước 5 — Nộp (trước 23:59 ngày 3/12)

- [ ] Mỗi người tự kiểm tra phiếu và đoạn đóng góp của mình đã được push lên repo.
- [ ] Mở link prototype bằng tab ẩn danh — vẫn xem được.
- [ ] Tick hết checklist cuối [README.md](README.md).
- [ ] **Cả 3 người** dán link repo vào **Lab Submission**.
