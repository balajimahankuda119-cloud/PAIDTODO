import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';

export type Todo = {
  id: string;
  title: string;
  completed?: boolean;
  createdAt: string;
};

type TodosState = {
  todos: Todo[];
};

const initialState: TodosState = {
  todos: [],
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action: PayloadAction<Todo>) {
        state.todos.unshift(action.payload);
      },
      prepare(title: string) {
        return {
          payload: {
            id: nanoid(),
            title,
            completed: false,
            createdAt: new Date().toISOString(),
          } as Todo,
        };
      },
    },
    updateTodo(state, action: PayloadAction<{ id: string; title?: string; completed?: boolean }>) {
      const { id, title, completed } = action.payload;
      const t = state.todos.find((x) => x.id === id);
      if (t) {
        if (title !== undefined) t.title = title;
        if (completed !== undefined) t.completed = completed;
      }
    },
    deleteTodo(state, action: PayloadAction<string>) {
      state.todos = state.todos.filter((t) => t.id !== action.payload);
    },
    toggleTodo(state, action: PayloadAction<string>) {
      const t = state.todos.find((x) => x.id === action.payload);
      if (t) t.completed = !t.completed;
    },
      clearAll(state) {
        state.todos = [];
      },
  },
});

  export const { addTodo, updateTodo, deleteTodo, toggleTodo, clearAll } = todosSlice.actions;

export default todosSlice.reducer;
