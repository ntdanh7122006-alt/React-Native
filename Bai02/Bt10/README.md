# ShoppingApp - Ung dung mua sam React Native

## 1. Gioi thieu

ShoppingApp la ung dung mua sam truc tuyen duoc xay dung bang React Native va Redux. Ung dung cho phep nguoi dung xem san pham, xem chi tiet, them san pham vao gio hang va thanh toan gia lap.

## 2. Chuc nang chinh

- Hien thi danh sach 8 san pham.
- Xem chi tiet san pham.
- Them san pham vao gio hang.
- Tang va giam so luong san pham.
- Xoa san pham khoi gio hang.
- Tu dong tinh tong so luong va tong tien.
- Hien thi so luong tren bieu tuong gio hang.
- Quan ly gio hang bang Redux.
- Thanh toan gia lap va thong bao dat hang thanh cong.

## 3. Cong nghe su dung

- React Native
- Expo Snack
- JavaScript
- Redux Toolkit
- React Redux

## 4. Cau truc du an

```text
ShoppingApp/
├── data/
│   └── products.js
├── redux/
│   ├── cartSlice.js
│   └── store.js
├── components/
│   ├── ProductCard.js
│   ├── ProductDetail.js
│   ├── CartItem.js
│   ├── CartBadge.js
│   └── CartSummary.js
├── screens/
│   ├── ProductListScreen.js
│   ├── ProductDetailScreen.js
│   ├── CartScreen.js
│   └── CheckoutScreen.js
├── App.js
├── package.json
└── README.md
```

## 5. Link ung dung Expo

Link Expo Snack:

[DAN LINK EXPO SHOPPINGAPP VAO DAY](https://snack.expo.dev/)

## 6. Hinh anh minh hoa

### Giao dien danh sach san pham

![Danh sach san pham](screenshots/home.png)

### Giao dien chi tiet san pham

![Chi tiet san pham](screenshots/detail.png)

### Giao dien gio hang

![Gio hang](screenshots/cart.png)

### Giao dien thanh toan

![Thanh toan](screenshots/checkout.png)

### Thong bao dat hang thanh cong

![Dat hang thanh cong](screenshots/success.png)

## 7. Quan ly trang thai Redux

Redux duoc su dung de quan ly gio hang thong qua cac chuc nang:

- addToCart: Them san pham.
- increaseQuantity: Tang so luong.
- decreaseQuantity: Giam so luong.
- removeFromCart: Xoa san pham.
- clearCart: Xoa toan bo gio hang sau khi dat hang.

## 8. Ket luan

Ung dung ShoppingApp hoan thanh cac chuc nang mua sam co ban, su dung Redux de quan ly trang thai gio hang giua cac man hinh. Giao dien don gian, de su dung va co the mo rong them cac chuc nang trong tuong lai.

## 9. Thong tin sinh vien

- Sinh vien: Nguyen Thanh Danh
- Lop: CD-CNTT18A
- Bai thuc hanh: Bai 10 - ShoppingApp

