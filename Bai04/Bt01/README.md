# BÀI 04 - BT01: SETTINGSAPP

## 1. Thông tin ứng dụng

- **Tên ứng dụng:** SettingsApp
- **Môn học:** React Native
- **Bài thực hành:** Bài 4 - Cơ sở dữ liệu và lưu trữ trên thiết bị di động
- **Công nghệ:** React Native, Expo Snack
- **Thư viện:** @react-native-async-storage/async-storage

## 2. Link ứng dụng Expo

- Link Expo Snack: [[DÁN LINK EXPO SNACK TẠI ĐÂY]
](https://snack.expo.dev/@ntdanh/settingsapp)
## 3. Cấu trúc chương trình

```text
Bt01/
├── App.js
├── package.json
├── Readme.md
└── components/
    ├── SettingRow.js
    └── ChoiceSelector.js
```

## 4. Các chức năng đã thực hiện

### 4.1. Thông tin cá nhân
- Nhập họ tên.
- Nhập địa chỉ email.
- Lưu thông tin cá nhân bằng AsyncStorage.

### 4.2. Cài đặt ngôn ngữ
- Tiếng Việt.
- English.
- Thay đổi ngôn ngữ hiển thị ứng dụng.

### 4.3. Cài đặt giao diện
- Chuyển đổi giao diện sáng.
- Chuyển đổi giao diện tối.
- Thay đổi màu nền và màu chữ.

### 4.4. Cài đặt cỡ chữ
- Nhỏ.
- Vừa.
- Lớn.
- Hiển thị văn bản xem trước.

### 4.5. Cài đặt thông báo
- Sử dụng Switch để bật/tắt thông báo.
- Lưu trạng thái thông báo.

### 4.6. Lưu trữ dữ liệu
- Sử dụng AsyncStorage để lưu toàn bộ cấu hình.
- Tự động lưu khi thay đổi cài đặt.
- Tự động khôi phục dữ liệu khi mở lại ứng dụng.

### 4.7. Khôi phục mặc định
- Có nút khôi phục cài đặt.
- Hiển thị hộp thoại xác nhận.
- Cho phép hủy hoặc xác nhận khôi phục.

## 5. Các component sử dụng

| Component | Chức năng |
|---|---|
| App.js | Quản lý ứng dụng và lưu trữ dữ liệu |
| SettingRow.js | Hiển thị từng mục cài đặt |
| ChoiceSelector.js | Lựa chọn ngôn ngữ và cỡ chữ |

## 6. Thư viện sử dụng

```json
{
  "dependencies": {
    "react-native-paper": "4.9.2",
    "@expo/vector-icons": "^15.0.2",
    "@react-native-async-storage/async-storage": "2.2.0"
  }
}
```

## 7. Hình ảnh kết quả

### Giao diện chính
<img width="443" height="659" alt="image" src="https://github.com/user-attachments/assets/35ea487b-334a-4a55-92b8-8c19197fb1f6" />

### Giao diện tối
<img width="443" height="660" alt="image" src="https://github.com/user-attachments/assets/a46699cb-9565-432a-9dac-3d7d212b581d" />


### Thay đổi ngôn ngữ và cỡ chữ
<img width="442" height="634" alt="image" src="https://github.com/user-attachments/assets/a2c1656b-82d4-41e8-bf92-16d27a2a4ee0" />


### Chức năng thông báo
<img width="403" height="116" alt="image" src="https://github.com/user-attachments/assets/620050f1-6559-4fb4-ae21-c5999e68e4a9" />


### Hộp thoại xác nhận khôi phục
<img width="340" height="223" alt="image" src="https://github.com/user-attachments/assets/dda02422-3f51-44ea-8c36-d89db1b9537b" />


### Kiểm tra lưu trữ AsyncStorage
<img width="465" height="648" alt="image" src="https://github.com/user-attachments/assets/73ca3c2c-2d95-4610-8618-a0f5196111c3" />


## 8. Kết luận

Ứng dụng SettingsApp đã xây dựng các chức năng cài đặt thông tin cá nhân, thay đổi ngôn ngữ, cỡ chữ, giao diện sáng/tối và bật/tắt thông báo.

Ứng dụng sử dụng AsyncStorage để lưu trữ và khôi phục cấu hình, giúp dữ liệu cài đặt được giữ nguyên khi người dùng mở lại ứng dụng.

**Bài thực hành hoàn thành.**
