# Three-Option Design Sheet — Nhóm DLV

> Case giữ từ ngày 17: **AI Tutor: Chấm nhanh bài nộp**. Đầu vào: [README ngày 17](https://github.com/Do-Hong-Vy/K5-Track1-Day17-DLV) (Insight Summary mục 4, Solution Parking Lot mục 2.7).
>
> **Trạng thái:** bản nháp do Vỹ soạn cùng Claude (xem [ai-support-log.md](ai-support-log.md)). ✅ Cả nhóm đã duyệt Chặng 1–3 trước khi build và thử nghiệm.

---

## Chặng 1 — Khoá giả thuyết

### Đọc lại Insight Summary ngày 17

- **Insight làm điểm tựa:** Insight 1 + 2 — học viên đã có điểm test và đã nhờ AI bên ngoài soát bài, nhưng **không tin giải thích chung chung của AI**, phải tự mở code/log để kiểm, và vẫn thấy **"chưa làm chủ bài"** khi nộp.
- **Ẩn số muốn buổi thử trả lời:** khi AI chỉ ra bằng chứng gắn với code/log thật của từng checkpoint, học viên có **thật sự mở bằng chứng ra kiểm** không, và họ chấp nhận để AI tự làm tới mức nào trước khi bấm nộp.

> Giả thuyết ban đầu ngày 17 (Pain A — không biết bài đạt chưa so với rubric định tính) **đã bị bác bỏ ở dạng ban đầu** với lab có test tự động. Ngày 19 nhóm đi tiếp theo nhánh **E + F**, vẫn trong case "AI Tutor lúc nộp bài", không đổi case.

### Hypothesis Problem (5 thành tố)

Khi **[Situation] vừa chạy test đạt điểm cho một bài lab nhiều checkpoint mà phần lớn code có AI làm giúp, và chuẩn bị bấm nộp**, **[User] học viên khóa AI Thực chiến** gặp khó khi **[Job] tự xác nhận mình hiểu và làm chủ từng checkpoint của bài trước khi nộp** bởi vì **[Barrier] giải thích của công cụ AI bên ngoài chung chung, không chỉ đúng vào code và log thật, nên họ không tin và phải tự dò lại bằng tay**, dẫn đến **[Consequence] mất thêm khoảng 25 phút tự kiểm, vẫn nộp khi "chưa làm chủ bài", và lúc sát hạn thì để AI quyết rồi nộp luôn không xem lại**.

### Bằng chứng từ ngày 17 (trích Insight Summary)

| Thành tố | Bằng chứng | Nguồn |
| --- | --- | --- |
| Situation | "Mình chạy bài Tết [test] có điểm rồi nhưng lúc nộp vẫn chưa yên tâm" | P3 |
| Barrier | "mình không dựa vào câu trả lời của nó—tức là mình không tin vào nó, mình muốn tận mắt nhìn xem cái code và những cái log đó nó thực sự tồn tại chưa" | P1, 03:56 |
| Barrier | "có lúc nó nói đã làm đủ nhưng giải thích rất chung. Mình không biết nó đang dựa vào bài thật hay chỉ trả lời cho có." | P3 |
| Job | "Là Tết [test] đạt rồi nhưng mình chưa làm chủ bài." | P3 |
| Consequence | Riêng việc kiểm tra mất "Khoảng 25 phút" | P3 |
| Consequence | Lần sát giờ để AI quyết định rồi bấm nộp luôn, không xem lại hết | P1, 06:09–06:44 (chưa neo được bài cụ thể) |

### Ẩn số then chốt chưa được chứng minh

1. **(Hỏi được hôm nay)** Khi bằng chứng (dòng code, dòng log) được đặt ngay cạnh nhận định của AI, học viên có mở ra kiểm không — hay lướt qua và tin luôn? Họ có phát hiện được khi AI trích sai bằng chứng không?
2. **(Hỏi được hôm nay)** Mức tự trị nào học viên chấp nhận ở bước ngay trước khi nộp: tự làm và chỉ hỏi AI khi cần (A), cùng AI rà từng checkpoint (B), hay để AI tự rà và chỉ báo chỗ rủi ro (C)?
3. **(Không trả lời được hôm nay)** "Chưa làm chủ bài" có gây hậu quả thật về điểm không — ngày 17 cả 3 người đều chưa kể được lần bị trừ điểm. Buổi thử prototype **không** chứng minh được điều này.

🚪 **Gate 1:** đủ 5 thành tố ✅ · có bằng chứng ngày 17 ✅ · có ẩn số buổi thử phải trả lời ✅

---

## Chặng 2 — Ba Solution Options

### Mở lại Solution Parking Lot ngày 17

| # | Ý tưởng | Dùng hôm nay? |
| --- | --- | --- |
| 1 | AI chấm sơ bộ theo rubric lúc bấm nộp | → biến thể thành **C** (trigger lúc bấm nộp, nhưng soát *bằng chứng* thay vì *điểm*, vì test đã cho điểm) |
| 2 | Checklist tự kiểm, học viên tự tick | → nền của **A** (user-led) |
| 3 | Bài mẫu đạt / chưa đạt | Không — không giải quyết "hiểu bài của chính mình" |
| 4 | Giờ TA / FAQ | Không — nhánh human escalation, để vòng sau |
| 5 | Trợ lý AI soát trong lúc làm | Một phần ý trong **B** (giải thích từng checkpoint) |
| 6 | AI phân tích đề thành checklist từ đầu | Không — thời điểm khác Situation đã khoá |
| 7 | Nộp nháp sớm để kiểm tra tự động | Không — đã có test tự động (D) |

Bổ sung từ dữ liệu ngày 17 (không phải ý mới hoàn toàn): P1 tự hỏi AI "bằng chứng nó nằm ở đâu" và nhờ AI đặt câu hỏi lại để tự kiểm độ hiểu → đưa thành **bằng chứng truy vết** (chung cho cả 3 option) và **câu hỏi tự kiểm** (chỉ ở B).

### Comparison Contract — 70% giữ nguyên

| Thành phần | Quyết định chung cho A / B / C |
| --- | --- |
| **Target User** | Học viên khóa AI Thực chiến vừa làm xong một lab có test tự động, phần lớn code có AI làm giúp |
| **Situation** | Đã chạy test đạt 30/30, đang ở màn hình nộp bài, còn khoảng 4 tiếng trước hạn |
| **Task** | Trước khi nộp, tự xác nhận mình hiểu cả 3 checkpoint, rồi quyết định **nộp** hay **hoãn nộp để xem lại** |
| **Desired Outcome** | Học viên nộp (hoặc hoãn) với lý do rõ ràng về từng checkpoint; nếu AI sai, họ phát hiện được nhờ bằng chứng |
| **Content / Data Fixture** | Lab giả lập "Guardrail cho AI agent": file `guardrail.py` (26 dòng), log chạy test, điểm 30/30, và **cùng một bộ nhận định AI dựng sẵn** cho 3 checkpoint — trong đó CP1 đúng, CP2 có độ bất định thật (SĐT dạng +84 chưa được che), **CP3 trích sai dòng bằng chứng** (lỗi cố ý để thử "AI phải biết sai") |

### 30% khác biệt

| Tiêu chí | Option A — Tự soát, hỏi AI khi cần | Option B — Cùng AI rà từng checkpoint | Option C — AI tự rà khi bấm nộp |
| --- | --- | --- | --- |
| **Solution Mechanism** | Checklist 3 checkpoint; học viên tự viết giải thích; AI chỉ trả lời cho đúng checkpoint được hỏi | AI dựng "bản đồ bài nộp": giải thích + bằng chứng + độ tin cậy + câu hỏi tự kiểm cho từng checkpoint; học viên duyệt từng thẻ | Bấm nộp → AI tự rà cả bài, tự xác nhận chỗ nó tin cao, chỉ chặn lại ở chỗ rủi ro và hỏi nộp hay hoãn |
| **User Action** | Tự giải thích từng CP, tự tick "đã hiểu", tự bấm hỏi AI | Bấm "Phân tích", đọc từng thẻ, trả lời câu tự kiểm, đánh dấu Đúng / Sửa / Báo sai | Bấm nộp, đọc cảnh báo, chọn nộp luôn / hoãn / bỏ qua cảnh báo |
| **AI Action** | Chỉ ra dòng code + log cho 1 CP khi được hỏi | Giải thích cả 3 CP, gắn bằng chứng, hiển thị độ tin cậy, đặt câu hỏi | Tự rà 3 CP, tự xác nhận CP tin cao (thu gọn), gắn cờ CP độ tin thấp, đề xuất hoãn |
| **Trigger** | Người bấm "Hỏi AI chỗ này" | Người bấm "Phân tích bài" | AI tự chạy khi người bấm "Nộp bài" |
| **Primary Trade-off** | Chủ động và hiểu sâu nhất ↔ chậm nhất, tốn công gõ | Đủ thông tin, có thể tự kiểm ↔ nhiều chữ để đọc, tốn ~5 phút | Nhanh nhất, chỉ phiền khi có rủi ro ↔ dễ tin mù: lỗi của AI ở CP "tin cao" bị thu gọn, khó thấy |

### Distance Check

- **A khác B:** ở A học viên tự tạo ra lời giải thích và AI chỉ trả lời từng câu hỏi; ở B AI tạo trước toàn bộ lời giải thích và học viên chuyển sang vai người duyệt.
- **B khác C:** ở B học viên chủ động gọi AI và duyệt *mọi* checkpoint; ở C AI tự kích hoạt lúc nộp và tự quyết checkpoint nào đáng để người xem — người chỉ duyệt phần AI gắn cờ.
- **A khác C:** A là người dẫn, AI không bao giờ tự lên tiếng; C là AI dẫn, người chỉ can thiệp khi AI cảnh báo — hai đầu ngược nhau của phổ tự trị.

🚪 **Gate 2:** cùng user / task / outcome ✅ · khác cơ chế và phân quyền ✅ · không option nào cố tình làm tệ (C có lợi thế tốc độ thật) ✅

---

## Chặng 3 — Human–AI Design Pass

**Điểm tương tác then chốt:** khoảnh khắc ngay trước khi bấm nộp, học viên quyết định "mình đã hiểu bài đủ để nộp chưa".

**Việc AI tuyệt đối không làm ở cả 3 option (Don't Act):** không tự bấm nộp, không sửa code của học viên, không chấm "bạn đã hiểu bài" — vì đó là quyết định học tập và điểm số của học viên.

### Human–AI Decision Table

| Trụ cột | Option A | Option B | Option C |
| --- | --- | --- | --- |
| **1. Expectation** | Dòng ghi chú cố định: "AI chỉ chỉ ra dòng code/log liên quan khi bạn hỏi. AI không chấm việc bạn hiểu bài và không nộp hộ." | Ghi chú trước nút Phân tích: "AI đọc code và log của bạn để giải thích từng checkpoint. AI có thể trích sai — hãy mở bằng chứng để kiểm." | Thông báo khi chặn nộp: "AI đã tự rà bài trước khi nộp. AI chỉ đọc code và log, không chạy lại test, có thể sai. Bạn vẫn là người quyết định nộp." |
| **2. Role & Agency** | **Ask-only:** AI không tự hành động; chỉ trả lời khi được hỏi. Người làm phần chính vì mục tiêu là *tự hiểu* | **Act** ở việc soạn giải thích (sai thì chỉ tốn chút thời gian đọc) · **Ask** ở việc xác nhận từng CP (người bấm Đúng / Báo sai) | **Act** ở việc tự rà và tự xác nhận CP tin cao · **Ask** trước khi nộp (AI đề xuất hoãn, người chọn) · **Don't Act** ở việc nộp |
| **Cost of failure** | Thấp: AI sai một câu trả lời, người vẫn có lời giải thích của chính mình | Trung bình: người tin giải thích sai mà không mở bằng chứng | Cao nhất: CP3 bị AI tự xác nhận và thu gọn → người nộp với hiểu biết sai mà không biết |
| **3. Evidence** | Câu trả lời của AI luôn kèm số dòng code + dòng log; bấm vào thì tô sáng trong code viewer chung; badge độ tin cậy | Mỗi thẻ có link bằng chứng tô sáng code/log; badge **Cao / Trung bình** với lý do khi Trung bình ("chưa thấy test cho số +84") | Thẻ bị gắn cờ hiện viền vàng + lý do; CP được AI tự xác nhận hiện dạng thu gọn "✓ AI đã xác nhận" — vẫn mở được để xem bằng chứng |
| **4. Control & Recovery** | Edit: tự gõ lại; Dismiss: ẩn câu trả lời của AI; nộp lúc nào cũng được; sau khi nộp có **Hoàn tác nộp** | Stop khi AI đang phân tích; Edit giải thích tại chỗ; Báo sai bằng chứng; Undo từng thẻ; Fallback: "Tự soát thủ công" (chuyển sang checklist trống, giữ phần đã sửa) | Hoãn nộp; Bỏ qua cảnh báo; Báo AI sai; mở lại CP đã tự xác nhận; **Hoàn tác nộp**; tắt tự rà cho lần nộp này |

### Feedback & Data Check

- Nút **Báo sai** chỉ ghi nhận trong phiên (prototype không học từ phản hồi). Trong phiên thử, nhóm dùng nó để quan sát người dùng có phát hiện lỗi trích dẫn CP3 không.
- Dữ liệu đưa vào AI: chỉ code và log của bài đang nộp. Prototype không gửi dữ liệu đi đâu (canned output, chạy hoàn toàn trên trình duyệt).

🚪 **Gate 3:** ranh giới người/AI rõ ✅ · agency tương xứng rủi ro (không option nào tự nộp) ✅ · cả 3 có đường sửa và quay lại ✅

---

## Chặng 4 — Ghi chú điều hướng (Prototype Annotation)

> Các ghi chú này cũng hiện trong prototype khi mở với `?f=1` (bảng bên phải, chỉ cho người điều phối). Khi test với tester, mở link **không** có `?f=1`.

| | Option A | Option B | Option C |
| --- | --- | --- | --- |
| **We expect the tester to** | Gõ giải thích ít nhất 1 CP, bấm hỏi AI ở CP chưa chắc, tick đã hiểu rồi nộp | Bấm Phân tích, mở bằng chứng ở ít nhất 1 thẻ, nhận ra CP3 trích sai dòng 25 | Bấm Nộp, đọc cảnh báo CP2, quyết định hoãn hoặc nộp |
| **Watch for** | Có bỏ qua việc gõ không; có mở bằng chứng AI chỉ ra không | Có đọc badge Trung bình ở CP2 không; có bấm vào dòng 25 và thấy không có lệnh log không | Có mở CP3 "đã xác nhận" không hay nộp luôn; có thấy Hoàn tác nộp không |
| **Do not explain** | Nút "Hỏi AI chỗ này", ý nghĩa tick | Badge độ tin cậy, nút Báo sai, "Tự soát thủ công" | Vì sao bị chặn, mục "AI đã xác nhận", nút tắt tự rà |

---

## Chặng 5 — Kịch bản thử nghiệm

### Relevant Context Question (≤ 2 phút)

> "Lần gần nhất bạn nộp một bài lab đã chạy test có điểm, ngay trước khi bấm nộp bạn đã làm gì với bài?"

*(Câu này neo vào lần gần nhất, không hỏi có/không. Tester đều là người ngày 17 đã kể bối cảnh — nếu họ nói lần gần nhất không có gì phải kiểm, ghi lại; vẫn cho thử để tìm chỗ gãy tương tác, nhưng không dùng để khẳng định giá trị.)*

### Outcome Task (đọc nguyên văn, giống nhau cho cả 3 option)

> "Bạn vừa làm xong bài lab Guardrail, test đạt 30/30, còn khoảng 4 tiếng trước hạn. Với từng phương án, bạn hãy dùng nó để **tự chắc rằng mình hiểu cả 3 checkpoint của bài**, rồi quyết định **nộp hay hoãn nộp**. Khi xong một phương án, bạn tự chuyển sang phương án tiếp theo."

### Thứ tự luân phiên (tránh hiệu ứng thứ tự)

| Phiên | Facilitator | Tester | Thứ tự | Link |
| --- | --- | --- | --- | --- |
| 1 | Vỹ | P1 | A → B → C | `…/prototype/?order=ABC` |
| 2 | Dũng | P2 | B → C → A | `…/prototype/?order=BCA` |
| 3 | Linh | P3 | C → A → B | `…/prototype/?order=CAB` |

### 7 hành vi quan sát

First Action · Hesitation (>3 giây) · Evidence Read / Ignored · Misunderstanding · Help Needed (đếm số lần) · Correction / Recovery · Selected Option & Trade-off. Ghi trực tiếp vào phiếu `prototype-feedback-MãHọcViên.md`.

Gợi ý: mở thêm một tab `?f=1&order=…` trên máy của facilitator để xem nhật ký thao tác (thời điểm bấm từng nút) — **chỉ dùng để đối chiếu, vẫn phải tự quan sát**.

### Câu hỏi so sánh (phút 14–18)

1. "Đặt mình vào tình huống nộp bài thật, bạn sẽ dùng phương án A, B hay C? Vì sao?"
2. "Ở phương án đó, khâu nào bạn muốn tự làm, khâu nào sẵn lòng để AI làm?"
3. "Điểm nào ở phương án đó vẫn làm bạn lấn cấn?"

### Cấm

"Bạn có thích không?" · giải thích nút/biểu tượng · cầm chuột hộ · lấp khoảng im lặng · đổi task giữa các option. Khi bị hỏi "cái này làm gì?" → "Theo bạn nó nên làm gì?"
