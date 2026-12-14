# BT06 - OFFLINE NOTE APP

## 1. Thông tin ứng dụng

- **Tên ứng dụng:** OfflineNoteApp
- **Môn học:** React Native
- **Bài thực hành:** Bài 3 - Bt06
- **Nền tảng:** Expo Snack

## 2. Link ứng dụng Expo

- Link Expo Snack: [[Dán link ứng dụng của bạn vào đây]](https://snack.expo.dev/@ntdanh/offlinenoteapp)

## 3. Giới thiệu ứng dụng

OfflineNoteApp là ứng dụng quản lý ghi chú được xây dựng bằng React Native. Ứng dụng cho phép người dùng tạo, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú.

Dữ liệu được lưu trữ bằng AsyncStorage giúp ghi chú không bị mất khi đóng ứng dụng. Ứng dụng còn hỗ trợ sao chép, dán nội dung Clipboard và thao tác vuốt để quản lý ghi chú.

## 4. Các chức năng chính

- Thêm ghi chú mới.
- Chỉnh sửa nội dung ghi chú.
- Xóa ghi chú và xác nhận trước khi xóa.
- Tìm kiếm ghi chú theo tiêu đề và nội dung.
- Phân loại ghi chú: Cá nhân, Học tập, Công việc.
- Tự động lưu nội dung đang soạn khi ứng dụng chuyển xuống Background.
- Khôi phục bản nháp khi mở lại ứng dụng.
- Sao chép nội dung ghi chú vào Clipboard.
- Dán nội dung từ Clipboard.
- Vuốt sang trái để xóa ghi chú.
- Vuốt sang phải để đánh dấu ghi chú quan trọng.
- Lưu dữ liệu để không bị mất khi đóng ứng dụng.

## 5. Các API sử dụng

| API | Chức năng |
|---|---|
| AsyncStorage | Lưu và khôi phục dữ liệu ghi chú |
| AppState | Theo dõi trạng thái ứng dụng |
| Clipboard | Sao chép và dán nội dung |
| Keyboard | Xử lý bàn phím |
| PanResponder | Xử lý thao tác vuốt |
| Alert | Hiển thị hộp thoại xác nhận |

## 6. Cấu trúc thư mục

```text
Bt06/
├── App.js
├── components/
│   ├── NoteCard.js
│   ├── NoteForm.js
│   └── SearchBar.js
└── Readme.md
```

## 7. Các Component

### App.js
- Quản lý danh sách ghi chú.
- Xử lý thêm, sửa, xóa ghi chú.
- Lưu và khôi phục dữ liệu bằng AsyncStorage.
- Theo dõi trạng thái ứng dụng bằng AppState.
- Xử lý Clipboard và tìm kiếm.

### NoteCard.js
- Hiển thị thông tin ghi chú.
- Sao chép, chỉnh sửa và xóa ghi chú.
- Xử lý vuốt trái và vuốt phải.

### NoteForm.js
- Hiển thị biểu mẫu thêm và sửa ghi chú.
- Nhập tiêu đề, nội dung.
- Chọn phân loại ghi chú.
- Dán nội dung từ Clipboard.

### SearchBar.js
- Tìm kiếm ghi chú.
- Lọc ghi chú theo danh mục.

## 8. Hình ảnh kết quả

### 8.1. Giao diện chính
![Giao diện chính]<img width="316" height="476" alt="image" src="https://github.com/user-attachments/assets/7f599ec8-60d6-4a16-b7b1-9987d5e84995" />

### 8.2. Giao diện thêm ghi chú
![Thêm ghi chú]<img width="287" height="483" alt="image" src="https://github.com/user-attachments/assets/dfdedf58-ab23-4759-ae9a-1f380b1874cd" />


### 8.3. Giao diện sửa ghi chú
![Sửa ghi chú]<img width="286" height="485" alt="image" src="https://github.com/user-attachments/assets/1a8b2257-59d0-4879-b37d-c5cdb52ac68c" />


### 8.4. Giao diện tìm kiếm và phân loại
![Tìm kiếm và phân loại]<img width="306" height="331" alt="image" src="https://github.com/user-attachments/assets/f6c4cf69-3999-4ddd-a2a2-d11f8f00ba9f" />


### 8.5. Hộp thoại xác nhận xóa
![Xác nhận xóa]<img width="439" height="165" alt="image" src="https://github.com/user-attachments/assets/cb866b95-1940-48b8-942b-29bc3e5d1ab7" />


### 8.6. Giao diện ghi chú quan trọng
![Ghi chú quan trọng]<img width="383" height="153" alt="image" src="https://github.com/user-attachments/assets/4aef5ae4-fbcf-496d-bf58-c3dc420d1c48" />


### 8.7. Chức năng Clipboard
![Clipboard]<img width="430" height="206" alt="image" src="https://github.com/user-attachments/assets/d4a7e3b0-cf97-4d06-bce1-0b0f7ac9b9da" />



## 9. Kết luận

Qua bài thực hành Bt06, em đã xây dựng được ứng dụng quản lý ghi chú OfflineNoteApp bằng React Native. Ứng dụng sử dụng AsyncStorage để lưu dữ liệu, AppState để theo dõi trạng thái ứng dụng, Clipboard để sao chép và dán nội dung, PanResponder để xử lý thao tác vuốt.

Bài thực hành giúp em hiểu rõ hơn về cách xây dựng ứng dụng React Native và quản lý dữ liệu trên thiết bị.
