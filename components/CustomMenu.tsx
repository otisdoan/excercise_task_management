import React from "react";
import { Modal, StyleSheet, TouchableOpacity, View } from "react-native";
import { Card, IconButton, Text, useTheme } from "react-native-paper";

interface CustomMenuProps {
  visible: boolean;
  onDismiss: () => void;
  onThemeToggle: () => void;
  onLogout: () => void;
  theme: "light" | "dark";
}

export const CustomMenu: React.FC<CustomMenuProps> = ({
  visible,
  onDismiss,
  onThemeToggle,
  onLogout,
  theme,
}) => {
  const paperTheme = useTheme();
  const styles = createStyles(paperTheme);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onDismiss}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onDismiss}
      >
        <View style={styles.menuContainer}>
          <Card style={styles.menuCard}>
            <Card.Content style={styles.menuContent}>
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onDismiss();
                  onThemeToggle();
                }}
              >
                <IconButton
                  icon={theme === "light" ? "weather-night" : "weather-sunny"}
                  size={20}
                />
                <Text style={styles.menuText}>
                  {theme === "light" ? "Dark Mode" : "Light Mode"}
                </Text>
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  onDismiss();
                  onLogout();
                }}
              >
                <IconButton icon="logout" size={20} />
                <Text style={styles.menuText}>Logout</Text>
              </TouchableOpacity>
            </Card.Content>
          </Card>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const createStyles = (theme: any) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "flex-start",
      alignItems: "flex-end",
      paddingTop: 56, // Height of Appbar.Header
      paddingRight: 16,
    },
    menuContainer: {
      alignItems: "flex-end",
      marginTop: 0,
    },
    menuCard: {
      minWidth: 200,
      elevation: 8,
      borderRadius: 12,
      backgroundColor: theme.colors.surface,
    },
    menuContent: {
      paddingVertical: 8,
    },
    menuItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 8,
      paddingHorizontal: 4,
    },
    menuText: {
      fontSize: 16,
      marginLeft: 8,
      color: theme.colors.onSurface,
    },
    divider: {
      height: 1,
      backgroundColor: theme.colors.outline,
      marginVertical: 4,
    },
  });
