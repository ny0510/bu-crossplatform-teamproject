import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { Redirect, useLocalSearchParams } from 'expo-router';
import { TodoForm } from '../components/TodoForm';
import { loadTodos } from '../lib/storage';

export default function EditScreen() {
  const { id } = useLocalSearchParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;

    const loadTodo = async () => {
      try {
        const todos = await loadTodos();
        if (active) {
          setResult({ id, todo: todos.find((item) => String(item.id) === id) });
        }
      } catch {
        if (active) {
          Alert.alert('오류', '데이터를 불러오지 못했습니다.');
          setResult({ id, todo: null });
        }
      }
    };

    loadTodo();
    return () => {
      active = false;
    };
  }, [id]);

  if (!result || result.id !== id) {
    return null;
  }

  const { todo } = result;

  if (!todo) {
    return <Redirect href="/" />;
  }

  return <TodoForm key={todo.id} todo={todo} />;
}
