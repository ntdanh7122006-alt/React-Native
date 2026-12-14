# BÀI TẬP 7: XÂY DỰNG ỨNG DỤNG ĐẶT LỊCH DỊCH VỤ (BOOKINGAPP)

**Sinh viên:** Nguyễn Thành Danh  
**Môn học:** React Native  
**Bài tập:** Bài 7 – Ứng dụng đặt lịch dịch vụ  
**Tên ứng dụng:** BookingApp

---

## 1. Giới thiệu ứng dụng

BookingApp là ứng dụng di động được xây dựng bằng React Native và Expo, hỗ trợ người dùng xem thông tin các dịch vụ và đặt lịch sử dụng dịch vụ một cách nhanh chóng, thuận tiện.

Ứng dụng có giao diện đơn giản, dễ sử dụng, cho phép người dùng lựa chọn dịch vụ, xem thông tin chi tiết, chọn ngày giờ và xác nhận lịch hẹn.

## 2. Các chức năng chính

- Hiển thị trang chủ với banner giới thiệu và danh sách dịch vụ.
- Hiển thị tên, hình ảnh, thời lượng và giá của từng dịch vụ.
- Xem thông tin chi tiết dịch vụ.
- Chọn ngày đặt lịch.
- Chọn khung giờ phù hợp.
- Nhập họ tên khách hàng.
- Kiểm tra thông tin trước khi xác nhận.
- Hiển thị thông tin lịch hẹn sau khi đặt thành công.
- Cho phép quay lại để thay đổi lịch hẹn.

## 3. Các màn hình của ứng dụng

### 3.1. HomeScreen – Trang chủ

Hiển thị banner giới thiệu và danh sách các dịch vụ hiện có. Người dùng có thể chọn dịch vụ muốn sử dụng.

**Hình ảnh minh họa:**

<img width="379" height="671" alt="image" src="https://github.com/user-attachments/assets/b4e775c4-e6c7-4c20-874a-5ccddbb14aa4" />


### 3.2. ServiceDetailScreen – Chi tiết dịch vụ

Hiển thị hình ảnh, tên dịch vụ, giá tiền, thời lượng và thông tin mô tả. Người dùng có thể chuyển sang màn hình đặt lịch.

**Hình ảnh minh họa:**

<img width="382" height="571" alt="image" src="https://github.com/user-attachments/assets/94d26b02-4d15-4ed0-8fc0-19b73c3b6a9d" />


### 3.3. BookingScreen – Đặt lịch

Cho phép người dùng nhập họ tên, chọn ngày và khung giờ mong muốn trước khi xác nhận đặt lịch.


<img width="420" height="608" alt="image" src="https://github.com/user-attachments/assets/ba299569-be3c-4d1c-9478-0a844ee7a5dc" />

### 3.4. ConfirmationScreen – Xác nhận lịch hẹn

Hiển thị thông tin dịch vụ, tên khách hàng, ngày giờ và giá tiền sau khi xác nhận đặt lịch thành công.

**Hình ảnh minh họa:**
<img width="421" height="522" alt="image" src="https://github.com/user-attachments/assets/7c93f822-624d-4697-9912-860cb295f53b" />


## 4. Công nghệ sử dụng

- React Native.
- Expo Snack.
- JavaScript.
- React Hooks (`useState`).
- Các component: `View`, `Text`, `Image`, `TextInput`, `Pressable`, `ScrollView`.

## 5. Cấu trúc thư mục

```text
Bt07/
│
├── App.js
├── data.js
├── styles.js
│
├── components/
│   ├── ServiceCard.js
│   ├── DateSelector.js
│   ├── TimeSlot.js
│   └── BookingSummary.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── ServiceDetailScreen.js
│   ├── BookingScreen.js
│   └── ConfirmationScreen.js
│
├── evidence/
│   ├── HomeScreen.png
│   ├── ServiceDetailScreen.png
│   ├── BookingScreen.png
│   └── ConfirmationScreen.png
│
└── README.md
```

## 6. Link chạy ứng dụng

**Expo Snack:https://snack.expo.dev/@ntdanh/bookingapp

## 7. Kết quả đạt được

Sau khi hoàn thành, ứng dụng BookingApp có thể hiển thị danh sách dịch vụ, xem chi tiết dịch vụ, lựa chọn ngày giờ, nhập thông tin khách hàng và xác nhận lịch hẹn.

Ứng dụng đáp ứng các yêu cầu cơ bản của bài thực hành về xây dựng giao diện nhiều màn hình và xử lý dữ liệu trong React Native.

---

**Sinh viên thực hiện: Nguyễn Thành Danh**
