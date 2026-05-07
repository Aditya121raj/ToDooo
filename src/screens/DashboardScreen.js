import React, { useState, useEffect } from "react";
import { View, TextInput, Button, FlatList, Text } from "react-native";
import api from "../api/client";

export default function DashboardScreen({ navigation }) {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const loadTodos = async () => {
    const res = await api.get("/todos");
    setTodos(res.data);
  };

  const addTodo = async () => {
    await api.post("/todos", { title: task });
    setTask("");
    loadTodos();
  };

  const toggleTodo = async (id) => {
    await api.put(`/todos/${id}/toggle`);
    loadTodos();
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Button title="Profile" onPress={() => navigation.navigate("Profile")} />

      <TextInput value={task} onChangeText={setTask} placeholder="New Task" style={{ borderWidth: 1 }} />
      <Button title="Add Todo" onPress={addTodo} />

      <FlatList
        data={todos}
        renderItem={({ item }) => (
          <Text
            onPress={() => toggleTodo(item._id)}
            style={{
              padding: 10,
              textDecorationLine: item.completed ? "line-through" : "none"
            }}
          >
            {item.title}
          </Text>
        )}
      />
    </View>
  );
}
