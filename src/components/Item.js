import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Button from './Button';
import { mainStyles, taskPriorityStyles } from '../styles';

const Item = ({ todo, onToggle, onPress }) => {
  let priority = 'normal';

  if (todo.priority === '높음') {
    priority = 'high';
  } else if (todo.priority === '낮음') {
    priority = 'low';
  }

  return (
    <View style={[
      mainStyles.taskRow,
      taskPriorityStyles[priority]
    ]}>
      <View style={mainStyles.taskToggle}>
        <Button
          title={todo.checked ? '☑' : '☐'}
          onPress={() => onToggle(todo.id)}
        />
      </View>

      <TouchableOpacity
        style={[
          mainStyles.taskInfo,
          todo.checked && mainStyles.taskContentCompleted
        ]}
        onPress={() => onPress(todo.id)}
      >
        <Text style={[
          mainStyles.taskTitle,
          todo.checked && mainStyles.taskTitleCompleted
        ]}>
          {todo.checked ? `${todo.title} (완료)` : todo.title}
        </Text>

        <View style={mainStyles.taskMetaRow}>
          <Text style={mainStyles.taskMeta}>{todo.date}</Text>
          <Text style={mainStyles.taskMeta}>{todo.dDay}</Text>
          <Text style={mainStyles.taskMeta}>
            {todo.priority || '보통'}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Item;