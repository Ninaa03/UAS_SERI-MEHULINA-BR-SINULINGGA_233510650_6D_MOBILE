import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router";
import api from "../services/api";

export default function LoginScreen() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (nama.trim() === "") {
      Alert.alert("Validasi", "Nama harus diisi");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      Alert.alert("Validasi", "Format email tidak valid");
      return;
    }

    if (password.length < 8) {
      Alert.alert("Validasi", "Password minimal 8 karakter");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/login", {
        username: nama,
        password,
      });

      Alert.alert("Berhasil", "Login berhasil");

      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Login Gagal", "Username atau password salah.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>🛍️</Text>

        <Text style={styles.title}>
          KampusMarket
        </Text>

        <Text style={styles.subtitle}>
          Marketplace Kebutuhan Mahasiswa
        </Text>
      </View>

      <View style={styles.card}>
        <TextInput
          placeholder="Nama Pengguna"
          style={styles.input}
          value={nama}
          onChangeText={setNama}
        />

        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>
              Masuk
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.demoTitle}>
        Akun Demo DummyJSON
      </Text>

      <View style={styles.demoCard}>
        <Text style={styles.demoText}>
          Username : emilys
        </Text>

        <Text style={styles.demoText}>
          Password : emilyspass
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F8FB",
    justifyContent: "center",
    padding: 20,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },

  logo: {
    fontSize: 65,
    marginBottom: 10,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#1976D2",
  },

  subtitle: {
    marginTop: 8,
    color: "#666",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },

  input: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#1976D2",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 5,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 17,
  },

  demoTitle: {
    marginTop: 30,
    textAlign: "center",
    fontWeight: "bold",
    color: "#1976D2",
    fontSize: 16,
  },

  demoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    marginTop: 12,
    elevation: 3,
  },

  demoText: {
    textAlign: "center",
    color: "#444",
    marginBottom: 5,
    fontSize: 15,
  },
});