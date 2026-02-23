import { Image } from "expo-image";
import { Text, View, StyleSheet } from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      <Text>Bmw X7 Alpine.</Text>
      <Image
        source={{
          uri: "https://vehicle-images.dealerinspire.com/8553-110004660/5UX43EM04T9268578/0edd1dc2881ce7aaa7b7f805a27eb2b6.jpg",
        }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 300,
    height: 200,
  },
});
