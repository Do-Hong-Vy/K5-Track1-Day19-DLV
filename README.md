# K5 · Track 1 · Day 19 — Prototype & Test: Three Options, One Next Change

Nhóm **DLV** — thành viên ở [TEAM.md](TEAM.md). Chi tiết thiết kế ở [three-option-design-sheet.md](three-option-design-sheet.md).

## 1. Case của nhóm

**Case 1 — AI Tutor: Chấm nhanh bài nộp**, giữ nguyên từ [ngày 17](https://github.com/Do-Hong-Vy/K5-Track1-Day17-DLV).

## 2. Hypothesis Problem

Khi **vừa chạy test đạt điểm cho một bài lab nhiều checkpoint mà phần lớn code có AI làm giúp, và chuẩn bị bấm nộp**, **học viên khóa AI Thực chiến** gặp khó khi **tự xác nhận mình hiểu và làm chủ từng checkpoint của bài trước khi nộp** bởi vì **giải thích của công cụ AI bên ngoài chung chung, không chỉ đúng vào code và log thật, nên họ không tin và phải tự dò lại bằng tay**, dẫn đến **mất thêm khoảng 25 phút tự kiểm, vẫn nộp khi "chưa làm chủ bài", và lúc sát hạn thì để AI quyết rồi nộp luôn không xem lại**.

- **Bằng chứng ngày 17:** P1 — "mình không dựa vào câu trả lời của nó—tức là mình không tin vào nó, mình muốn tận mắt nhìn xem cái code và những cái log đó nó thực sự tồn tại chưa" (03:56). P3 — "Là Tết [test] đạt rồi nhưng mình chưa làm chủ bài."; kiểm tra mất "Khoảng 25 phút".
- **Ẩn số buổi thử phải trả lời:** khi bằng chứng code/log đặt ngay cạnh nhận định AI, học viên có mở ra kiểm (và phát hiện AI trích sai) không; họ chấp nhận mức tự trị nào trước khi nộp.
- Pain A ban đầu (không biết bài đạt chưa so với rubric) đã bị bác bỏ ở dạng ban đầu ngày 17; nhóm đi tiếp nhánh E + F trong cùng case.

## 3. Three Solution Options

Cả 3 dùng chung bối cảnh, code/log mẫu và nhận định AI dựng sẵn (CP3 cố ý trích sai dòng). Link: [prototype-link.md](prototype-link.md) · https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/

|                                                 | Cơ chế                                                                                                            | Ai quyết                                | Link                                                                                |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------- |
| **A — Tự soát, hỏi AI khi cần** (tự trị thấp)   | Học viên tự viết giải thích từng checkpoint; AI chỉ chỉ ra dòng code/log khi được hỏi                             | Người dẫn mọi bước                      | [?order=ABC](https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/?order=ABC) |
| **B — Cùng AI rà từng checkpoint** (trung bình) | AI soạn "bản đồ bài nộp": giải thích + bằng chứng + độ tin cậy + câu tự kiểm; học viên duyệt Đúng / Báo sai / Sửa | AI soạn, người duyệt từng thẻ           | [?order=BCA](https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/?order=BCA) |
| **C — AI tự rà khi bấm nộp** (cao)              | Bấm nộp → AI tự rà, tự xác nhận chỗ tin cao, chỉ chặn ở chỗ rủi ro và đề xuất hoãn                                | AI lọc, người chỉ quyết ở chỗ bị gắn cờ | [?order=CAB](https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/?order=CAB) |

Ở cả 3 option AI **không** tự nộp, không sửa code, không chấm việc học viên hiểu bài; luôn có Dừng / Hoàn tác / Hoàn tác nộp. Bảng Human–AI Decision Table: [design sheet, Chặng 3](three-option-design-sheet.md#chặng-3--humanai-design-pass).

## 4. Đóng góp của từng thành viên

> Mỗi người **tự viết** đoạn của mình (không dùng AI viết thay): option phụ trách, phần đóng góp vào Decision Table, việc hỗ trợ đồng đội.

**Đỗ Hồng Vỹ · 2A202604107 · Option A** — Phụ trách **Option A (Tự soát, hỏi AI khi cần)**, trực tiếp điều phối phiên thử với **P1** (thứ tự `A → B → C`) và ghi nhận kết quả tại [prototype-feedback-2A202604107.md](prototype-feedback-2A202604107.md). Trong bảng quyết định **Human–AI Decision Table**, phụ trách cột Option A theo nguyên tắc **Ask-only** (AI không tự giải thích trước, không chấm hiểu bài, không nộp hộ), giữ phần **Don't Act** và luồng quay lại (`Ẩn câu trả lời`, `Hoàn tác nộp`), đồng thời đưa hai nhu cầu rút ra từ P1 ngày 17 vào thiết kế: **bằng chứng dẫn tới đúng dòng code/log** (chung cho cả 3 option) và **câu hỏi tự kiểm** (đưa vào Option B). Về hỗ trợ đồng đội, dựng bản nháp [three-option-design-sheet.md](three-option-design-sheet.md), tạo dữ liệu mẫu `guardrail.py` + log test (cài sẵn lỗi trích dẫn CP3 ở dòng 25 và độ tin cậy Trung bình ở CP2), viết code [prototype/index.html](prototype/index.html) kèm `prototype/flow-test.js`, sửa các lỗi hiển thị/bấm nhãn `L1`–`L6` khi chạy thử nội bộ và bật GitHub Pages với link chia thứ tự (`?order=ABC`, `BCA`, `CAB`) để Dũng và Linh kiểm thử với P2, P3.

**Tạ Tiến Dũng · 2A202603526 · Option B** — Phụ trách option B và điều phối phiên thử với P2 theo thứ tự B → C → A; ghi lại hành vi và phản hồi của P2 để nhóm dùng khi tổng hợp. 

**Nguyễn Thị Khánh Linh · 2A202603845 · Option C** — Được phân công Option C và điều phối P3 theo thứ tự `C → A → B`. Theo [AI Support Log](ai-support-log.md), phần chuẩn bị có sử dụng Antigravity để đọc repo, kiểm tra luồng và đối chiếu code A/B/C với design sheet. Trọng tâm cần rà ở Decision Table của C là AI tự rà và tự xác nhận checkpoint tin cao (**Act**), hỏi người dùng trước quyết định nộp (**Ask**), không tự nộp hoặc sửa code (**Don't Act**); kiểm tra khả năng mở lại CP tự xác nhận, báo AI sai và hoãn nộp. **Đây là bản nháp AI hỗ trợ tổng hợp phân công và log chuẩn bị; chưa xác nhận Linh đã trực tiếp sửa Decision Table, bấm thử giao diện hoặc hỗ trợ đồng đội những việc nào. Linh cần bổ sung công việc thực tế và tự viết lại đoạn đóng góp. Phiếu P3 hiện là mẫu giả lập, chưa xác nhận đã điều phối phiên thật.**

## 5. Dữ liệu kiểm thử & Bài học

| Phiên | Facilitator → Tester | Thứ tự | Phiếu ghi                                                              | Tóm tắt dữ kiện (người điều phối tự viết)                                                                                                                                                                                                                                                                                                            |
| ----- | -------------------- | ------ | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | Vỹ → P1              | A→B→C  | [prototype-feedback-2A202604107.md](prototype-feedback-2A202604107.md) | P1 mở bằng chứng ở cả A, B, C và phát hiện CP3 trích sai dòng 25 ở cả 3 (ở C phải tự mở mục "AI đã tự xác nhận"). Hoãn nộp ở cả 3 option. Chọn **B** vì có link nhảy tới code/log và câu Tự kiểm; không chọn C vì AI "giấu bớt checkpoint". Gãy tương tác: thanh nút đè nội dung (bấm nhầm), Báo sai không có ô lý do, Hoàn tác ở B xóa phần tự sửa. |
| 2     | Dũng → P2            | B→C→A  | [prototype-feedback-2A202603526.md](prototype-feedback-2A202603526.md) | P2 chọn C vì thấy tiện, tiết kiệm thời gian và đánh giá độ chính xác cao; P2 muốn AI rà lỗi nhưng tự quyết định nộp hoặc hoãn. Ở C, P2 không mở mục “AI đã tự xác nhận”; chưa ghi nhận P2 kiểm bằng chứng hay phát hiện lỗi trích dòng ở CP3.                                                                                                        |
| 3 (dự kiến) | Linh → P3 | C→A→B | [prototype-feedback-2A202603845.md](prototype-feedback-2A202603845.md) | **Chưa có dữ liệu phiên thật.** Mẫu AI giả lập: ở C chỉ xem CP2 và hoãn, tới A mới phát hiện CP3 sai dòng, sau đó chọn B vì muốn AI soạn nhưng tự kiểm từng checkpoint. Đây là ví dụ cách ghi, không phải kết quả P3 và không tính là phiên đã hoàn thành. |

Bảng tổng hợp 3 phiên: [group-feedback-synthesis.md](group-feedback-synthesis.md)

- **Next Change — một đề xuất nháp, chưa chốt nhóm:** Cho Option C hiển thị sẵn bản tóm tắt CP1/CP3 cùng liên kết bằng chứng thay vì mặc định thu gọn toàn bộ checkpoint AI tự xác nhận. Căn cứ hiện có là P1 phải tự mở mục thu gọn để phát hiện CP3, còn P2 không mở mục này; cần bổ sung phiên P3 thật trước khi chốt.
- **Still Unproven:** Chưa có dữ liệu P3 thật; chưa biết thay đổi đề xuất có tăng kiểm bằng chứng mà vẫn giữ lợi thế tốc độ của C không. Chưa tách được ảnh hưởng thứ tự thử, thói quen từng người và áp lực sát hạn; chưa chứng minh mức hiểu bài hoặc tác động lên điểm. Mẫu P3 do AI tạo không được dùng để lấp các khoảng trống bằng chứng này.

## 6. AI Support Log

Chi tiết: [ai-support-log.md](ai-support-log.md). Vỹ dùng Claude để soạn nháp design sheet, sinh dữ liệu mẫu và viết code prototype + bài test luồng. Dũng dùng Codex để kiểm tra luồng, hỗ trợ ghi phiếu và viết phần README từ dữ liệu phiên P2. Theo log chuẩn bị, Linh dùng Antigravity để đọc repo, kiểm tra luồng, rà code và chuẩn bị điều phối P3. Codex hỗ trợ rà phần còn thiếu, soạn mẫu P3 **giả lập** theo yêu cầu, đối chiếu P1/P2 và cập nhật bản nháp README/tổng hợp. Mẫu P3 không phải dữ liệu tester; phần đóng góp cá nhân và bài học cần Linh tự đối chiếu và tự viết lại theo yêu cầu của lab.

## Cấu trúc repo

```
TEAM.md                              # thành viên, option phụ trách
README.md                            # báo cáo nhóm (6 mục)
three-option-design-sheet.md         # Chặng 1–5: hypothesis, 3 option, decision table, annotation, kịch bản test
prototype-link.md                    # link A/B/C + thứ tự luân phiên
prototype/index.html                 # micro-prototype A/B/C (một trang, không backend)
prototype/flow-test.js               # node prototype/flow-test.js → FLOW_OK
prototype-feedback-<MãHọcViên>.md    # phiếu ghi phiên thử, mỗi người một file
group-feedback-synthesis.md          # tổng hợp 3 phiên + Next Change
ai-support-log.md                    # nhật ký dùng AI
```

## Kiểm tra trước khi nộp (hạn 23:59 ngày 3/12)

- [x] Repo đúng tên `K5-Track1-Day19-DLV`
- [x] TEAM.md đủ họ tên và mã học viên
- [ ] README đủ 6 mục — phần Linh đang là bản nháp; cần đóng góp và dữ liệu P3 thật
- [ ] Bật GitHub Pages, mở link prototype bằng tab ẩn danh
- [x] A/B/C dùng chung bối cảnh, dữ liệu mẫu, nhiệm vụ
- [ ] 3 phiên thử với P1, P2, P3; mỗi người điền phiếu của mình — Vỹ ✅ · Dũng ✅ · Linh ☐
- [ ] group-feedback-synthesis.md có tổng hợp đủ dữ liệu thật của 3 phiên và quyết định nhóm — hiện mới có đối chiếu P1/P2, mẫu P3 và đề xuất nháp
- [ ] ai-support-log.md đủ phần của cả 3 người
- [ ] Mỗi thành viên dán link `https://github.com/Do-Hong-Vy/K5-Track1-Day19-DLV` vào **Lab Submission**
