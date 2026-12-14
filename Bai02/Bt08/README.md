# TRAVELLING APP – ỨNG DỤNG DU LỊCH

## 1. Giới thiệu
TravellingApp là ứng dụng di động hỗ trợ người dùng khám phá các địa điểm du lịch nổi bật tại Việt Nam, xem thông tin chi tiết và lưu những địa điểm yêu thích.

Ứng dụng được xây dựng bằng React Native trên nền tảng Expo Snack.

## 2. Công nghệ sử dụng
- React Native
- Expo Snack
- JavaScript
- React Navigation
- Bottom Tab Navigation
- Drawer Navigation
- Stack Navigation
- FlatList
- Flexbox
- Expo Vector Icons

## 3. Chức năng chính

### Trang chủ
- Hiển thị banner du lịch.
- Hiển thị danh sách các địa điểm du lịch.
- Phân loại địa điểm theo danh mục.
- Xem thông tin chi tiết địa điểm.

### Trang yêu thích
- Hiển thị danh sách địa điểm đã yêu thích.
- Thêm hoặc xóa địa điểm khỏi danh sách yêu thích.

### Trang cá nhân
- Hiển thị thông tin sinh viên.
- Hiển thị biểu tượng đại diện.
- Hiển thị email và sở thích.

### Menu điều hướng
- Giới thiệu.
- Cài đặt.
- Liên hệ.

## 4. Cấu trúc thư mục

```text
Bt08/
│
├── App.js
├── package.json
├── data.js
├── styles.js
│
├── components/
│   ├── TravelHeader.js
│   ├── DestinationCard.js
│   ├── CategoryList.js
│   ├── FavoriteCard.js
│   └── ProfileInfo.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── FavoriteScreen.js
│   ├── ProfileScreen.js
│   ├── DetailScreen.js
│   ├── AboutScreen.js
│   ├── SettingsScreen.js
│   └── ContactScreen.js
│
└── navigation/
    ├── TabNavigator.js
    ├── DrawerNavigator.js
    └── StackNavigator.js
```

## 5. Các thành phần đã sử dụng

- `TravelHeader`: Hiển thị tiêu đề và nút mở menu.
- `DestinationCard`: Hiển thị thông tin địa điểm du lịch.
- `CategoryList`: Hiển thị danh mục du lịch.
- `FavoriteCard`: Hiển thị địa điểm yêu thích.
- `ProfileInfo`: Hiển thị thông tin cá nhân.

## 6. Điều hướng
- Stack Navigation: Điều hướng đến trang chi tiết địa điểm.
- Drawer Navigation: Điều hướng đến Giới thiệu, Cài đặt và Liên hệ.
- Bottom Tab Navigation: Chuyển đổi giữa Trang chủ, Yêu thích và Cá nhân.

## 7. Hình ảnh minh chứng

### Giao diện trang chủ
![Trang chủ]<img width="421" height="661" alt="image" src="https://github.com/user-attachments/assets/febf174c-0e5a-4e52-88d6-4c511a91f9bd" />


### Giao diện danh sách yêu thích
![Yêu thích]<img width="421" height="603" alt="image" src="https://github.com/user-attachments/assets/0008780c-ac6a-4218-9247-a6c5858b9cd4" />

### Giao diện cá nhân
![Cá nhân]<img width="426" height="601" alt="image" src="https://github.com/user-attachments/assets/ec8e5f90-aac0-4e4f-af2a-9b1f38d6f60e" />


### Giao diện chi tiết địa điểm
![Chi tiết]<img width="422" height="525" alt="image" src="https://github.com/user-attachments/assets/b95252da-82fb-47ca-83ee-e16e5d8bb195" />


### Giao diện menu điều hướng
![Menu]<img width="425" height="61" alt="image" src="https://github.com/user-attachments/assets/f8e00a20-0805-4a13-af2c-f461b09db744" />


## 8. Link ứng dụng Expo Snack

**Tên ứng dụng:** TravellingApp

**Link Expo Snack:** [Dán link Snack của ứng dụng tại đây.](https://snack.expo.dev/@ntdanh/travellingapp)

## 9. Kết luận
Qua bài thực hành, em đã xây dựng được ứng dụng TravellingApp với các chức năng khám phá địa điểm du lịch, xem chi tiết, quản lý danh sách yêu thích và hiển thị thông tin cá nhân.

Đồng thời, em đã vận dụng React Native, các thành phần giao diện, FlatList, Flexbox và các phương thức điều hướng Stack, Drawer, Bottom Tab Navigation vào xây dựng ứng dụng.
