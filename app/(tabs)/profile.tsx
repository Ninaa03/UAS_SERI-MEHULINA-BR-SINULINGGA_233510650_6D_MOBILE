import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { router } from "expo-router";

export default function ProfileScreen() {
  const logout = () => {
    Alert.alert(
      "Logout",
      "Apakah Anda yakin ingin keluar?",
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Ya",
          onPress: () => router.replace("/login"),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://ui-avatars.com/api/?name=Mahasiswa+UIR&background=1976D2&color=ffffff&size=256",
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>Mahasiswa UIR</Text>

      <Text style={styles.email}>
        mahasiswa@students.uir.ac.id
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nama Aplikasi</Text>
        <Text style={styles.value}>KampusMarket</Text>

        <Text style={styles.label}>Universitas</Text>
        <Text style={styles.value}>Universitas Islam Riau</Text>

        <Text style={styles.label}>Kategori Produk</Text>
        <Text style={styles.value}>
          Makanan • Minuman • Alat Tulis
        </Text>

        <Text style={styles.label}>Sumber Data</Text>
        <Text style={styles.value}>DummyJSON API</Text>

        <Text style={styles.label}>Versi</Text>
        <Text style={styles.value}>1.0.0</Text>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={logout}
      >
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    padding: 20,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginTop: 25,
    marginBottom: 20,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },

  email: {
    fontSize: 15,
    color: "#666",
    marginBottom: 25,
  },

  card: {
    width: "100%",
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 18,
    elevation: 4,
  },

  label: {
    marginTop: 10,
    color: "#777",
    fontSize: 14,
  },

  value: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },

  logoutButton: {
    marginTop: 30,
    backgroundColor: "#E53935",
    width: "100%",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  logoutText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});