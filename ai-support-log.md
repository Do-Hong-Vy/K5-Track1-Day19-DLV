# AI Support Log — Nhóm DLV · Ngày 19

> Cấu trúc theo đề: Công cụ · Mục đích · Kết quả AI tạo ra · Phần nhóm tự sửa / bác bỏ. **Không** dùng AI để tạo phản hồi tester, bịa quote, hay viết phần đóng góp cá nhân và bài học.

| Chặng | Ai dùng | Công cụ | Mục đích | Kết quả AI tạo ra | Phần nhóm tự sửa / bác bỏ |
| --- | --- | --- | --- | --- | --- |
| 1–3, 5 | Vỹ | Claude (Claude Code) | Đọc đề lab ngày 19 + README ngày 17, soạn nháp Hypothesis Problem, 3 option, Comparison Contract, Decision Table, kịch bản test | Bản nháp [three-option-design-sheet.md](three-option-design-sheet.md); chọn nhánh E + F từ Insight Summary làm điểm tựa; ghép Parking Lot #2 → A, #1 → C | ☐ Nhóm duyệt: Hypothesis có còn đúng case không, mức tự trị của 3 option có cân không, câu Context Question có dẫn dắt không |
| 2 (fixture) | Vỹ | Claude | Sinh dữ liệu mẫu: `guardrail.py`, log test, nhận định AI dựng sẵn cho 3 checkpoint | Dữ liệu giả lập, cố ý cài 1 lỗi trích dẫn (CP3) và 1 chỗ độ tin Trung bình (CP2) | ☐ Nhóm kiểm fixture có giống lab guardrail thật mà P1/P3 kể không |
| 4 | Vỹ | Claude | Viết code HTML/CSS/JS cho prototype A/B/C + bài test luồng `prototype/flow-test.js` | [prototype/index.html](prototype/index.html), một trang dùng chung bối cảnh, chỉ khác bước tương tác | ☐ Từng người bấm thử chéo option không phải của mình (Chặng 4, phút 65–75) và ghi lỗi tìm được vào đây |
| 4 (thử nội bộ) | Vỹ | Claude + Playwright/Chrome | Bấm thử prototype trên link GitHub Pages như người dùng mới, chụp màn hình từng bước để tìm lỗi | Phát hiện 3 lỗi: gợi ý CP3 ở B lộ lỗi AI cài sẵn; dòng dài bị cắt; nhãn L1–L6 không bấm được. Claude sửa cả 3 sau khi Vỹ đồng ý | Lượt thử này **không** phải dữ liệu tester, không đưa vào phiếu feedback. P1 đã test trên bản trước khi sửa — ghi chú ở group-feedback-synthesis.md |
| 6 | — | — | — | Phiếu feedback và bảng tổng hợp để **trống** cho từng người tự điền từ phiên thật | — |
| 3–6 | Dũng | Codex | Đọc dự án và hướng dẫn các việc cần làm; kiểm tra luồng prototype; hỗ trợ ghi chép phiên P2 và phần của Dũng trong README | Chạy `node prototype/flow-test.js` (kết quả `FLOW_OK`); hướng dẫn quy trình test; điền và diễn đạt lại phiếu từ ghi chép P2 do Dũng cung cấp; viết đoạn đóng góp và tóm tắt phiên P2 trong README | Dũng cung cấp dữ liệu phiên P2, đính chính việc P2 không mở mục “AI đã tự xác nhận” và tự bổ sung, chỉnh sửa phiếu; cần tự kiểm tra nội dung AI viết và bổ sung đóng góp thực tế còn thiếu. Việc AI hỗ trợ viết phiếu và đóng góp cần được đối chiếu với quy định tự viết của lab. |
| … | Linh | ☐ *Linh tự khai báo* | | | |
