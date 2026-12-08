import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Button from './Button';

const Item = ({ todo, onToggle, onPress }) => (
  <View>
    <Button
      title={todo.checked ? '☑' : '☐'}
      onPress={() => onToggle(todo.id)}
    />
    <TouchableOpacity onPress={() => onPress(todo.id)}>
      <Text>{todo.checked ? `${todo.title} (완료)` : todo.title}</Text>
      <Text>{todo.date}</Text>
      <Text>{todo.dDay}</Text>
      <Text>{todo.priority || '보통'}</Text>
    </TouchableOpacity>
  </View>
);

export default Item;
