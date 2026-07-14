import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";

import ProductCard from "../../components/ProductCard";
import { useWishlist } from "../../context/WishlistContext";

export default function WishlistScreen() {
  const { wishlist, toggleWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.icon}>❤️</Text>

        <Text style={styles.title}>
          Wishlist Kosong
        </Text>

        <Text style={styles.subtitle}>
          Belum ada produk favorit.
        </Text>

        <Text style={styles.info}>
          Tekan ikon hati pada halaman Home untuk menambahkan produk ke Wishlist.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={wishlist}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <ProductCard
          title={item.title}
          price={item.price}
          image={item.thumbnail}
          isFavorite={true}
          onFavoritePress={() => toggleWishlist(item)}
          onPress={() =>
            router.push({
              pathname: "/detail",
              params: {
                title: item.title,
                price: item.price.toString(),
                image: item.thumbnail,
                category: item.category,
              },
            })
          }
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 15,
    backgroundColor: "#F5F5F5",
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  icon: {
    fontSize: 70,
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#555",
    textAlign: "center",
  },

  info: {
    marginTop: 15,
    textAlign: "center",
    color: "#777",
    lineHeight: 24,
    fontSize: 15,
  },
});