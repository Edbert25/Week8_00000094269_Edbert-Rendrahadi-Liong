import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import {
  getPostDetail,
  getUserDetail,
} from "../services/api";

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams();

  const [post, setPost] = useState<any>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (id && userId) {
      getPostDetail(Number(id)).then((res) => {
        if (res.status === 200) setPost(res.data);
      });

      getUserDetail(Number(userId)).then((res) => {
        if (res.status === 200) setUser(res.data);
      });
    }
  }, []);

  return (
    <View style={styles.container}>
      {post && (
        <>
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.body}>{post.body}</Text>
        </>
      )}

      {user && (
        <View style={styles.userSection}>
          <Text style={styles.label}>Post Created By</Text>
          <Text>Name: {user.name}</Text>
          <Text>Email: {user.email}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // center vertical
    alignItems: "center", // center horizontal
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  body: {
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
  },
  userSection: {
    marginTop: 20,
    alignItems: "center",
  },
  label: {
    fontWeight: "bold",
    marginBottom: 5,
  },
});