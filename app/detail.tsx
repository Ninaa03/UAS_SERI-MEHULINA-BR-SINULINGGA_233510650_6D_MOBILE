import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function DetailScreen() {
  const { title, price, image, category } = useLocalSearchParams();

  const beliProduk = () => {
    Alert.alert(
      "Pembelian Berhasil 🎉",
      `Terima kasih telah membeli ${title}.\n\nPesanan kamu sedang diproses.`
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={{ uri: image as string }}
        style={styles.image}
      />

      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {category}
          </Text>
        </View>

        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.price}>
          Rp {Number(price).toLocaleString("id-ID")}
        </Text>

        <Text style={styles.descTitle}>
          Deskripsi Produk
        </Text>

        <Text style={styles.description}>
          Produk ini tersedia di KampusMarket dan cocok digunakan untuk
          memenuhi kebutuhan mahasiswa. Harga terjangkau, kualitas baik,
          serta mudah diperoleh di lingkungan kampus.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Informasi Produk
          </Text>

          <Text style={styles.infoText}>
            📦 Produk masih tersedia.
          </Text>

          <Text style={styles.infoText}>
            📍 Penjual berada di sekitar kampus.
          </Text>

          <Text style={styles.infoText}>
            💳 Pembayaran dilakukan saat bertemu penjual.
          </Text>

          <Text style={styles.infoText}>
            ⭐ Kondisi produk dijamin baik.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.buyButton}
          activeOpacity={0.8}
          onPress={beliProduk}
        >
          <Text style={styles.buyButtonText}>
            🛒 Beli Sekarang
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.8}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>
            ← Kembali ke Katalog
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F8FB",
  },

  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },

  content: {
    padding: 20,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 15,
  },

  badgeText: {
    color: "#1976D2",
    fontWeight: "bold",
    fontSize: 13,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
  },

  price: {
    marginTop: 15,
    fontSize: 30,
    color: "#1976D2",
    fontWeight: "bold",
  },

  descTitle: {
    marginTop: 28,
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
  },

  description: {
    marginTop: 12,
    fontSize: 16,
    color: "#555",
    lineHeight: 28,
    textAlign: "justify",
  },

  infoCard: {
    marginTop: 25,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    elevation: 3,
  },

  infoTitle: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 12,
    color: "#222",
  },

  infoText: {
    fontSize: 15,
    color: "#555",
    marginBottom: 10,
    lineHeight: 22,
  },

  buyButton: {
    backgroundColor: "#1976D2",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
    elevation: 4,
  },

  buyButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 17,
  },

  backButton: {
    marginTop: 15,
    borderWidth: 1.5,
    borderColor: "#1976D2",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 40,
    backgroundColor: "#FFF",
  },

  backButtonText: {
    color: "#1976D2",
    fontWeight: "bold",
    fontSize: 16,
  },
});