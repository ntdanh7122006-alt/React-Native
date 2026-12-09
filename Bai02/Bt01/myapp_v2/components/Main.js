
import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

const drinks = [
  {
    name: 'Trà sữa truyền thống',
    price: '25.000đ',
    image: 'https://www.zonevietnam.com/uploads/gallery/tra-sua-maycha-nguyen-van-qua-2.jpg'
  },
  {
    name: 'Trà sữa matcha',
    price: '30.000đ',
    image: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/5db02192749321.5e539d08dc1d7.jpg'
  },
  {
    name: 'Trà đào cam sả',
    price: '28.000đ',
    image: 'https://d1w7312wesee68.cloudfront.net/4_uR_M_HhdrSrIac_Hzz-SuG5Q8i1qDaeBDLdHsASp8/resize%3Afit%3A720%3A720/plain/s3%3A/toasttab/restaurants/restaurant-111773000000000000/menu/items/0/item-5740025827123680_1770236490.png'
  },
  {
    name: 'Trà vải',
    price: '25.000đ',
    image: 'https://bizweb.dktcdn.net/100/544/669/products/tra-da-u-ho-ng-palgong.png?v=1740460287567'
  },
  {
    name: 'Trà sữa socola',
    price: '30.000đ',
    image: 'https://onemoresiponline.com/images/Gallery/g04.jpg'
  },
  {
    name: 'Trà sữa thái xanh',
    price: '30.000đ',
    image: 'https://tb-static.uber.com/prod/image-proc/processed_images/6fc9bcc940ee0a7ef6744989563ccb8d/4218ca1d09174218364162cd0b1a8cc1.jpeg'
  },
  {
    name: 'Trà chanh',
    price: '20.000đ',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500'
  },
  {
    name: 'Cà phê sữa',
    price: '25.000đ',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500'
  },
  {
    name: 'Matcha latte',
    price: '35.000đ',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=500'
  },
  {
    name: 'Sinh tố dâu',
    price: '30.000đ',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500'
  },
  {
    name: 'Nước ép cam',
    price: '25.000đ',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500'
  }

];

export default function Main() {
  return (
    <ScrollView style={s.container}>
      <Text style={s.heading}>MENU ĐỒ UỐNG</Text>
      <Text style={s.subtitle}>
        Lựa chọn món yêu thích của bạn
      </Text>

      <View style={s.grid}>
        {drinks.map((item, index) => (
          <View style={s.card} key={index}>
            <Image
              source={{ uri: item.image }}
              style={s.drinkImage}
              resizeMode="cover"
            />
            <Text style={s.name}>{item.name}</Text>
            <Text style={s.price}>{item.price}</Text>
          </View>
        ))}
      </View>

      <View style={s.promo}>
        <Text style={s.heading}>🎁 ƯU ĐÃI ĐẶC BIỆT</Text>
        <Text style={s.offer}>⭐ Mua 2 ly giảm 5.000đ</Text>
        <Text style={s.offer}>⭐ Giảm giá 10% vào thứ 2</Text>
        <Text style={s.offer}>⭐ Tặng topping cho khách hàng</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8EF',
    padding: 15
  },
  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#512D1D',
    textAlign: 'center'
  },
  subtitle: {
    textAlign: 'center',
    color: '#80563D',
    marginBottom: 18,
    marginTop: 7
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  card: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 10,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3D9BD'
  },
  drinkImage: {
    width: '100%',
    height: 125,
    borderRadius: 12,
    marginBottom: 10
  },
  name: {
    color: '#512D1D',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14
  },
  price: {
    backgroundColor: '#FFD49F',
    color: '#512D1D',
    fontWeight: 'bold',
    padding: 8,
    borderRadius: 20,
    marginTop: 9
  },
  promo: {
    backgroundColor: '#FFD49F',
    padding: 18,
    borderRadius: 18,
    marginTop: 12,
    marginBottom: 20
  },
  offer: {
    color: '#512D1D',
    fontWeight: 'bold',
    marginTop: 12,
    fontSize: 15
  }
});
