import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, Alert } from 'react-native';

import { Plus, ChevronLeft, Calendar, Pencil, FileText, Trash2, ListTodo, Clock, CircleCheck } from 'lucide-react-native';

import Button from './src/components/Button';
import Input from './src/components/Input';
import List from './src/components/List';

import { saveTodos, loadTodos } from './src/lib/storage';

import { commonStyles, mainStyles, taskFormStyles, selectedPriorityStyles, colors, iconSizes, statusColors } from './src/styles';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [screen, setScreen] = useState('main');
  const [filter, setFilter] = useState('전체');

  const [title, setTitle] = useState('');
  const [memo, setMemo] = useState('');
  const [date, setDate] = useState('');
  const [priority, setPriority] = useState('보통');

  const [editId, setEditId] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadTodos();
        setTodos(data);
        setLoaded(true);
      } catch (error) {
        Alert.alert('오류', '데이터를 불러오지 못했습니다.');
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (loaded) {
      saveTodos(todos).catch(() => {
        Alert.alert('오류', '데이터를 저장하지 못했습니다.');
      });
    }
  }, [todos, loaded]);

  const today = new Date();

  const todayText = today.toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  const isValidDate = (value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const [year, month, day] = value.split('-').map(Number);
    const target = new Date(year, month - 1, day);

    return target.getFullYear() === year && target.getMonth() === month - 1 && target.getDate() === day;
  };

  const getRemainingDays = (targetDate) => {
    const now = new Date();
    const [year, month, day] = targetDate.split('-').map(Number);

    const start = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

    const end = Date.UTC(year, month - 1, day);

    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  };

  const calculateDDay = (targetDate) => {
    const days = getRemainingDays(targetDate);

    if (days === 0) {
      return 'D-day';
    } else if (days > 0) {
      return `D-${days}`;
    } else {
      return `D+${Math.abs(days)}`;
    }
  };

  const resetForm = () => {
    setTitle('');
    setMemo('');
    setDate('');
    setPriority('보통');
    setEditId(null);
  };

  const openAddScreen = () => {
    resetForm();
    setScreen('add');
  };

  const openEditScreen = (id) => {
    const todo = todos.find((item) => item.id === id);

    if (!todo) {
      return;
    }

    setTitle(todo.title);
    setMemo(todo.memo || '');
    setDate(todo.date);
    setPriority(todo.priority || '보통');
    setEditId(id);
    setScreen('edit');
  };

  const goBack = () => {
    resetForm();
    setScreen('main');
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

    if (screen === 'edit') {
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === editId
            ? {
                ...todo,
                title: title.trim(),
                memo,
                date,
                priority,
                dDay: calculateDDay(date),
              }
            : todo,
        ),
      );
    } else {
      const newTodo = {
        id: Date.now(),
        title: title.trim(),
        memo,
        date,
        priority,
        dDay: calculateDDay(date),
        checked: false,
      };

      setTodos((prevTodos) => [...prevTodos, newTodo]);
    }

    goBack();
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) => prevTodos.map((todo) => (todo.id === id ? { ...todo, checked: !todo.checked } : todo)));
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
        onPress: () => {
          setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== editId));

          goBack();
        },
      },
    ]);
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

  const getPriorityKey = (value) => {
    if (value === '높음') {
      return 'high';
    } else if (value === '낮음') {
      return 'low';
    }

    return 'normal';
  };

  if (screen === 'main') {
    return (
      <View style={[commonStyles.screen, { paddingTop: StatusBar.currentHeight }]}>
        <ScrollView contentContainerStyle={mainStyles.content}>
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

          <View style={mainStyles.taskList}>
            {activeTodos.length > 0 ? <List todos={activeTodos} onToggle={toggleTodo} onItemPress={openEditScreen} /> : <Text style={mainStyles.date}>등록된 할 일이 없습니다.</Text>}
          </View>

          {expiredTodos.length > 0 && (
            <View style={mainStyles.taskList}>
              <Text style={mainStyles.date}>기한 초과</Text>

              <List todos={expiredTodos} onToggle={toggleTodo} onItemPress={openEditScreen} />
            </View>
          )}
        </ScrollView>

        <TouchableOpacity style={mainStyles.addButton} onPress={openAddScreen} disabled={!loaded}>
          <Plus size={iconSizes.add} color={colors.onAccent} />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[commonStyles.screen, { paddingTop: StatusBar.currentHeight }]}>
      <View style={taskFormStyles.header}>
        <View style={taskFormStyles.headerSide}>
          <TouchableOpacity style={taskFormStyles.backButton} onPress={goBack}>
            <ChevronLeft size={iconSizes.back} color={colors.text} />
          </TouchableOpacity>
        </View>

        <Text style={taskFormStyles.headerTitle}>{screen === 'edit' ? '할 일 수정' : '할 일 추가'}</Text>

        <View style={taskFormStyles.headerSide}>
          <TouchableOpacity style={taskFormStyles.saveButton} onPress={handleSave}>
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

      {screen === 'edit' && (
        <View style={taskFormStyles.deleteArea}>
          <TouchableOpacity style={taskFormStyles.deleteButton} onPress={deleteTodo}>
            <Trash2 size={iconSizes.delete} color={colors.dangerIcon} />

            <Text style={taskFormStyles.deleteLabel}>삭제하기</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default App;
