import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  addTodo,
  updateTodo,
  deleteTodo,
  clearAll,
  Todo,
} from '../store/todosSlice';
import { RootState, persistor } from '../store';
import { styles } from './TodoList.styles';
import { withAuth } from '../utils/withAuth';

const formatDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString() : '';

const TodoItem: React.FC<{ item: Todo }> = ({ item }) => {
  const dispatch = useAppDispatch();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(item.title);

  return (
    <View style={styles.card}>
      {/* BODY */}
      <View style={styles.cardBody}>
        {editing ? (
          <TextInput
            value={text}
            onChangeText={setText}
            style={[styles.input, styles.editInput]}
            multiline
          />
        ) : (
          <Text
            style={[styles.itemText, item.completed && styles.completed]}
          >
            {item.title}
          </Text>
        )}

        <Text style={styles.dateText}>
          {formatDate(item.createdAt)}
        </Text>
      </View>

      {/* FOOTER */}
      <View style={styles.cardFooter}>
        {editing ? (
          <>
            <TouchableOpacity
              onPress={() =>
                withAuth(() => {
                  dispatch(updateTodo({ id: item.id, title: text }));
                  setEditing(false);
                }, 'Authenticate to edit task')
              }
              style={styles.footerButton}
            >
              <Text style={styles.footerButtonText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setText(item.title);
                setEditing(false);
              }}
              style={styles.footerButton}
            >
              <Text style={styles.footerButtonText}>Cancel</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity
              onPress={() => setEditing(true)}
              style={styles.footerButton}
            >
              <Text style={styles.footerButtonText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                Alert.alert('Delete task', 'Are you sure?', [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () =>
                      withAuth(
                        () => dispatch(deleteTodo(item.id)),
                        'Authenticate to delete task'
                      ),
                  },
                ])
              }
              style={styles.footerButton}
            >
              <Text style={[styles.footerButtonText, styles.deleteText]}>
                Delete
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};


export const TodoList: React.FC = () => {
  const todos = useAppSelector((s: RootState) => s.todos.todos);
  const dispatch = useAppDispatch();
  const [text, setText] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.cardHeader}>
        <TextInput
          placeholder="Add a new task"
          value={text}
          onChangeText={setText}
          style={styles.input}
        />

        <View style={styles.headerControls}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => {
                // ✅ Validation FIRST
                if (!text.trim()) {
                Alert.alert(
                    'Please enter a task to add.'
                );
                return;
                }

                // after validation passes authentication will be called.
                withAuth(
                () => {
                    dispatch(addTodo(text.trim()));
                    setText('');
                },
                'Authenticate to add task'
                );
            }}
            >
            <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>



            <TouchableOpacity
                style={styles.clearButton}
                onPress={() =>
                    withAuth(async () => {
                    dispatch(clearAll());
                    await persistor.purge();
                    }, 'Authenticate to clear all tasks')
                }
                >
                <Text style={styles.clearButtonText}>Delete All Task</Text>
                </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={todos}
        keyExtractor={i => i.id}
        renderItem={({ item }) => <TodoItem item={item} />}
        ListEmptyComponent={<Text style={styles.empty}>No tasks</Text>}
      />
    </View>
  );
};

export default TodoList;
