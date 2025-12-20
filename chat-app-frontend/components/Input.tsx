import { View, Text, TextInput, StyleSheet } from "react-native";
import React, { useState } from "react";
import { InputProps } from "@/utils/types";
import { colors, radius, spacingX, spacingY } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";

const Input = (props: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        styles.container,
        props.containerStyle && props.containerStyle,
        isFocused && styles.primaryBorder,
        isFocused && styles.primaryBorder,
      ]}
    >
      {props.icon && props.icon}
      <TextInput
        style={[styles.Input, props.inputStyle]}
        placeholderTextColor={props.placeholderTextColor}
        ref={props.inputRef && props.inputRef}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    height: verticalScale(56),
    borderWidth: 1,
    borderColor: colors.neutral200,
    borderRadius: radius._50,
    paddingHorizontal: spacingX._15,
    paddingVertical: spacingY._5,
  },
  Input: {
    flex: 1,
    color: colors.neutral900,
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
  },
  primaryBorder: {
    borderColor: colors.primary,
  },
});
