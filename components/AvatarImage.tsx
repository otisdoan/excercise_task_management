import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Avatar, useTheme } from "react-native-paper";

interface AvatarImageProps {
  email?: string;
  onPress: () => void;
  size?: number;
}

export const AvatarImage: React.FC<AvatarImageProps> = ({
  email,
  onPress,
  size = 32,
}) => {
  const theme = useTheme();

  // Tạo màu background dựa trên email
  const getAvatarColor = (email: string) => {
    const colors = [
      theme.colors.primary,
      theme.colors.secondary,
      theme.colors.tertiary,
      theme.colors.error,
      theme.colors.primaryContainer,
    ];
    const hash = email.split("").reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);
    return colors[Math.abs(hash) % colors.length];
  };

  const avatarColor = email ? getAvatarColor(email) : theme.colors.primary;
  const initial = email?.charAt(0).toUpperCase() || "U";

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Avatar.Text
        size={size}
        label={initial}
        style={[styles.avatar, { backgroundColor: avatarColor }]}
        labelStyle={styles.label}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    elevation: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
});
