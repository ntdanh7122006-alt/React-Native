# BÀI 3: SỬ DỤNG CÁC API - DEVICE STATE APP

## 1. Thông tin bài tập

- Họ và tên: Nguyễn Thành Danh
- Môn học: React Native
- Bài thực hành: Bài 3 - Sử dụng các API
- Tên ứng dụng: DeviceStateApp

## 2. Link ứng dụng Expo

- Expo Snack:[ Dán link ứng dụng DeviceStateApp tại đây.](https://snack.expo.dev/@ntdanh/devicestateapp)

## 3. Chức năng ứng dụng

- Hiển thị trạng thái hoạt động của ứng dụng.
- Hiển thị trạng thái kết nối mạng.
- Hiển thị loại kết nối mạng.
- Màu xanh khi có kết nối mạng.
- Màu đỏ khi mất kết nối mạng.
- Ghi nhận thời điểm chuyển sang Background.
- Ghi nhận thời điểm quay lại Foreground.
- Hiển thị lịch sử 5 sự kiện gần nhất.
- Tự động cập nhật trạng thái thiết bị.
- Hủy các listener khi Component bị unmount.

## 4. API và thư viện sử dụng

- `AppState`: Theo dõi trạng thái hoạt động của ứng dụng.
- `AppState.addEventListener()`: Lắng nghe thay đổi trạng thái ứng dụng.
- `NetInfo.addEventListener()`: Theo dõi trạng thái kết nối mạng.
- `useState()`: Quản lý dữ liệu và trạng thái giao diện.
- `useEffect()`: Đăng ký và hủy các listener.
- `remove()`: Hủy listener AppState.
- `unsubscribeNetInfo()`: Hủy listener NetInfo.

## 5. Các Component

### App.js
Component chính, theo dõi trạng thái ứng dụng, kết nối mạng và quản lý lịch sử sự kiện.

### StatusCard.js
Component hiển thị trạng thái hoạt động và trạng thái kết nối mạng.

### EventHistory.js
Component hiển thị danh sách 5 sự kiện gần nhất.

## 6. Hình ảnh kết quả

### Trạng thái ứng dụng Active
<img width="277" height="119" alt="image" src="https://github.com/user-attachments/assets/b23312e2-3a9d-460c-b487-80cba2298137" />


### Trạng thái kết nối mạng
<img width="278" height="117" alt="image" src="https://github.com/user-attachments/assets/6b89e56f-4be5-4a8e-95ea-7a997c59da20" />

### Trạng thái mất kết nối mạng
<img width="289" height="113" alt="image" src="https://github.com/user-attachments/assets/9dbc2051-9174-44fc-9d53-e86ee92c2b02" />


### Lịch sử sự kiện
<img width="401" height="361" alt="image" src="https://github.com/user-attachments/assets/db7c98de-f621-470d-b68f-b951a20f3199" />


## 7. Kết luận

Đã hoàn thành ứng dụng DeviceStateApp sử dụng AppState và NetInfo trong React Native. Ứng dụng có thể theo dõi trạng thái hoạt động, kết nối mạng và ghi nhận lịch sử các sự kiện gần nhất.


