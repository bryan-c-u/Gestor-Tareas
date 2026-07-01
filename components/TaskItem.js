import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/styles";

export default function TaskItem({
  task,
  changeStatus,
  editTask,
  deleteTask,
}) {
  return (
    <View style={styles.card}>
      <Text
        style={[
          styles.taskTitle,
          task.status === "Finalizada" && styles.completedText,
        ]}
      >
        {task.title}
      </Text>

      <View style={styles.statusButtons}>
        <TouchableOpacity
          style={[
            styles.statusButton,
            task.status === "Pendiente" && styles.pendingActive,
          ]}
          onPress={() => changeStatus(task.id, "Pendiente")}
        >
          <Text
            style={[
              styles.statusText,
              task.status === "Pendiente" && styles.activeText,
            ]}
          >
            Pendiente
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.statusButton,
            task.status === "En proceso" && styles.processActive,
          ]}
          onPress={() => changeStatus(task.id, "En proceso")}
        >
          <Text
            style={[
              styles.statusText,
              task.status === "En proceso" && styles.activeText,
            ]}
          >
            En proceso
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.statusButton,
            task.status === "Finalizada" && styles.completedActive,
          ]}
          onPress={() => changeStatus(task.id, "Finalizada")}
        >
          <Text
            style={[
              styles.statusText,
              task.status === "Finalizada" && styles.activeText,
            ]}
          >
            Finalizada
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => editTask(task.id)}
        >
          <Ionicons
            name="create-outline"
            size={24}
            color="#2563EB"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => deleteTask(task.id)}
        >
          <Ionicons
            name="trash-outline"
            size={24}
            color="#EF4444"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}