import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

type ProductCardProps = {
  title: string;
  price: number;
  image: string;
  category: string;

  onPress: () => void;

  isFavorite: boolean;
  onFavoritePress: () => void;
};

export default function ProductCard({
  title,
  price,
  image,
  category,
  onPress,
  isFavorite,
  onFavoritePress,
}: ProductCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={onPress}
    >
      <Image
        source={{ uri: image }}
        style={styles.image}
      />

      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.favoriteButton}
        onPress={onFavoritePress}
      >
        <Text style={styles.favoriteIcon}>
          {isFavorite ? "❤️" : "🤍"}
        </Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {category}
          </Text>
        </View>

        <Text
          numberOfLines={2}
          style={styles.title}
        >
          {title}
        </Text>

        <Text style={styles.price}>
          Rp {price.toLocaleString("id-ID")}
        </Text>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={onPress}
        >
          <Text style={styles.buttonText}>
            Lihat Detail
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 20,
    overflow: "hidden",
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },

  favoriteButton: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  favoriteIcon: {
    fontSize: 22,
  },

  content: {
    padding: 15,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 10,
  },

  badgeText: {
    color: "#1976D2",
    fontWeight: "bold",
    fontSize: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
    lineHeight: 24,
  },

  price: {
    fontSize: 21,
    color: "#E53935",
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#1976D2",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});