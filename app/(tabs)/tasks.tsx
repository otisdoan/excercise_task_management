import React, { useCallback, useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import {
  Appbar,
  Button,
  Card,
  FAB,
  IconButton,
  Paragraph,
  TextInput,
  Title,
} from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { AvatarImage } from "../../components/AvatarImage";
import { CustomCheckbox } from "../../components/CustomCheckbox";
import { CustomMenu } from "../../components/CustomMenu";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { AppDispatch, RootState } from "../../store";
import {
  addTask,
  removeTask,
  setTasks,
  Task,
  toggleTask,
} from "../../store/tasksSlice";
import { loadTasks, saveTasks } from "../../utils/storage";

export default function TasksScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks } = useSelector((state: RootState) => state.tasks);
  const { user, logout } = useAuth();
  const { theme, toggleTheme, paperTheme } = useTheme();
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [menuVisible, setMenuVisible] = useState<boolean>(false);

  const loadTasksFromStorage = useCallback(async () => {
    const savedTasks = await loadTasks();
    dispatch(setTasks(savedTasks));
  }, [dispatch]);

  const saveTasksToStorage = useCallback(async () => {
    await saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    loadTasksFromStorage();
  }, [loadTasksFromStorage]);

  useEffect(() => {
    saveTasksToStorage();
  }, [saveTasksToStorage]);

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      dispatch(addTask(newTaskTitle.trim()));
      setNewTaskTitle("");
    }
  };

  const handleToggleTask = (taskId: string) => {
    dispatch(toggleTask(taskId));
  };

  const handleRemoveTask = (taskId: string) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => dispatch(removeTask(taskId)),
      },
    ]);
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        onPress: async () => {
          try {
            await logout();
          } catch (error) {
            console.error("Logout error:", error);
          }
        },
      },
    ]);
  };

  const renderTask = ({ item }: { item: Task }) => (
    <Card style={styles.taskCard}>
      <Card.Content style={styles.taskContent}>
        <View style={styles.taskRow}>
          <CustomCheckbox
            status={item.completed ? "checked" : "unchecked"}
            onPress={() => {
              handleToggleTask(item.id);
            }}
          />
          <View style={styles.taskTextContainer}>
            <Paragraph
              style={[
                styles.taskText,
                item.completed && styles.completedTaskText,
              ]}
            >
              {item.title}
            </Paragraph>
          </View>
          <IconButton
            icon="delete"
            size={20}
            onPress={() => handleRemoveTask(item.id)}
            iconColor="#d32f2f"
          />
        </View>
      </Card.Content>
    </Card>
  );

  const styles = createStyles(paperTheme);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="My Tasks" />
        <View style={styles.avatarContainer}>
          <AvatarImage
            email={user?.email}
            onPress={() => {
              console.log("Avatar pressed", menuVisible);
              setMenuVisible(true);
            }}
            size={32}
          />
        </View>
      </Appbar.Header>

      <CustomMenu
        visible={menuVisible}
        onDismiss={() => {
          console.log("Menu dismissed", menuVisible);
          setMenuVisible(false);
        }}
        onThemeToggle={toggleTheme}
        onLogout={handleLogout}
        theme={theme}
      />

      <View style={styles.content}>
        <Card style={styles.welcomeCard}>
          <Card.Content>
            <Title>Welcome, {user?.email}!</Title>
            <Paragraph>Manage your tasks efficiently</Paragraph>
          </Card.Content>
        </Card>

        <View style={styles.addTaskContainer}>
          <TextInput
            label="Add new task"
            value={newTaskTitle}
            onChangeText={setNewTaskTitle}
            mode="outlined"
            style={styles.taskInput}
            onSubmitEditing={handleAddTask}
          />
          <Button
            mode="contained"
            onPress={handleAddTask}
            disabled={!newTaskTitle.trim()}
            style={styles.addButton}
          >
            Add
          </Button>
        </View>

        <FlatList
          data={tasks}
          renderItem={renderTask}
          keyExtractor={(item) => item.id}
          style={styles.taskList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Card style={styles.emptyCard}>
              <Card.Content>
                <Title style={styles.emptyTitle}>No tasks yet</Title>
                <Paragraph style={styles.emptyText}>
                  Add your first task above to get started!
                </Paragraph>
              </Card.Content>
            </Card>
          }
        />
      </View>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={handleAddTask}
        disabled={!newTaskTitle.trim()}
      />
    </View>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    avatarContainer: {
      marginRight: 8,
      justifyContent: "center",
      alignItems: "center",
    },
    content: {
      flex: 1,
      padding: 16,
    },
    welcomeCard: {
      marginBottom: 16,
      elevation: 2,
    },
    addTaskContainer: {
      flexDirection: "row",
      marginBottom: 16,
      alignItems: "center",
      gap: 8,
    },
    taskInput: {
      flex: 1,
    },
    addButton: {
      justifyContent: "center",
    },
    taskList: {
      flex: 1,
    },
    taskCard: {
      marginBottom: 8,
      elevation: 2,
    },
    taskContent: {
      paddingVertical: 8,
    },
    taskRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    taskTextContainer: {
      flex: 1,
      marginLeft: 8,
    },
    taskText: {
      fontSize: 16,
    },
    completedTaskText: {
      textDecorationLine: "line-through",
      color: theme.colors.onSurfaceVariant,
    },
    emptyCard: {
      marginTop: 32,
      elevation: 2,
    },
    emptyTitle: {
      textAlign: "center",
      marginBottom: 8,
    },
    emptyText: {
      textAlign: "center",
      color: theme.colors.onSurfaceVariant,
    },
    fab: {
      position: "absolute",
      margin: 16,
      right: 0,
      bottom: 0,
    },
  });
