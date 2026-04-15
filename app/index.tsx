import { Text, View, ScrollView, Pressable, Button } from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { getPosts } from "../services/api";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    getAllPosts();
  }, []);

  const getAllPosts = () => {
    getPosts().then((res) => {
      if (res.status === 200) {
        setPosts(res.data);
      }
    });
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      
      {/* BUTTON TUGAS */}
      <Button
        title="Add New Post"
        onPress={() => router.push("/addPost")}
      />

      <ScrollView>
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={{ padding: 10, borderWidth: 1, marginVertical: 5 }}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: {
                  id: post.id,
                  userId: post.userId,
                },
              })
            }
          >
            <Text>Post ID: {post.id}</Text>
            <Text>Title: {post.title}</Text>
            <Text>Body: {post.body}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}