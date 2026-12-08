import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { router, useNavigation, usePreventRemove } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Calendar, Pencil, FileText, Trash2 } from 'lucide-react-native';

import Input from './Input';
import { updateTodos } from '../lib/storage';
import { calculateDDay } from '../lib/todoDate';
import { commonStyles, taskFormStyles, selectedPriorityStyles, colors, iconSizes } from '../styles';

const isValidDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);
  const target = new Date(year, month - 1, day);

  return target.getFullYear() === year && target.getMonth() === month - 1 && target.getDate() === day;
};

const getPriorityKey = (value) => {
  if (value === '높음') {
    return 'high';
  } else if (value === '낮음') {
    return 'low';
  }

  return 'normal';
};

export function TodoForm({ todo = null }) {
  const navigation = useNavigation();
  const [title, setTitle] = useState(todo?.title || '');
  const [memo, setMemo] = useState(todo?.memo || '');
  const [date, setDate] = useState(todo?.date || '');
  const [priority, setPriority] = useState(todo?.priority || '보통');
  const [isSaving, setIsSaving] = useState(false);
  const allowLeaving = usePreventRemove(isSaving);

  const goBack = () => {
    router.dismissTo('/');
  };

  const saveChanges = async (change) => {
    if (isSaving) {
      return;
    }

    setIsSaving(true);
    try {
      await updateTodos(change);
    } catch {
      Alert.alert('오류', '데이터를 저장하지 못했습니다.');
      return;
    } finally {
      setIsSaving(false);
    }

    if (navigation.isFocused()) {
      allowLeaving();
      goBack();
    }
  };

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('알림', '제목을 입력해주세요.');
      return;
    }

    if (!isValidDate(date)) {
      Alert.alert('알림', '날짜를 YYYY-MM-DD 형식으로 입력해주세요.');
      return;
    }

    const fields = { title: title.trim(), memo, date, priority, dDay: calculateDDay(date) };

    if (todo) {
      saveChanges((items) => items.map((item) => (item.id === todo.id ? { ...item, ...fields } : item)));
    } else {
      const newTodo = { id: Date.now(), ...fields, checked: false };
      saveChanges((items) => [...items, newTodo]);
    }
  };

  const deleteTodo = () => {
    Alert.alert('할 일 삭제', '정말 삭제하시겠습니까?', [
      {
        text: '취소',
        style: 'cancel',
      },
      {
        text: '삭제',
        style: 'destructive',
        onPress: () => saveChanges((items) => items.filter((item) => item.id !== todo.id)),
      },
    ]);
  };

  return (
    <SafeAreaView style={commonStyles.screen} edges={['top']}>
      <View style={taskFormStyles.header}>
        <View style={taskFormStyles.headerSide}>
          <TouchableOpacity style={taskFormStyles.backButton} onPress={goBack} disabled={isSaving}>
            <ChevronLeft size={iconSizes.back} color={colors.text} />
          </TouchableOpacity>
        </View>

        <Text style={taskFormStyles.headerTitle}>{todo ? '할 일 수정' : '할 일 추가'}</Text>

        <View style={taskFormStyles.headerSide}>
          <TouchableOpacity style={taskFormStyles.saveButton} onPress={handleSave} disabled={isSaving}>
            <Text style={taskFormStyles.saveLabel}>저장</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={taskFormStyles.fields}>
          <View style={taskFormStyles.field}>
            <Pencil size={iconSizes.field} color={colors.mutedText} />

            <View style={taskFormStyles.fieldText}>
              <Input placeholder="제목을 입력하세요" value={title} onChangeText={setTitle} required={true} onValidationError={(message) => Alert.alert('알림', message)} />
            </View>
          </View>

          <View style={taskFormStyles.field}>
            <Calendar size={iconSizes.field} color={colors.mutedText} />

            <View style={taskFormStyles.fieldText}>
              <Input placeholder="YYYY-MM-DD" value={date} onChangeText={setDate} />
            </View>
          </View>

          <View style={[taskFormStyles.field, taskFormStyles.memoField]}>
            <FileText size={iconSizes.field} color={colors.mutedText} />

            <View style={taskFormStyles.fieldText}>
              <Input placeholder="메모를 입력하세요" value={memo} onChangeText={setMemo} multiline={true} />
            </View>
          </View>

          <View style={taskFormStyles.priorityGroup}>
            <Text style={taskFormStyles.priorityLabel}>중요도</Text>

            <View style={taskFormStyles.priorityOptions}>
              {['높음', '보통', '낮음'].map((item) => (
                <TouchableOpacity key={item} style={[taskFormStyles.priorityOption, priority === item && selectedPriorityStyles[getPriorityKey(item)]]} onPress={() => setPriority(item)}>
                  <Text style={[taskFormStyles.priorityOptionLabel, priority === item && taskFormStyles.priorityOptionLabelSelected]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {todo && (
        <View style={taskFormStyles.deleteArea}>
          <TouchableOpacity style={taskFormStyles.deleteButton} onPress={deleteTodo} disabled={isSaving}>
            <Trash2 size={iconSizes.delete} color={colors.dangerIcon} />

            <Text style={taskFormStyles.deleteLabel}>삭제하기</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
