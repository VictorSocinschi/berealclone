import { Link, useRouter } from "expo-router";
import { Text, View, StyleSheet } from "react-native";
import { Button } from "@expo/ui/swift-ui";

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text>Welcome</Text>
      <Link href={"/about"}>Go to About screen</Link>
      <Button onPress={() => router.push("/about")}>
        <Text>Navigate to About</Text>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
