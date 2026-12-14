# BÀI TẬP 2: ỨNG DỤNG SAO CHÉP VĂN BẢN

**Sinh viên:** Nguyễn Thành Danh

**Môn học:** Bài 3 - Sử dụng các API (Application Programming Interface)

**Tên ứng dụng:** ClipboardApp

## 1. Giới thiệu

ClipboardApp là ứng dụng được xây dựng bằng React Native và Expo. Ứng dụng sử dụng API Clipboard để thực hiện các thao tác sao chép và dán văn bản.

## 2. Công nghệ sử dụng

- React Native
- Expo SDK 54
- JavaScript
- expo-clipboard
- React Hooks (useState)
- Component và Props

## 3. Cấu trúc thư mục

```text
Bt02/
│
├── components/
│   ├── ActionButton.js
│   ├── ClipboardInput.js
│   └── ClipboardResult.js
│
├── App.js
├── package.json
└── README.md
```

## 4. Các chức năng của ứng dụng

- Nhập nội dung văn bản.
- Sao chép văn bản vào Clipboard.
- Dán văn bản từ Clipboard.
- Xóa nội dung văn bản.
- Hiển thị nội dung được dán từ Clipboard.
- Tự động ẩn bàn phím sau khi sao chép.
- Hiển thị số ký tự đang nhập.
- Kiểm tra trường hợp người dùng chưa nhập nội dung.

## 5. Thư viện sử dụng

```json
{
  "dependencies": {
    "@expo/vector-icons": "^15.0.3",
    "react-native-paper": "4.9.2",
    "expo-clipboard": "~8.0.7"
  }
}
```

## 6. Link ứng dụng Expo

**Tên ứng dụng:** ClipboardApp

**Link Expo Snack:**[ (Dán link Snack tại đây)](https://snack.expo.dev/@ntdanh/clipboardapp)

## 7. Hình ảnh kết quả thực hiện

### 7.1. Giao diện ban đầu

<img width="318" height="654" alt="image" src="https://github.com/user-attachments/assets/f2bc83a2-9930-40f0-a50d-55f548c2b365" />

### 7.2. Giao diện nhập văn bản

<img width="301" height="206" alt="image" src="https://github.com/user-attachments/assets/37844dde-82bb-46ef-aa92-3d848ebf3ee5" />


### 7.3. Chức năng sao chép

<img width="310" height="247" alt="image" src="https://github.com/user-attachments/assets/2e5be895-b680-4fff-9655-940f9d1955c4" />


### 7.4. Chức năng xóa

<img width="488" height="105" alt="image" src="https://github.com/user-attachments/assets/40c4956b-39e2-4b18-8a00-a764fb17da08" />


## 8. Mô tả các Component

**App.js:** Component chính, quản lý trạng thái và xử lý các chức năng sao chép, dán, xóa.

**ActionButton.js:** Component tạo các nút chức năng Sao chép, Dán và Xóa.

**ClipboardInput.js:** Component tạo ô nhập nội dung văn bản.

**ClipboardResult.js:** Component hiển thị nội dung được dán từ Clipboard.

## 9. Kết luận

Qua bài thực hành, em đã biết cách sử dụng API Clipboard trong React Native, cách tạo và sử dụng các Component, truyền dữ liệu bằng Props và quản lý trạng thái bằng useState.

Ứng dụng đã thực hiện các chức năng theo yêu cầu của bài tập.
