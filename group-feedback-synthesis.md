# Group Feedback Synthesis — Nhóm DLV

> Cả nhóm điền trong 20 phút sau 3 phiên thử, đặt 3 phiếu cạnh nhau: [Vỹ · P1](prototype-feedback-2A202604107.md) · [Dũng · P2](prototype-feedback-2A202603526.md) · [Linh · P3](prototype-feedback-2A202603845.md). Chỉ dùng dữ kiện có trong 3 phiếu.

> ⚠ **Phiên bản prototype giữa các phiên:** P1 test trên bản giao diện mới (3 tab, hộp hướng dẫn, mỗi lúc một checkpoint — commit `e38b821`), theo các chi tiết trong phiếu của Vỹ. Sau phiên P1, sửa **2 lỗi kỹ thuật** P1 gặp trước khi P2, P3 test: (1) thanh nút Nộp / Hoãn ghim ở đáy đè lên nội dung khiến bấm nhầm — nay tách hẳn khỏi vùng cuộn; (2) bấm "Xem trong code và log" không cuộn đủ các dòng bằng chứng (CP2 dòng 18–19) — nay cuộn tới giữa nhóm dòng. **Cơ chế A/B/C không đổi.** Các phát hiện thiết kế khác của P1 (Báo sai không có ô lý do, Hoàn tác ở B xóa phần tự sửa, vẫn nộp được khi chưa tick / đã báo sai) **giữ nguyên** để xem P2, P3 có gặp lại không.

## Bảng tổng hợp

| Nội dung | Feedback 1 (P1 · Vỹ · ABC) | Feedback 2 (P2 · Dũng · BCA) | Feedback 3 (P3 · Linh · CAB) | Pattern / Điểm đối lập |
| --- | --- | --- | --- | --- |
| **First Action** | A: đọc hướng dẫn, bấm `Tiếp tục`, liếc `guardrail.py` · B: chọn `Phân tích bài` trước · C: bấm `Nộp bài` chờ rà (~2s, tổng ~8–9s) | Tìm hỗ trợ AI ở A, gợi ý AI ở B và chức năng AI tự rà ở C; chưa ghi rõ nút đầu tiên ở A/C | … | … |
| **Major Breakdown** | Thanh nút dưới đè nội dung gây bấm nhầm (A, C); CP2 không cuộn tới dòng 18–19; ở B `Hoàn tác` xóa phần tự sửa và `Báo sai` thiếu ô lý do; ở C thu gọn CP1 & CP3 làm mất tin | Không ghi nhận hiểu nhầm; P2 tự tìm hiểu và thao tác | … | … |
| **Evidence** — ai phát hiện CP3 trích sai dòng 25, ở option nào | **Có, ở cả 3 option (A, B, C):** bấm `Xem trong code và log` / `Dòng 25`, thấy dòng 25 chỉ `return` (log ở dòng 10 trong `check_input()`). Ở C tự mở mục thu gọn; ở A phát hiện thêm `"2 lần chặn"` vs 3 dòng WARNING | C: không mở mục “AI đã tự xác nhận”; chưa ghi nhận việc kiểm bằng chứng hoặc phát hiện lỗi CP3 ở A/B/C | … | … |
| **Control Taken** | A: `Hỏi AI`, `Ẩn câu trả lời`, `Mình đã hiểu`, `Hoãn`, `Hoàn tác nộp` · B: `Xem gợi ý`, `Đúng` (CP1–2), `Báo sai` (CP3), `Sửa giải thích`, `Hoàn tác`, `Tự soát thủ công` · C: mở mục thu gọn, `Bỏ qua cảnh báo`, `Báo AI sai`, `Hoàn tác nộp`, `Hoãn (AI đề xuất)` | Phiếu ghi hoãn ở B; có ghi “sửa bài” ở C nhưng cần xác nhận tên nút. Ghi chú chung có Báo sai, Dừng và Hoãn, chưa rõ từng option | … | … |
| **Selected Option** | **Option B** | **Option C** — thấy tiện, tiết kiệm thời gian và đánh giá độ chính xác cao | Option … | *(không đếm phiếu — ghi vì sao)* |
| **Key Trade-off** | Chấp nhận đọc nhiều chữ hơn C để có link nhảy tới code/log + câu `Tự kiểm` và giữ quyền tự sửa/tự quyết nộp, thay vì gõ tay cả 3 CP như A hoặc để AI ẩn checkpoint như C | Muốn AI kiểm tra sai sót và giữ quyền tự nộp hoặc hoãn; chưa ghi nguyên văn điều sẵn sàng đánh đổi | … | … |

## Quyết định của nhóm

- **Đúng MỘT Next Change:** …
- **Dữ kiện từ 3 phiên dẫn tới quyết định này** (trích phiếu, có option + hành vi): …
- **Still Unproven sau 3 phiên:** …

> Nhắc lại giới hạn: 3 phiên ngắn chỉ cho thấy chỗ tương tác gãy và hướng cho vòng sau, **không** chứng minh giá trị sản phẩm. Ẩn số từ ngày 17 — "chưa làm chủ bài" có gây hậu quả thật về điểm không — buổi thử prototype không trả lời được.
