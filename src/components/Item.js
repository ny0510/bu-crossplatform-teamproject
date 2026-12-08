import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Circle, CircleCheck } from 'lucide-react-native';
import { colors, iconSizes, mainStyles, taskPriorityStyles } from '../styles';

const Item = ({ todo, onToggle, onPress, disabled = false }) => {
  let priority = 'normal';

  if (todo.priority === '높음') {
    priority = 'high';
  } else if (todo.priority === '낮음') {
    priority = 'low';
  }

  const CheckboxIcon = todo.checked ? CircleCheck : Circle;

  return (
    <View style={[mainStyles.taskRow, taskPriorityStyles[priority]]}>
      <TouchableOpacity
        style={mainStyles.taskToggle}
        accessibilityRole="checkbox"
        accessibilityLabel={todo.title}
        aria-checked={Boolean(todo.checked)}
        disabled={disabled}
        onPress={() => onToggle(todo.id)}>
        <CheckboxIcon size={iconSizes.taskToggle} color={todo.checked ? colors.accent : colors.taskMeta} />
      </TouchableOpacity>

      <TouchableOpacity style={[mainStyles.taskInfo, todo.checked && mainStyles.taskContentCompleted]} disabled={disabled} onPress={() => onPress(todo.id)}>
        <Text style={[mainStyles.taskTitle, todo.checked && mainStyles.taskTitleCompleted]}>{todo.title}</Text>

        <View style={mainStyles.taskMetaRow}>
          <Text style={mainStyles.taskMeta}>{todo.date}</Text>
          <Text style={mainStyles.taskMeta}>{todo.dDay}</Text>
          <Text style={mainStyles.taskMeta}>{todo.priority || '보통'}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Item;
