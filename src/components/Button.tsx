import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps, ViewStyle, TextStyle } from 'react-native';
import { theme } from '../theme';

export type ButtonProps = TouchableOpacityProps & {
  title: string;
  variant?: 'primary' | 'secondary';
};

export const Button: React.FC<ButtonProps & { containerStyle?: ViewStyle; textStyle?: TextStyle }> = ({
  title,
  variant = 'primary',
  style,
  containerStyle,
  textStyle,
  ...props
}) => {
  const backgroundColor = variant === 'secondary' ? theme.colors.secondary : theme.colors.primary;
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.button, { backgroundColor }, containerStyle, style]}
      {...props}
    >
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 64,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  text: {
    color: theme.colors.onPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Button;
