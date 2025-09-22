import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface CustomCheckboxProps {
  status: "checked" | "unchecked";
  onPress: () => void;
}

export const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  status,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={[styles.checkbox, status === "checked" && styles.checked]}>
        {status === "checked" && (
          <View style={styles.checkmark}>
            <View style={styles.checkmarkLine1} />
            <View style={styles.checkmarkLine2} />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 3,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },
  checked: {
    backgroundColor: "#000000",
  },
  checkmark: {
    width: 12,
    height: 12,
    position: "relative",
  },
  checkmarkLine1: {
    position: "absolute",
    width: 2,
    height: 6,
    backgroundColor: "#ffffff",
    transform: [{ rotate: "45deg" }],
    top: 2,
    left: 4,
  },
  checkmarkLine2: {
    position: "absolute",
    width: 2,
    height: 8,
    backgroundColor: "#ffffff",
    transform: [{ rotate: "-45deg" }],
    top: 4,
    left: 2,
  },
});
