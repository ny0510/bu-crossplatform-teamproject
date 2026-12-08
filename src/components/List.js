import React from 'react';
import { ScrollView } from 'react-native';
import Item from './Item';

const List = ({ todos, onToggle, onItemPress }) => (
  <ScrollView>
    {todos.map(todo => (
      <Item
        key={todo.id}
        todo={todo}
        onToggle={onToggle}
        onPress={onItemPress}
      />
    ))}
  </ScrollView>
);

export default List;
