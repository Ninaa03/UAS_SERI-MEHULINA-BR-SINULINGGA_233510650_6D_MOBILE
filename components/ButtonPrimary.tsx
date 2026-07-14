import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type ButtonPrimaryProps = {
  title: string;
  onPress: () => void;
};

export default function ButtonPrimary({
  title,
  onPress,
}: ButtonPrimaryProps) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1E88E5',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});