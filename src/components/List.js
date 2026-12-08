import React from 'react';
import { View } from 'react-native';
import Item from './Item';

const List = ({ todos, onToggle, onItemPress, disabled = false }) => (
  <View>
    {todos.map(todo => (
      <Item
        key={todo.id}
        todo={todo}
        onToggle={onToggle}
        onPress={onItemPress}
        disabled={disabled}
      />
    ))}
  </View>
);

export default List;
