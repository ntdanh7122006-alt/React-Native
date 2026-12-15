# BÀI 4 - BÀI TẬP 03: STUDENTAPP

## 1. Thông tin bài tập

- **Tên ứng dụng:** StudentApp
- **Sinh viên:** Nguyễn Thành Danh
- **Lớp:** CNTT18A
- **Công nghệ:** React Native, Expo
- **Cơ sở dữ liệu:** SQLite
- **Thư viện:** expo-sqlite, react-native-paper

## 2. Link ứng dụng Expo

- **Expo Snack:** https://snack.expo.dev/@ntdanh/studentapp

## 3. Cấu trúc thư mục

```text
Bt03
├── App.js
├── db.js
├── StudentItem.js
├── package.json
├── README.md
└── components
    └── StudentForm.js
```

## 4. Các chức năng của ứng dụng

### 4.1. Quản lý lớp học

- Hiển thị danh sách lớp học.
- Thêm lớp học.
- Sửa thông tin lớp học.
- Xóa lớp học.

<img width="538" height="668" alt="image" src="https://github.com/user-attachments/assets/9a5425b1-0e4d-4d18-89b4-c2459718a81c" />

### 4.2. Quản lý sinh viên

- Hiển thị danh sách sinh viên.
- Thêm sinh viên mới.
- Sửa thông tin sinh viên.
- Xóa sinh viên.

<img width="555" height="627" alt="image" src="https://github.com/user-attachments/assets/c76e5e2a-a6dd-41de-a6ff-d49978b11b33" />


### 4.3. Tìm kiếm sinh viên

- Tìm kiếm theo mã sinh viên.
- Tìm kiếm theo họ tên.

<img width="546" height="666" alt="image" src="https://github.com/user-attachments/assets/02358e6b-0a52-48ff-8dce-30db518b7445" />


### 4.4. Lọc sinh viên theo lớp

- Lọc danh sách sinh viên theo lớp học được chọn.

<img width="518" height="593" alt="image" src="https://github.com/user-attachments/assets/8416e0ea-bad4-40f1-bb9f-c58cd1806b35" />


### 4.5. Sắp xếp sinh viên

- Sắp xếp theo họ tên.
- Sắp xếp theo điểm.

<img width="520" height="603" alt="image" src="https://github.com/user-attachments/assets/6f85965c-3bf9-47d0-b595-be39d1777f65" />


### 4.6. Thống kê theo lớp

- Thống kê số lượng sinh viên của từng lớp.
- Tính điểm trung bình của từng lớp.

<img width="542" height="325" alt="image" src="https://github.com/user-attachments/assets/b28c9f23-1ee0-4a55-a6e6-8aa0a8a17ef0" />


## 5. Cơ sở dữ liệu

Ứng dụng sử dụng SQLite để lưu trữ dữ liệu.

### Bảng classes

| Tên trường | Kiểu dữ liệu |
|---|---|
| id | INTEGER |
| name | TEXT |

### Bảng students

| Tên trường | Kiểu dữ liệu |
|---|---|
| id | INTEGER |
| class_id | INTEGER |
| code | TEXT |
| fullname | TEXT |
| email | TEXT |
| phone | TEXT |
| score | REAL |

**Quan hệ:** Một lớp học có nhiều sinh viên.

## 6. Kiểm thử ứng dụng

- Tạo 3 lớp học mẫu.
- Tạo 20 sinh viên mẫu.
- Kiểm tra mã sinh viên không bị trùng.
- Kiểm tra chức năng thêm, sửa, xóa.
- Kiểm tra tìm kiếm và lọc sinh viên.
- Kiểm tra thống kê số lượng và điểm trung bình.
- Kiểm tra dữ liệu sau khi khởi động lại ứng dụng.

[CHÈN ẢNH KẾT QUẢ KIỂM THỬ]

## 7. Kết luận

Sau khi thực hiện bài tập, em đã tìm hiểu và xây dựng ứng dụng quản lý sinh viên bằng React Native kết hợp SQLite. Ứng dụng giúp quản lý thông tin lớp học, sinh viên, tìm kiếm, lọc, sắp xếp và thống kê dữ liệu.

Qua bài thực hành, em hiểu thêm cách thiết kế cơ sở dữ liệu có quan hệ một-nhiều, sử dụng câu lệnh SQL có tham số và tách riêng module xử lý dữ liệu khỏi giao diện.

## 8. Link GitHub

- **Repository:** React-Native/Bai04/Bt03

