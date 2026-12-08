import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, ListTodo, Clock, CircleCheck } from 'lucide-react-native';

import List from '../components/List';
import { loadTodos, updateTodos } from '../lib/storage';
import { calculateDDay, getRemainingDays } from '../lib/todoDate';
import { commonStyles, mainStyles, colors, iconSizes, statusColors } from '../styles';

export default function MainScreen() {
  const [todos, setTodos] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [filter, setFilter] = useState('전체');
  const canChangeTodos = loaded && !isSaving;

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setLoaded(false);

      const loadList = async () => {
        try {
          const savedTodos = await loadTodos();
          if (active) {
            setTodos(savedTodos);
            setLoaded(true);
          }
        } catch {
          if (active) {
            Alert.alert('오류', '데이터를 불러오지 못했습니다.');
          }
        }
      };

      loadList();
      return () => {
        active = false;
      };
    }, []),
  );

  const today = new Date();
  const todayText = today.toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  const openEditScreen = (id) => {
    router.push({ pathname: '/edit', params: { id: String(id) } });
  };

  const toggleTodo = async (id) => {
    if (!canChangeTodos) {
      return;
    }

    setIsSaving(true);
    try {
      const nextTodos = await updateTodos((items) =>
        items.map((todo) => (todo.id === id ? { ...todo, checked: !todo.checked } : todo)),
      );
      setTodos(nextTodos);
    } catch {
      Alert.alert('오류', '데이터를 저장하지 못했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const totalCount = todos.length;
  const progressCount = todos.filter((todo) => !todo.checked).length;
  const completedCount = todos.filter((todo) => todo.checked).length;

  const filteredTodos = todos.filter((todo) => {
    if (filter === '진행 중') {
      return !todo.checked;
    } else if (filter === '완료') {
      return todo.checked;
    }

    return true;
  });

  const updatedTodos = filteredTodos.map((todo) => ({
    ...todo,
    dDay: calculateDDay(todo.date),
  }));

  const activeTodos = updatedTodos.filter((todo) => todo.checked || getRemainingDays(todo.date) >= 0);
  const expiredTodos = updatedTodos.filter((todo) => !todo.checked && getRemainingDays(todo.date) < 0);

  return (
    <SafeAreaView style={commonStyles.screen} edges={['top']}>
      <View style={mainStyles.content}>
        <View style={mainStyles.heading}>
          <Text style={mainStyles.date}>{todayText}</Text>

          <Text style={mainStyles.title}>나의 할 일</Text>
        </View>

        <View style={mainStyles.summaryRow}>
          <View style={[mainStyles.summaryCard, mainStyles.summaryAll]}>
            <ListTodo style={mainStyles.summaryIcon} size={iconSizes.summary} color={statusColors.all.icon} />

            <Text style={mainStyles.summaryLabel}>전체</Text>

            <Text style={mainStyles.summaryCount}>{totalCount}</Text>
          </View>

          <View style={[mainStyles.summaryCard, mainStyles.summaryInProgress]}>
            <Clock style={mainStyles.summaryIcon} size={iconSizes.summary} color={statusColors.inProgress.icon} />

            <Text style={mainStyles.summaryLabel}>진행 중</Text>

            <Text style={mainStyles.summaryCount}>{progressCount}</Text>
          </View>

          <View style={[mainStyles.summaryCard, mainStyles.summaryCompleted]}>
            <CircleCheck style={mainStyles.summaryIcon} size={iconSizes.summary} color={statusColors.completed.icon} />

            <Text style={mainStyles.summaryLabel}>완료</Text>

            <Text style={mainStyles.summaryCount}>{completedCount}</Text>
          </View>
        </View>

        <View style={mainStyles.filter}>
          <View style={mainStyles.filterTrack} />

          {['전체', '진행 중', '완료'].map((item) => (
            <TouchableOpacity key={item} style={[mainStyles.filterTab, filter === item && mainStyles.filterTabSelected]} onPress={() => setFilter(item)}>
              <Text style={[mainStyles.filterLabel, filter === item && mainStyles.filterLabelSelected]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView contentContainerStyle={mainStyles.taskLists}>
          <View style={mainStyles.taskList}>
            {activeTodos.length > 0 ? <List todos={activeTodos} onToggle={toggleTodo} onItemPress={openEditScreen} disabled={!canChangeTodos} /> : <Text style={mainStyles.date}>등록된 할 일이 없습니다.</Text>}
          </View>

          {expiredTodos.length > 0 && (
            <View style={mainStyles.taskList}>
              <Text style={mainStyles.date}>기한 초과</Text>

              <List todos={expiredTodos} onToggle={toggleTodo} onItemPress={openEditScreen} disabled={!canChangeTodos} />
            </View>
          )}
        </ScrollView>
      </View>

      <TouchableOpacity style={mainStyles.addButton} onPress={() => router.push('/add')} disabled={!canChangeTodos}>
        <Plus size={iconSizes.add} color={colors.onAccent} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
