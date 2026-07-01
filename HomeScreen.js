import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";

import TaskItem from "./components/TaskItem";
import styles from "./styles/styles";

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const addTask = () => {
    if (task.trim() === "") return;

    if (editingId) {
      setTasks(
        tasks.map((item) =>
          item.id === editingId
            ? {
                ...item,
                title: task,
              }
            : item
        )
      );

      setEditingId(null);
      setTask("");
      return;
    }

    const nueva = {
      id: Date.now().toString(),
      title: task,
      status: "Pendiente",
    };

    setTasks([...tasks, nueva]);

    setTask("");
  };

  const editTask = (id) => {
    const tarea = tasks.find((item) => item.id === id);

    setTask(tarea.title);

    setEditingId(id);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const changeStatus = (id, status) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
            }
          : item
      )
    );
  };

  const pendientes = tasks.filter(
    (item) => item.status === "Pendiente"
  ).length;

  const proceso = tasks.filter(
    (item) => item.status === "En proceso"
  ).length;

  const finalizadas = tasks.filter(
    (item) => item.status === "Finalizada"
  ).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        📋 Gestor de Tareas
      </Text>

      <Text style={styles.subtitle}>
        Organiza tus actividades
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Escribe una tarea..."
        value={task}
        onChangeText={setTask}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={addTask}
      >
        <Text style={styles.buttonText}>
          {editingId ? "Guardar Cambios" : "Agregar"}
        </Text>
      </TouchableOpacity>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {pendientes}
          </Text>

          <Text>Pendientes</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {proceso}
          </Text>

          <Text>En proceso</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {finalizadas}
          </Text>

          <Text>Finalizadas</Text>
        </View>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            editTask={editTask}
            deleteTask={deleteTask}
            changeStatus={changeStatus}
          />
        )}
        ListEmptyComponent={() => (
          <Text style={styles.empty}>
            No hay tareas registradas
          </Text>
        )}
      />
    </View>
  );
}