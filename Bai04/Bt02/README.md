# BÀI 04 - BT02: NOTEBOOKAPP

## 1. Thông tin ứng dụng

- Tên ứng dụng: NotebookApp
- Môn học: React Native
- Bài thực hành: Bài 4 - Cơ sở dữ liệu và lưu trữ trên thiết bị di động
- Công nghệ: React Native, Expo Snack
- Thư viện: expo-file-system

## 2. Link ứng dụng Expo

- Link Expo Snack:[ [DÁN LINK EXPO SNACK TẠI ĐÂY]](https://snack.expo.dev/@ntdanh/-notebookapp)

## 3. Cấu trúc thư mục

```text
Bt02/
├── App.js
├── package.json
├── Readme.md
└── components/
    ├── NoteItem.js
    ├── NoteForm.js
    └── CategorySummary.js
```

## 4. Các chức năng đã thực hiện

### 4.1. Quản lý ghi chú
- Thêm ghi chú mới.
- Sửa ghi chú.
- Xóa ghi chú.
- Tìm kiếm ghi chú.

### 4.2. Thông tin ghi chú
Mỗi ghi chú gồm:
- Mã ghi chú.
- Tiêu đề.
- Nội dung.
- Danh mục.
- Ngày cập nhật.

### 4.3. Hiển thị danh sách
- Sử dụng FlatList.
- Hiển thị danh sách ghi chú.
- Hiển thị số lượng ghi chú theo từng danh mục.

### 4.4. Lưu trữ dữ liệu
- Sử dụng expo-file-system.
- Lưu danh sách vào file notes.json.
- Đọc dữ liệu khi khởi động ứng dụng.
- Xử lý trường hợp file không tồn tại.
- Kiểm tra dữ liệu JSON không hợp lệ.

### 4.5. Sao lưu và khôi phục
- Sao lưu danh sách ghi chú vào notes_backup.json.
- Xóa dữ liệu ghi chú.
- Giữ lại bản sao lưu.
- Khôi phục danh sách từ bản sao lưu.

## 5. Các component sử dụng

| Component | Chức năng |
|---|---|
| App.js | Quản lý dữ liệu và các chức năng chính |
| NoteItem.js | Hiển thị từng ghi chú |
| NoteForm.js | Thêm và sửa ghi chú |
| CategorySummary.js | Thống kê ghi chú theo danh mục |

## 6. Thư viện sử dụng

```json
{
  "dependencies": {
    "@expo/vector-icons": "^15.0.2",
    "react-native-paper": "4.9.2",
    "expo-file-system": "~19.0.17"
  }
}
```

## 7. Hình ảnh kết quả

### 7.1. Giao diện chính
<img width="446" height="656" alt="image" src="https://github.com/user-attachments/assets/c1628210-b89f-49be-b1f8-83a2150bc4c6" />


### 7.2. Chức năng thêm ghi chú
<img width="410" height="448" alt="image" src="https://github.com/user-attachments/assets/9fd98a18-a9a9-43ab-9a15-e7341f989d6e" />

### 7.3. Chức năng sửa và xóa ghi chú
<img width="412" height="450" alt="image" src="https://github.com/user-attachments/assets/714bf503-3778-45bc-93d2-0ea562a114dc" />
<img width="445" height="168" alt="image" src="https://github.com/user-attachments/assets/3640ce51-8f64-497b-94d0-ee663425fb3f" />


### 7.4. Chức năng tìm kiếm
<img width="432" height="368" alt="image" src="https://github.com/user-attachments/assets/3f6e1295-9240-4220-8bbf-57ab846320f8" />


### 7.5. Thống kê theo danh mục
<img width="423" height="210" alt="image" src="https://github.com/user-attachments/assets/3406f36b-a000-4650-80a2-fd2c5d094bfe" />


### 7.6. Chức năng sao lưu
<img width="445" height="182" alt="image" src="https://github.com/user-attachments/assets/b456a323-09d3-4b49-af95-4882178b3b98" />

### 7.7. Chức năng khôi phục dữ liệu
<img width="453" height="190" alt="image" src="https://github.com/user-attachments/assets/fcce03e8-c6c5-40c7-9bba-6e65840ea4e8" />


## 8. Kết quả kiểm thử

- Tạo ít nhất 10 ghi chú.
- Kiểm tra thêm, sửa, xóa và tìm kiếm.
- Kiểm tra lưu dữ liệu vào notes.json.
- Thực hiện sao lưu dữ liệu.
- Xóa toàn bộ ghi chú.
- Khôi phục dữ liệu thành công từ bản sao lưu.

## 9. Kết luận

Ứng dụng NotebookApp đã xây dựng các chức năng quản lý ghi chú bằng React Native.

Ứng dụng sử dụng FlatList để hiển thị danh sách và expo-file-system để lưu trữ, đọc, sao lưu và khôi phục dữ liệu.

Qua bài thực hành, đã hiểu cách quản lý dữ liệu trên thiết bị di động và xây dựng các chức năng quản lý ghi chú cơ bản.

**Bài thực hành hoàn thành.**
