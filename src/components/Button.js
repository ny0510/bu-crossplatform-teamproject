import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

const Button = ({ title, onPress, disabled = false }) => (
  <TouchableOpacity onPress={onPress} disabled={disabled}>
    <Text>{title}</Text>
  </TouchableOpacity>
);

export default Button;
