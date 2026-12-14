# BÀI 3: SỬ DỤNG CÁC API - PROFILE APP

## 1. Thông tin bài tập

- Họ và tên: Nguyễn Thành Danh
- Môn học: React Native
- Bài thực hành: Bài 3 - Sử dụng các API
- Tên ứng dụng: ProfileApp

## 2. Link ứng dụng Expo

- Expo Snack:[ Dán link ứng dụng ProfileApp tại đây.](https://snack.expo.dev/@ntdanh/profileapp)

## 3. Chức năng ứng dụng

- Nhập mã sinh viên.
- Nhập họ tên.
- Nhập lớp.
- Nhập email.
- Nhập sở thích.
- Kiểm tra dữ liệu bắt buộc trước khi lưu.
- Lưu thông tin bằng AsyncStorage.
- Tự động đọc hồ sơ khi mở lại ứng dụng.
- Cập nhật hồ sơ sinh viên.
- Xóa hồ sơ và xác nhận trước khi xóa.

## 4. API và thư viện sử dụng

- `@react-native-async-storage/async-storage`: Lưu trữ dữ liệu trên thiết bị.
- `AsyncStorage.setItem()`: Lưu hồ sơ.
- `AsyncStorage.getItem()`: Đọc hồ sơ đã lưu.
- `AsyncStorage.removeItem()`: Xóa hồ sơ.
- `useState()`: Quản lý trạng thái dữ liệu.
- `useEffect()`: Tự động đọc dữ liệu khi mở ứng dụng.

## 5. Các Component

### App.js
Component chính, xử lý lưu, đọc, cập nhật và xóa hồ sơ.

### ProfileForm.js
Component hiển thị form nhập thông tin sinh viên.

### ProfileDisplay.js
Component hiển thị thông tin hồ sơ đã lưu.

## 6. Hình ảnh kết quả

### Giao diện nhập thông tin
<img width="309" height="656" alt="image" src="https://github.com/user-attachments/assets/1cc6e721-bb02-4f3b-9e5f-444a8f716af4" />


### Giao diện hồ sơ đã lưu
<img width="271" height="191" alt="image" src="https://github.com/user-attachments/assets/9d3cf165-8fb2-41a3-8b95-40a3ad6a3af3" />


### Hộp thoại xác nhận xóa
<img width="440" height="166" alt="image" src="https://github.com/user-attachments/assets/680f5246-8636-4a9c-8be7-88274651648b" />


### Kết quả sau khi xóa
<img width="259" height="609" alt="image" src="https://github.com/user-attachments/assets/cd73cf0e-0f94-4a82-8322-d0a85b882215" />


## 7. Kết luận

Đã hoàn thành ứng dụng ProfileApp sử dụng AsyncStorage trong React Native. Ứng dụng có thể lưu trữ, đọc, cập nhật và xóa thông tin hồ sơ sinh viên.

