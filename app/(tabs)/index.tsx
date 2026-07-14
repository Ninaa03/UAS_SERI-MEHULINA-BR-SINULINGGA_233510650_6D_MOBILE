import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";

import { router } from "expo-router";
import api from "../../services/api";
import ProductCard from "../../components/ProductCard";
import { kampusProducts } from "../../data/products";
import { useWishlist } from "../../context/WishlistContext";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
};

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { wishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      const response = await api.get("/products");

      const data = response.data.products
        .slice(0, kampusProducts.length)
        .map((item: any, index: number) => ({
          ...item,
          title: kampusProducts[index].title,
          price: kampusProducts[index].price,
          thumbnail: kampusProducts[index].image,
          category: kampusProducts[index].category,
        }));

      setProducts(data);
    } catch (error) {
      setError("Gagal mengambil data.");
    } finally {
      setLoading(false);
    }
  }

  const filteredProducts = products.filter((item) => {
    const cocokNama = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const cocokKategori =
      category === "Semua" || item.category === category;

    return cocokNama && cocokKategori;
  });

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1976D2" />
        <Text style={{ marginTop: 12, fontSize: 16 }}>
          Memuat Produk...
        </Text>
      </View>
    );
  }

  if (error !== "") {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>
           Selamat Datang
        </Text>

        <Text style={styles.title}>
          KampusMarket
        </Text>

        <Text style={styles.subtitle}>
          Belanja makanan, minuman dan alat tulis favoritmu dengan mudah.
        </Text>
      </View>

      <TextInput
        placeholder="🔍 Cari produk..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      <View style={styles.filterContainer}>
        {["Semua", "Makanan", "Minuman", "Alat Tulis"].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filterButton,
              category === item && styles.filterButtonActive,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.filterText,
                category === item && styles.filterTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.total}>
        Menampilkan {filteredProducts.length} Produk
      </Text>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        renderItem={({ item }) => (
          <ProductCard
            title={item.title}
            price={item.price}
            image={item.thumbnail}
            category={item.category}
            isFavorite={wishlist.some(
              (product) => product.id === item.id
            )}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F8FB",
    paddingHorizontal: 18,
    paddingTop: 20,
  },

  header: {
    marginBottom: 20,
  },

  greeting: {
    fontSize: 17,
    color: "#666",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1976D2",
    marginTop: 5,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  search: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    elevation: 3,
    marginBottom: 18,
  },

  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 10,
  },

  filterButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
    marginBottom: 10,
    elevation: 2,
  },

  filterButtonActive: {
    backgroundColor: "#1976D2",
  },

  filterText: {
    color: "#444",
    fontWeight: "600",
  },

  filterTextActive: {
    color: "#FFFFFF",
  },

  total: {
    fontSize: 15,
    color: "#666",
    fontWeight: "600",
    marginBottom: 15,
  },
});