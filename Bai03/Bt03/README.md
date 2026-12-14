# BÀI 3: SỬ DỤNG CÁC API - SCREEN APP

## 1. Thông tin bài tập

- Họ và tên: Nguyễn Thành Danh
- Môn học: React Native
- Bài thực hành: Bài 3 - Sử dụng các API
- Tên ứng dụng: ScreenApp

## 2. Link ứng dụng Expo

- Expo Snack:[ Dán link ứng dụng ScreenApp tại đây.
](https://snack.expo.dev/@ntdanh/screenapp)
## 3. Chức năng ứng dụng

- Hiển thị chiều rộng màn hình.
- Hiển thị chiều cao màn hình.
- Xác định màn hình ngang hoặc dọc.
- Hiển thị danh sách gồm 6 sản phẩm.
- Màn hình hẹp hiển thị 1 cột.
- Màn hình trung bình hiển thị 2 cột.
- Màn hình rộng hiển thị 3 cột.
- Tự động cập nhật giao diện khi thay đổi kích thước cửa sổ.

## 4. Các API sử dụng

- `useWindowDimensions()`: Lấy chiều rộng và chiều cao màn hình, tự động cập nhật khi kích thước thay đổi.
- `width`: Chiều rộng vùng hiển thị.
- `height`: Chiều cao vùng hiển thị.
- `width > height`: Xác định màn hình ngang hoặc dọc.

## 5. Các Component

### App.js
Component chính, hiển thị thông tin màn hình và danh sách sản phẩm.

### ProductCard.js
Component hiển thị thông tin từng sản phẩm.

### products.js
Lưu trữ dữ liệu của 6 sản phẩm.

## 6. Hình ảnh kết quả

### Giao diện màn hình dọc
<img width="392" height="658" alt="image" src="https://github.com/user-attachments/assets/5cd1fb40-f0b3-4b1b-8d7b-e9d3c2bc83dd" />


### Giao diện màn hình ngang
<img width="680" height="646" alt="image" src="https://github.com/user-attachments/assets/e42ca53e-04f9-411d-b851-5f4f0adc9033" />

### Giao diện 2 cột
<img width="690" height="440" alt="image" src="https://github.com/user-attachments/assets/8ba0df1f-4638-4916-91be-8ef9fa1620f4" />


### Giao diện 3 cột
<img width="827" height="437" alt="image" src="https://github.com/user-attachments/assets/05e8f80b-132c-4ab4-bec4-e02b747e3c59" />


## 7. Kết luận

Đã hoàn thành ứng dụng ScreenApp sử dụng API useWindowDimensions() trong React Native. Ứng dụng có khả năng nhận biết kích thước màn hình và tự động thay đổi bố cục sản phẩm phù hợp với vùng hiển thị.

