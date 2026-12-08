import React from 'react';
import { TextInput } from 'react-native';

const Input = ({
  placeholder,
  value,
  onChangeText,
  onSubmitEditing = () => {},
  onBlur = () => {},
  required = false,
  onValidationError = () => {},
  multiline = false,
}) => {
  const _handleSubmit = () => {
    if (required && !value.trim()) {
      onValidationError('내용을 입력해주세요.');
      return;
    }
    onSubmitEditing(value);
  };

  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={_handleSubmit}
      onBlur={onBlur}
      maxLength={50}
      multiline={multiline}
      autoCapitalize="none"
      autoCorrect={false}
      returnKeyType="done"
    />
  );
};

export default Input;
