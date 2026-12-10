# Bé ôn tập – Hướng dẫn sử dụng

App ôn tập cho học sinh. Phụ huynh cài một lần trên điện thoại. Mỗi khi có đề cương hay chủ đề mới, bạn chỉ cần tải file đề lên GitHub, app trên mọi máy tự hiện bài mới, không phải cài lại.

## Các file trong thư mục

| File | Dùng để làm gì | Có hay sửa không |
|---|---|---|
| `index.html` | Toàn bộ app (giao diện, trò chơi, giọng đọc) | Không |
| `sw.js` | Cho app chạy được khi mất mạng | Không |
| `manifest.webmanifest` | Tên, biểu tượng để cài lên điện thoại | Không |
| `icons/` | Biểu tượng app | Không |
| `lessons/index.json` | **Danh sách bài** hiện trong app | Có, mỗi khi thêm bài |
| `lessons/tieng-anh-1-hk1.json` | Đề cương cuối kì I – Tiếng Anh 1 | Khi cần sửa đề |
| `lessons/the-duc-lop-1.json` | Bài thể dục tập theo video | Khi đổi video |
| `lessons/_mau-de.json` | File mẫu để sao chép khi soạn đề mới | Không hiện trong app |
| `HUONG-DAN.md` | Hướng dẫn này | — |

---

## Phần 1. Đưa app lên mạng bằng GitHub Pages (làm một lần)

1. Vào https://github.com và bấm **Sign up** để tạo tài khoản miễn phí. Tên tài khoản sẽ nằm trong link app, ví dụ `cogiaolan`.
2. Bấm dấu **+** ở góc trên bên phải, chọn **New repository**.
   - **Repository name:** `be-on-tap`
   - Chọn **Public**
   - Bấm **Create repository**
3. Trên trang repository vừa tạo, bấm **uploading an existing file**.
4. Kéo **toàn bộ nội dung bên trong** thư mục `be-on-tap` vào trang: `index.html`, `sw.js`, `manifest.webmanifest`, `HUONG-DAN.md`, cùng hai thư mục `icons` và `lessons`. Kéo cả thư mục được, GitHub giữ nguyên thư mục con. Đừng kéo thư mục `be-on-tap` ở ngoài cùng.
5. Bấm **Commit changes**.
6. Vào **Settings**, chọn **Pages** ở cột trái.
   - **Source:** chọn *Deploy from a branch*
   - **Branch:** chọn `main` và `/ (root)`, rồi bấm **Save**
7. Đợi 1–2 phút rồi tải lại trang Pages. Link app sẽ hiện ở đầu trang, dạng:
   `https://<tên-tài-khoản>.github.io/be-on-tap/`

Gửi link này cho phụ huynh qua Zalo. Bạn có thể tạo mã QR từ link để dán lên phiếu bài tập.

> Lưu ý: repository để Public thì ai có link cũng xem được nội dung đề. Với đề cương ôn tập thì không sao. Đừng đưa thông tin cá nhân của học sinh vào file đề.

---

## Phần 2. Cài app trên điện thoại Android

1. Mở link app bằng **Chrome**. Nếu bấm link trong Zalo, chọn **Mở bằng trình duyệt**.
2. Bấm nút xanh **"Cài app vào điện thoại"** trên màn hình chính của app. Nếu không thấy nút này, bấm menu **⋮** của Chrome, chọn **Cài đặt ứng dụng** (hoặc **Thêm vào màn hình chính**).
3. Biểu tượng **Bé ôn tập** sẽ hiện trong danh sách ứng dụng. Từ đó mở lên toàn màn hình như app thường.

**iPhone/iPad:** mở link bằng **Safari**, bấm nút **Chia sẻ**, chọn **Thêm vào MH chính**.

**Giọng đọc tiếng Anh:** app dùng giọng đọc có sẵn trên điện thoại. Nếu máy chưa có giọng tiếng Anh, app sẽ hiện khung vàng hướng dẫn cài. Ở mục **Cài đặt** cuối màn hình chính có thể chọn giọng **Anh – Mỹ** hoặc **Anh – Anh** và bấm **Nghe thử**.

**Khi mất mạng:** các bài đã mở ít nhất một lần vẫn học được. Bài mới chỉ hiện khi có mạng.

---

## Phần 3. Thêm một đề cương hoặc chủ đề mới (mỗi lần có bài mới)

### Bước 1. Soạn file đề
- Cách dễ nhất: gửi file đề cương (.docx) cho Claude và nhờ "chuyển thành file đề cho app Bé ôn tập".
- Hoặc tự soạn: sao chép `lessons/_mau-de.json`, đổi tên (chỉ dùng chữ thường không dấu và dấu gạch ngang, ví dụ `tieng-anh-1-hk2.json`), rồi sửa nội dung theo **Phần 4**.

### Bước 2. Tải file đề lên
1. Trên GitHub, mở repository `be-on-tap`, vào thư mục `lessons`.
2. Bấm **Add file**, chọn **Upload files**, kéo file đề vào, bấm **Commit changes**.

### Bước 3. Thêm bài vào danh sách
1. Trong thư mục `lessons`, bấm vào `index.json`, rồi bấm biểu tượng **cây bút** (Edit).
2. Thêm một mục mới vào danh sách. Nhớ dấu **phẩy** giữa hai mục:

```json
{
  "lessons": [
    {
      "id": "tieng-anh-1-hk1",
      "file": "tieng-anh-1-hk1.json",
      "title": "Tiếng Anh 1 – Ôn thi cuối kì I",
      "sub": "Global Success · Unit 1–8",
      "icon": "🎒",
      "color": "#2f7cf6",
      "date": "2026-12-10"
    },
    {
      "id": "tieng-anh-1-hk2",
      "file": "tieng-anh-1-hk2.json",
      "title": "Tiếng Anh 1 – Ôn thi cuối kì II",
      "sub": "Global Success · Unit 9–16",
      "icon": "🌈",
      "color": "#22b35e",
      "date": "2027-04-20"
    }
  ]
}
```

3. Bấm **Commit changes**. Khoảng 1–2 phút sau, mở app (khi có mạng) sẽ thấy bài mới kèm nhãn đỏ **"Mới"**.

| Mục | Ý nghĩa |
|---|---|
| `id` | Mã riêng của bài, không trùng bài khác. **Đừng đổi sau khi đã gửi cho học sinh**, vì sao của bé gắn với mã này. |
| `file` | Tên file đề trong thư mục `lessons` |
| `title`, `sub` | Tên bài và dòng mô tả nhỏ |
| `icon` | Một emoji làm biểu tượng bài |
| `color` | Màu ô biểu tượng, dạng mã `#rrggbb` |
| `hidden` | Ghi `"hidden": true` để tạm ẩn bài mà không cần xóa |

---

## Phần 4. Cấu trúc một file đề

Một file đề có hai phần: **units** (học từ vựng, mỗi unit là một trạm trên bản đồ) và **exercises** (bài luyện tập). Có thể chỉ có một trong hai phần.

```json
{
  "id": "tieng-anh-1-hk2",
  "title": "Tiếng Anh 1 – Ôn thi cuối kì II",
  "sub": "Global Success · Unit 9–16",
  "voice": "en-US",
  "pics": { "zebra": "🦓", "school": "hinh/truong.png" },
  "units": [ ... ],
  "exercises": [ ... ]
}
```

- `voice`: giọng đọc mặc định, `en-US` (Mỹ) hoặc `en-GB` (Anh).
- `pics` (không bắt buộc): tranh cho từ. App đã có sẵn tranh cho khoảng 150 từ thông dụng (con vật, đồ ăn, màu sắc, đồ dùng học tập, gia đình, bộ phận cơ thể, số đếm…). Chỉ cần thêm `pics` cho từ chưa có tranh: ghi một emoji, hoặc tên file ảnh đã tải lên thư mục `lessons` (ví dụ `hinh/truong.png`). Từ không có tranh sẽ hiện chữ trong khung màu.

### Một unit

```json
{
  "letter": "Bb",
  "title": "In the school playground",
  "vn": "Ở sân trường",
  "words": [["ball", "quả bóng"], ["bike", "xe đạp"]],
  "pattern": "Hi, I'm ... .",
  "patternVn": "Xin chào, mình là...",
  "examples": ["Hi, I'm Bill."]
}
```

- `letter`: chữ hiện trên trạm (tối đa 2–3 kí tự).
- `name` (không bắt buộc): tên trạm, mặc định "Unit 1", "Unit 2"…
- App tự tạo trò "nghe và chọn tranh" từ `words` và trò xếp câu từ câu cuối trong `examples`.

### Một bài luyện tập

```json
{
  "title": "Nhìn tranh, chọn câu đúng",
  "en": "Look and tick",
  "shuffle": false,
  "questions": [ ... ]
}
```

`shuffle: true` thì trộn thứ tự câu mỗi lần làm.

### Các dạng câu hỏi

`answer` đếm từ **0**: đáp án thứ nhất là `0`, thứ hai là `1`…

| Dạng | Viết thế nào |
|---|---|
| Nhìn tranh, chọn câu hoặc từ | `{"type":"choose","ask":"Đây là gì?","pic":"dog","options":["cat","dog"],"answer":1}` |
| Điền từ vào chỗ trống | `{"type":"choose","gap":"I ___ milk.","options":["like","touch"],"answer":0}` |
| Chọn A hoặc B | thêm `"letters": true` vào dạng điền từ ở trên |
| Đọc câu, chọn tranh | `{"type":"choose","sentence":"I have a bag.","show":"pic","options":["bag","ruler"],"answer":0}` |
| Tìm từ khác loại (tranh + chữ) | `{"type":"choose","show":"both","options":["cat","dog","duck","book"],"answer":3,"why":"book là đồ vật."}` |
| Nghe và chọn tranh | `{"type":"listen","word":"bell"}`, đặt thêm `"pool":["bell","pen",...]` ở bài tập để app lấy 3 tranh nhiễu |
| Điền chữ cái còn thiếu | `{"type":"letter","word":"fish","missing":1}` (`missing` là vị trí chữ bị ẩn, đếm từ 0) |
| Sắp xếp thành câu | `{"type":"order","answer":"I like chips."}` (app tự xáo trộn các từ) |

Thêm được vào mọi câu:
- `"why"`: lời giải thích hiện khi bé làm sai.
- `"ask"`: dòng hướng dẫn tiếng Việt ở trên câu hỏi.
- `"pic"`: tranh to ở trên câu hỏi.
- `"say"`: câu hoặc từ app tự đọc khi mở câu hỏi.

### Bài xem video và tập theo

Thêm phần `videos` vào file đề (có thể là file chỉ có video, như `the-duc-lop-1.json`). App sẽ có thêm mục **"Xem và tập"**:

```json
"videos": [
  {
    "title": "Bài thể dục 7 động tác",
    "sub": "Xem cả bài và tập theo",
    "icon": "🤸",
    "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX",
    "link": "https://www.youtube.com/watch?v=XXXXXXXXXXX",
    "ratio": "16:9",
    "tips": ["Đứng thẳng, cách bạn một sải tay.", "Thở đều."]
  }
]
```

- `url` nhận được: link **YouTube** (kể cả Shorts), link **Facebook**, link **Google Drive** (file chia sẻ "Bất kỳ ai có đường liên kết"), hoặc tên file `.mp4` đã tải vào thư mục `lessons` (mỗi file dưới 25 MB).
- `ratio`: `"16:9"` cho video ngang, `"9:16"` cho video dọc (Reels, Shorts).
- `link`: hiện dòng "Mở video ở trang gốc" để dùng khi video không phát được trong app.
- Bé bấm **"Con đã tập xong"** để nhận 3 sao.
- Muốn tách thành từng động tác: thêm một mục cho mỗi động tác, mỗi mục một video riêng. Với YouTube có thể dùng một video và thêm `?t=` hoặc `&t=` vào link để bắt đầu ở giây cụ thể.

**Video Facebook** chỉ phát được nếu bài đăng để **Công khai** và chủ video cho phép nhúng. Một số mạng trường học hoặc công ty chặn Facebook nên video sẽ không hiện. Vì vậy **YouTube (chế độ Không công khai)** là lựa chọn chắc chắn nhất. Chỉ dùng video bạn tự quay, tự làm, hoặc được chủ video cho phép.

### Kiểm tra file trước khi tải lên
File đề phải đúng định dạng JSON. Chỉ thiếu một dấu phẩy hay ngoặc là app báo "Chưa mở được bài này". Cách kiểm tra: dán toàn bộ nội dung file vào https://jsonlint.com rồi bấm **Validate JSON**.

---

## Phần 5. Làm file cài đặt APK (không bắt buộc)

Dùng khi muốn có file `.apk` để gửi phụ huynh cài như app thường. File APK vẫn tải bài từ GitHub, nên bài mới vẫn tự cập nhật.

1. Vào https://www.pwabuilder.com, dán link app (`https://<tên-tài-khoản>.github.io/be-on-tap/`) rồi bấm **Start**.
2. Bấm **Package for stores**, chọn **Android**, rồi **Generate Package**. Giữ các tùy chọn mặc định.
3. Tải file `.zip` về và giải nén.
   - File `.apk` dùng để gửi cài trực tiếp. Phụ huynh cần cho phép "cài ứng dụng không rõ nguồn gốc".
   - File `.aab` dùng nếu muốn đưa lên Google Play (cần tài khoản nhà phát triển, phí 25 USD một lần).
   - **Cất kĩ file `signing.keystore` và file ghi mật khẩu** trong gói. Muốn làm bản APK mới thay cho bản cũ thì phải dùng lại đúng khoá này.
4. Để APK mở toàn màn hình, không hiện thanh địa chỉ: trong gói có file `assetlinks.json`. Tạo thư mục `.well-known` trong repository rồi tải file đó vào. Lưu ý: file này chỉ có tác dụng ở địa chỉ gốc `https://<tên-tài-khoản>.github.io/`. Nếu không làm bước này, app vẫn chạy bình thường, chỉ có thêm một thanh nhỏ ở trên.

Phần lớn trường hợp, cài theo **Phần 2** (Chrome, "Cài đặt ứng dụng") là đủ, không cần làm APK.

---

## Câu hỏi thường gặp

**Thêm bài rồi mà máy học sinh chưa thấy?** Đợi 1–2 phút sau khi Commit, rồi đóng hẳn app và mở lại khi có mạng.

**Sửa đề thì sao của bé có mất không?** Không, nếu giữ nguyên `id` của bài. Nếu thêm hay bớt bài tập ở giữa danh sách, sao cũ có thể hiện sang bài bên cạnh. Vì vậy nên thêm bài tập mới vào **cuối** danh sách.

**Sao lưu ở đâu?** Trên chính điện thoại của bé. Xóa app hoặc xóa dữ liệu trình duyệt thì mất sao, bài học vẫn còn.
