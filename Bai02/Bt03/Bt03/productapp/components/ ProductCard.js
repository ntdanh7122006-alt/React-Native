
function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <Text style={styles.price}>
          {product.price}
        </Text>
      </View>
    </View>
  );
}
