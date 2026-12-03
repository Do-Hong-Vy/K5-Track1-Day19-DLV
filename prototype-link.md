# Prototype link — A/B/C

Một trang HTML duy nhất ([prototype/index.html](prototype/index.html)) chứa cả 3 option: cùng màn hình bối cảnh, cùng code/log mẫu, cùng nhận định AI dựng sẵn; chỉ bước tương tác trước khi nộp là khác nhau. Không dùng API thật, không đăng nhập.

**Link công khai (GitHub Pages):** https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/

> ☐ Bật GitHub Pages: repo → Settings → Pages → Source: *Deploy from a branch*, Branch: `main` / `(root)`. Sau đó mở link bằng tab ẩn danh để chắc chắn ai cũng xem được.

## Link cho từng phiên thử (thứ tự luân phiên)

| Phiên | Facilitator → Tester | Link cho tester | Link cho facilitator (có ghi chú + nhật ký thao tác) |
| --- | --- | --- | --- |
| 1 | Vỹ → P1 | [?order=ABC](https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/?order=ABC) | [?order=ABC&f=1](https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/?order=ABC&f=1) |
| 2 | Dũng → P2 | [?order=BCA](https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/?order=BCA) | [?order=BCA&f=1](https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/?order=BCA&f=1) |
| 3 | Linh → P3 | [?order=CAB](https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/?order=CAB) | [?order=CAB&f=1](https://do-hong-vy.github.io/K5-Track1-Day19-DLV/prototype/?order=CAB&f=1) |

Mở trực tiếp không cần mạng: nhấp đúp `prototype/index.html`, thêm `?order=…` vào thanh địa chỉ nếu cần.

> ⚠ Nếu chỉ dùng **một máy** cho cả tester và facilitator, mở link tester (không có `&f=1`) — bảng ghi chú sẽ lộ cho tester nếu bật `f=1`. Nhật ký thao tác chỉ để đối chiếu, không thay cho quan sát trực tiếp.

## Mỗi option có gì

| | Màn 1 — Bối cảnh chung | Màn 2 — Tương tác then chốt | Màn 3 — Kết quả & quyết định |
| --- | --- | --- | --- |
| **A** | Đề 3 checkpoint + code + log, 30/30 | Tự viết giải thích từng CP; bấm "Hỏi AI chỗ này" để AI chỉ ra dòng code/log | Bảng trạng thái từng CP · Hoàn tác nộp / Quay lại · Sang option tiếp |
| **B** | (giống A) | Bấm "Phân tích bài" (có nút Dừng) → thẻ từng CP: giải thích, bằng chứng, độ tin cậy, câu tự kiểm, Đúng / Báo sai / Sửa / Hoàn tác; nút "Tự soát thủ công" | (giống A) |
| **C** | (giống A) | Bấm "Nộp bài" → AI tự rà (có nút Dừng) → chặn ở CP2 (độ tin Trung bình), CP1 + CP3 thu gọn trong "AI đã tự xác nhận"; Hoãn / Vẫn nộp / Bỏ qua cảnh báo / Báo AI sai | (giống A) |

**Lỗi AI cố ý (giống nhau ở cả 3 option):** CP3 — AI nói "ghi log ở dòng 25", nhưng dòng 25 chỉ trả câu từ chối; log thật ở dòng 10. CP2 — AI tự báo độ tin Trung bình vì số dạng +84 không bị che.

**Tab:** mở link là vào thẳng tab đầu (không có màn chào). 3 tab tên theo cơ chế — **A · Tự soát**, **B · Cùng AI rà**, **C · AI tự rà** — và mỗi màn hình có dải "ai làm gì" + thang *Mức AI tự làm* (Thấp / Vừa / Cao). Các tab nằm trên thanh tiêu đề, xếp theo `?order=` (ví dụ `?order=BCA` → tab B, C, A từ trái sang phải). Mỗi tab giữ trạng thái riêng — chuyển tab không mất dữ liệu; tab đã nộp/hoãn có dấu ✓. Tester nên thử lần lượt từ trái sang phải; nút "Sang phương án …" ở màn kết quả cũng dẫn theo đúng thứ tự.

**Reset:** nút "↺ Bắt đầu lại" ở góc trên, luôn hiển thị.

**Tự kiểm luồng:** `node prototype/flow-test.js` → in `FLOW_OK`.
