# Prototype Feedback Note — Nguyễn Thị Khánh Linh · 2A202603845

**Họ tên người phỏng vấn (theo phân công):** Nguyễn Thị Khánh Linh · **Tester:** P3 (người đã phỏng vấn ở ngày 17) · **Ngày / giờ phiên**: 11h · **Thứ tự:** C → A → B · **Thiết bị:** Laptop (Chrome).


**Relevant Context Question** — "Lần gần nhất bạn nộp một bài lab đã chạy test có điểm, ngay trước khi bấm nộp bạn đã làm gì với bài?"
- Câu trả lời: "Lần đó mình làm bài bằng AI cũng khá nhiều. Chạy test có điểm rồi nhưng trước khi nộp mình vẫn nhờ nó chỉ lại từng checkpoint nằm ở đâu. Mình đang tranh thủ kiểm trước khi làm việc khác nên thường xem chỗ nó báo còn thiếu trước, chứ không đọc lại từ đầu hết file. Nhưng nếu chỉ nói là đã đủ rồi thì mình vẫn chưa biết mình hiểu bài tới đâu."
- Căn cứ có sẵn: README/design sheet ghi nhận P3 ngày 17 từng kể test đạt nhưng chưa làm chủ bài, việc kiểm mất khoảng 25 phút.

## Ghi chép hành vi (Fact-First — diễn biến giả lập)

| Tiêu điểm | Option A | Option B | Option C |
| --- | --- | --- | --- |
| **First Action** — bấm / nhìn vào đâu đầu tiên | Sau khi kết thúc C, chuyển sang tab `A · Tự soát`. Đọc yêu cầu tự giải thích ở CP1, bấm `Hỏi AI chỗ này` trước để xem mức chi tiết cần viết, rồi mới gõ lại bằng cách hiểu của mình. | Chuyển sang tab `B · Cùng AI rà`, bấm `Phân tích bài`. Đọc giải thích CP1, nhìn phần `Tự kiểm`, rồi mở `Xem trong code và log` để xem câu trả lời có khớp code không. | Bắt đầu ở tab `C · AI tự rà`, nhìn điểm 30/30 rồi bấm `Nộp bài`. Khi AI rà xong, đọc thẻ CP2 bị gắn cờ và dòng nói về số điện thoại dạng `+84` trước; chưa mở CP1/CP3. |
| **Hesitation / Misunderstanding** — chỗ dừng > 3 giây, hiểu sai | Dừng hơn 3 giây ở CP2 vì đã đọc cảnh báo `+84` từ C nhưng chưa tự diễn đạt được ảnh hưởng của regex. Gõ một đoạn rồi xoá bớt, nói: *"Mình biết chỗ này chưa chắc, nhưng tự viết lại thì phải nghĩ thêm."* Phân vân có tick `Mình đã hiểu checkpoint này` khi còn muốn kiểm trường hợp biên không. | Dừng ở CP3 vì AI vẫn gắn độ tin cậy Cao cho nhận định đã thấy sai ở A. Đọc lại cả câu giải thích thay vì đánh dấu Đúng ngay. Ở CP2, phân biệt câu AI giải thích cơ chế hiện có với việc cơ chế đó đã xử lý đủ mọi kiểu số điện thoại hay chưa. | Dừng hơn 3 giây ở dòng `AI đã tự xác nhận 2 checkpoint (CP1, CP3)`, hỏi có cần mở phần này không. Sau khi người điều phối hỏi lại, tiếp tục đọc CP2 rồi hoãn; không mở phần thu gọn. Trong lượt C này, người dùng tập trung vào phần AI đánh dấu cần xem. |
| **Evidence Checking** — có bấm "Xem trong code và log" / "Dòng …" không? Có thấy CP3 trích sai dòng 25 không? | Mở bằng chứng CP2, nhìn regex ở dòng 14 và phần xử lý liên quan ở dòng 18–19. Sang CP3, bấm `Dòng 25`, thấy chỉ có câu `return` từ chối, rồi tự cuộn lên tìm `log.warning` ở dòng 10 trong `check_input()`; đối chiếu lời gọi ở dòng 24. **Đây là lần đầu phát hiện CP3 trích sai trong tình huống giả lập.** | Mở bằng chứng ở CP1/CP2, tới CP3 bấm lại `Dòng 25` để xác nhận lỗi đã thấy. Không dùng lần kiểm lại này để nói B giúp phát hiện lỗi độc lập, vì người dùng đã biết sai ở đâu từ A. | Bấm `Xem trong code và log` ở CP2 để xem trường hợp số điện thoại chưa được che. **Không mở** mục `AI đã tự xác nhận`, không xem nhận định CP3 và chưa phát hiện lỗi trích dòng 25. Hoãn do CP2, không phải do đã rà đủ 3 checkpoint. |
| **Control & Recovery** — dùng nút nào (Sửa / Báo sai / Hoàn tác / Dừng / Hoãn / Hoàn tác nộp) | Dùng `Hỏi AI chỗ này`, `Ẩn câu trả lời của AI` rồi tự viết giải thích CP1. Ở CP2 giữ trạng thái chưa tick hiểu; sau khi đối chiếu CP3 thì chọn `Hoãn nộp để xem lại`. Không dùng `Bắt đầu lại` hoặc thử nộp rồi hoàn tác. | Bấm `Đúng` ở CP1; dùng `Sửa giải thích` và `Lưu` ở CP2 để ghi rõ giới hạn với số `+84`; bấm `Báo sai` ở CP3. Chọn hoãn. Không thử `Hoàn tác`, nên tình huống này không cung cấp thêm quan sát về lỗi mất đoạn sửa. | Chọn `Hoãn nộp để xem lại (AI đề xuất)`. Không bấm `Vẫn nộp`, `Bỏ qua cảnh báo`, `Báo AI sai` hoặc tắt tự rà. Việc không dùng các nút đó chưa đủ để nói người dùng không cần chúng. |
| **Help Needed** — số lần hỏi facilitator, lời thoại minh hoạ | **1 lần:** *"Nếu mình hiểu cách nó chạy nhưng chưa chắc nó che hết số điện thoại thì có tick đã hiểu không?"* Người điều phối hỏi lại người dùng đang hiểu ô tick theo nghĩa nào, không hướng dẫn lựa chọn. | **0 lần.** Tự thao tác sửa và báo sai; người điều phối không giới thiệu thêm chức năng. | **1 lần:** *"Hai checkpoint AI tự xác nhận này là mình khỏi cần kiểm nữa hả?"* Người điều phối đáp: *"Theo bạn nó nên làm gì?"* Không chỉ cách mở mục thu gọn hoặc tiết lộ lỗi CP3. |
| **Nộp hay hoãn** | **Hoãn nộp để xem lại** — *"Qua đây mới thấy dòng 25 không phải chỗ ghi log. Còn thời gian thì mình muốn kiểm cho rõ chứ không chỉ tick cho xong."* | **Hoãn nộp để xem lại** — đã báo sai CP3 và muốn xem thêm trường hợp `+84` ở CP2 trước khi nộp. | **Hoãn theo AI đề xuất** — *"Nó đang chỉ ra chỗ số điện thoại chưa chắc thì mình để lại xem sau, giờ chưa cần nộp liền."* Quyết định ở lượt đầu dựa vào CP2; lúc này chưa biết lỗi CP3. |

| | |
| --- | --- |
| **Selected Option** | **Option B ** |
| **Trade-offs** — sẵn sàng hy sinh gì để chọn option này| *"Mình chọn B để rà bài thật. C nhanh, chỉ ra ngay chỗ cần xem nên lúc đầu thấy tiện, nhưng qua A mới biết còn câu AI tự xác nhận mà trỏ sai dòng. A thì mình phải viết lại nhiều, có lúc hiểu ý nhưng diễn đạt cũng mất công. B có sẵn phần giải thích để mình kiểm và sửa, tốn thêm thời gian đọc nhưng mình biết mình đang đồng ý với cái gì."* |
| **Khâu muốn tự làm / sẵn lòng giao AI** | **Giao AI:** gom checkpoint, tóm tắt cơ chế, chỉ dòng code/log liên quan, nêu trường hợp chưa có đủ bằng chứng như số `+84`, đặt câu `Tự kiểm`.<br>**Tự làm:** mở các dòng được dẫn để kiểm, tự trả lời câu hỏi, chỉnh lại giải thích chưa đúng, quyết định phần nào cần xem thêm và có nộp không. Không giao AI kết luận rằng bản thân đã hiểu bài. |
| **Điểm còn lấn cấn** | **1.** Ở C, cách chia thành phần cần xem và phần đã tự xác nhận khiến lượt đầu chỉ tập trung vào CP2; không biết CP3 còn có thể sai.<br>**2.** Ở A, tự viết giúp nhận ra mình chưa diễn đạt được nhưng dễ biến việc rà thành chép lại câu AI; ô tick chưa phân biệt hiểu cơ chế với tin rằng code đã xử lý đủ mọi trường hợp.<br>**3.** Ở B, `Báo sai` đánh dấu được CP3 nhưng không có ô ghi cụ thể sai ở đâu; muốn có chỗ lưu ngắn gọn lý do để lần sau quay lại còn nhớ. |
| **Counter-evidence** — điều đi ngược kỳ vọng của nhóm | Trong mẫu này, người có nhu cầu tự kiểm bài vẫn **bỏ qua CP3 ở C** vì chú ý phần bị cảnh báo trước. Hoãn nộp không có nghĩa đã phát hiện mọi vấn đề. Mặt khác, việc tìm được lỗi ở A không khiến người dùng chọn A: người dùng vẫn chọn B để giảm công tự soạn giải thích. Không thể từ đó kết luận kiểm càng nhiều thì càng thích mức AI tự làm thấp. |

## 4 tầng tư duy — phân tích tình huống giả lập

1. **OBSERVED:**
   - Theo thứ tự `C → A → B`, ở C người dùng đọc cảnh báo CP2, mở bằng chứng CP2 rồi chọn hoãn; không mở `AI đã tự xác nhận 2 checkpoint (CP1, CP3)`.
   - Tới A mới bấm `Dòng 25`, đối chiếu với dòng 10 và phát hiện nhận định CP3 trích sai. Có tự viết lại giải thích nhưng dừng ở CP2 khi phải phân biệt hiểu cơ chế với xử lý đủ trường hợp biên.
   - Ở B, đánh dấu Đúng CP1, sửa giải thích CP2, báo sai CP3; kiểm lại lỗi đã biết từ A. Không thử hoàn tác hoặc chuyển sang tự soát thủ công.
   - Chọn **B** trong phần so sánh; hoãn ở cả ba option, nhưng lý do ở C chỉ liên quan CP2, còn sau A/B đã biết thêm vấn đề CP3.
   - Có hai câu hỏi trợ giúp trong kịch bản: một ở C về mục AI tự xác nhận, một ở A về ý nghĩa ô tick. Không có số đo thời gian hoặc dữ liệu phiên thật.
2. **INTERPRETED — giả thuyết để kiểm trong phiên thật:**
   - Với người muốn tranh thủ rà có trọng tâm, C có thể thu hút sự chú ý vào đúng phần bị gắn cờ nhưng đồng thời khiến phần được AI tự xác nhận ít được kiểm hơn. Cần quan sát thực tế để biết đây có đúng với P3 không.
   - B có thể hợp với nhu cầu giảm công diễn đạt mà vẫn giữ quyền duyệt từng nhận định. Lựa chọn B trong mẫu đến từ sự cân bằng công sức và khả năng tự kiểm, không phải chỉ vì có nhiều thông tin hơn.
   - Việc đổi đánh giá về C sau A có thể do người dùng đã thấy lỗi fixture và hiểu thêm cấu trúc bài. Chưa tách được tác động của giao diện khỏi việc học qua các lượt thử.
3. **DECIDED — đúng một đề xuất từ tình huống minh hoạ, chưa phải quyết định nhóm:**
   - **Cho C hiển thị sẵn bản tóm tắt CP1/CP3 và liên kết bằng chứng**, thay vì mặc định thu gọn toàn bộ checkpoint AI tự xác nhận. Giữ cơ chế tự rà và quyền nộp/hoãn ở người dùng. Vòng sau quan sát có mở code/log và phát hiện CP3 không, đồng thời đo thời gian để xem còn giữ được lợi thế nhanh của C không. Những lấn cấn khác được ghi lại, chưa gộp thành các Next Change bổ sung.
4. **STILL UNPROVEN:**
   - Trong kịch bản `C → A → B`, lỗi được phát hiện lần đầu ở A; việc kiểm lại ở B chịu ảnh hưởng thứ tự, không chứng minh B giúp tìm lỗi tốt hơn A/C.
   - Chưa biết khi sát hạn thật, người dùng sẽ giữ việc kiểm bằng chứng hay ưu tiên tốc độ; nhiệm vụ hiện vẫn còn khoảng 4 tiếng trước hạn.
   - Chưa biết hiển thị sẵn tóm tắt CP đã xác nhận có giúp kiểm tốt hơn hoặc làm giao diện rối và chậm hơn. Chưa chứng minh mức hiểu bài, giảm 25 phút tự kiểm hoặc cải thiện điểm số.
