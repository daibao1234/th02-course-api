# TH02 – Ứng dụng danh sách khóa học REST API

## 1. Giới thiệu

**Course API – Ứng dụng danh sách khóa học** là ứng dụng được xây dựng bằng React Native và Expo, sử dụng REST API để lấy dữ liệu và hiển thị danh sách khóa học. Ứng dụng hỗ trợ tìm kiếm, tải lại dữ liệu và xử lý các trạng thái tải dữ liệu, kết nối thành công hoặc thất bại.

## 2. Chức năng

-  Kết nối và lấy dữ liệu từ REST API.
-  Hiển thị danh sách khóa học.
-  Hiển thị trạng thái đang tải dữ liệu.
-  Thông báo khi kết nối API thành công.
-  Xử lý lỗi khi không thể tải dữ liệu.
-  Tìm kiếm khóa học theo tên và danh mục.
-  Tải lại danh sách khóa học.
-  Thông báo khi không tìm thấy kết quả.
-  Giao diện tự điều chỉnh theo kích thước màn hình.

## 3. Công nghệ sử dụng

- **React Native:** Xây dựng giao diện ứng dụng.
- **Expo:** Môi trường phát triển và chạy ứng dụng.
- **JavaScript:** Ngôn ngữ lập trình.
- **REST API:** Lấy dữ liệu từ máy chủ.
- **Fetch API:** Gửi yêu cầu HTTP và nhận dữ liệu.
- **JSONPlaceholder:** API mẫu được sử dụng trong bài thực hành.

**Địa chỉ API:**

[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)

**Các thành phần và kỹ thuật chính:**

- `useState`: Quản lý trạng thái ứng dụng.
- `useEffect`: Tự động gọi API khi ứng dụng khởi chạy.
- `useCallback`: Quản lý hàm tải dữ liệu.
- `FlatList`: Hiển thị danh sách khóa học.
- `TextInput`: Nhập từ khóa tìm kiếm.
- `ActivityIndicator`: Hiển thị trạng thái đang tải.
- `fetch()`, `async/await`, `try/catch/finally`: Xử lý yêu cầu API và lỗi kết nối.

**Lưu ý về dữ liệu:** JSONPlaceholder cung cấp dữ liệu bài viết mẫu. Ứng dụng sử dụng phản hồi API để kiểm tra kết nối và ánh xạ các bản ghi sang danh sách khóa học mẫu bằng tiếng Việt để hiển thị trên giao diện.

## 4. Giao diện và hình ảnh minh chứng

### 4.1. Giao diện danh sách khóa học

![Giao diện danh sách khóa học](images/01-danh-sach-khoa-hoc.png)

### 4.2. Trạng thái kết nối API thành công

![Trạng thái kết nối API thành công](images/02-api-thanh-cong.png)

### 4.3. Chức năng tìm kiếm khóa học

![Chức năng tìm kiếm khóa học](images/03-tim-kiem.png)

### 4.4. Trường hợp không tìm thấy kết quả

![Trường hợp không tìm thấy kết quả](images/04-khong-co-ket-qua.png)

### 4.5. Trạng thái lỗi kết nối API

![Trạng thái lỗi kết nối API](images/05-loi-ket-noi.png)

## 5. Cài đặt và chạy chương trình

### Bước 1: Cài đặt thư viện

Mở Terminal tại thư mục dự án và chạy:

```bash
npm install
```

### Bước 2: Khởi chạy ứng dụng

```bash
npx expo start
```

### Bước 3: Mở ứng dụng

- Quét mã QR bằng Expo Go trên điện thoại.
- Hoặc nhấn phím `w` trong Terminal để chạy phiên bản Web nếu môi trường hỗ trợ.

## 6. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả |
| --- | --- | --- |
| 1 | Mở ứng dụng và tải dữ liệu từ API | đã kiểm chứng |
| 2 | Hiển thị danh sách khóa học | đã kiểm chứng |
| 3 | Tìm kiếm khóa học theo tên | đã kiểm chứng |
| 4 | Tìm kiếm từ khóa không tồn tại | đã kiểm chứng |
| 5 | Nhấn nút Tải lại | PASS / đã kiểm chứng |
| 6 | Kiểm tra khi mất kết nối Internet | đã kiểm chứng |
| 7 | Kết nối lại và tải dữ liệu | đã kiểm chứng |


## 7. Ghi chú quá trình thực hành với PLAI

Trong quá trình thực hiện bài TH02, đã sử dụng PLAI để tìm hiểu cách gọi REST API bằng `fetch()`, xử lý dữ liệu bất đồng bộ và quản lý các trạng thái `loading`, `error`.

Sau khi nhận được gợi ý, tiến hành điều chỉnh mã nguồn, chạy thử ứng dụng và kiểm tra các chức năng tải dữ liệu, tìm kiếm và xử lý lỗi kết nối.

## 8. Cấu trúc dự án

```text
th02-course-api/
├── App.js
├── app.json
├── index.js
├── package.json
├── README.md
└── images/
    ├── 01-danh-sach-khoa-hoc.png
    ├── 02-api-thanh-cong.png
    ├── 03-tim-kiem.png
    ├── 04-khong-co-ket-qua.png
    └── 05-loi-ket-noi.png
```

## 9. Link Expo:
- link : https://snack.expo.dev/@dai2121/th02-course-api

## 10. Kết luận

Ứng dụng hoàn thành các chức năng chính của bài thực hành TH02, bao gồm kết nối REST API, hiển thị danh sách, tìm kiếm, tải lại dữ liệu và xử lý trạng thái tải hoặc lỗi kết nối. Qua bài thực hành, củng cố kiến thức về React Native, JavaScript bất đồng bộ và cách làm việc với REST API.
