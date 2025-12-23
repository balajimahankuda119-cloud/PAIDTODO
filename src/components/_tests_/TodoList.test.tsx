import React from 'react';
import { Alert } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import TodoList from '../TodoList';
import {
  addTodo,
  updateTodo,
  deleteTodo,
  clearAll,
} from '../../store/todosSlice';

// ---------- MOCK withAuth ----------
jest.mock('../../utils/withAuth', () => ({
  withAuth: jest.fn((cb: Function) => cb()),
}));

// ---------- MOCK Redux hooks ----------
const mockUseAppSelector = jest.fn();

jest.mock('../../store/hooks', () => {
  const dispatchMock = jest.fn();

  return {
    useAppDispatch: () => dispatchMock,
    useAppSelector: (selector: any) =>
      mockUseAppSelector(selector),
    __dispatchMock: dispatchMock, // 👈 expose for assertions
  };
});

// ---------- MOCK persistor ----------
jest.mock('../../store', () => ({
  persistor: {
    purge: jest.fn(),
  },
}));

// ---------- MOCK Alert ----------
jest.spyOn(Alert, 'alert');

// ---------- TEST DATA ----------
const mockTodos = [
  {
    id: '1',
    title: 'Test task',
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

// ---------- TESTS ----------
describe('TodoList', () => {
  let dispatchMock: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    dispatchMock =
      require('../../store/hooks').__dispatchMock;
  });

  it('renders empty state when no todos', () => {
    mockUseAppSelector.mockReturnValueOnce([]);

    const { getByText } = render(<TodoList />);

    expect(getByText('No tasks')).toBeTruthy();
  });

  it('shows validation alert when Add clicked with empty input', () => {
    mockUseAppSelector.mockReturnValueOnce([]);

    const { getByText } = render(<TodoList />);

    fireEvent.press(getByText('Add'));

    expect(Alert.alert).toHaveBeenCalledWith(
      'Please enter a task to add.'
    );
    expect(dispatchMock).not.toHaveBeenCalled();
  });

  it('dispatches addTodo when valid text is added', () => {
    mockUseAppSelector.mockReturnValueOnce([]);

    const { getByPlaceholderText, getByText } = render(<TodoList />);

    fireEvent.changeText(
      getByPlaceholderText('Add a new task'),
      'New task'
    );

    fireEvent.press(getByText('Add'));

    expect(dispatchMock).toHaveBeenCalledWith(
      addTodo('New task')
    );
  });

  it('renders existing todo item', () => {
    mockUseAppSelector.mockReturnValueOnce(mockTodos);

    const { getByText } = render(<TodoList />);

    expect(getByText('Test task')).toBeTruthy();
    expect(getByText('Edit')).toBeTruthy();
    expect(getByText('Delete')).toBeTruthy();
  });

  it('allows editing a task and dispatches updateTodo', () => {
    mockUseAppSelector.mockReturnValueOnce(mockTodos);

    const { getByText, getByDisplayValue } = render(<TodoList />);

    fireEvent.press(getByText('Edit'));
    fireEvent.changeText(
      getByDisplayValue('Test task'),
      'Updated task'
    );
    fireEvent.press(getByText('Save'));

    expect(dispatchMock).toHaveBeenCalledWith(
      updateTodo({ id: '1', title: 'Updated task' })
    );
  });

  it('shows delete confirmation and dispatches deleteTodo', () => {
    mockUseAppSelector.mockReturnValueOnce(mockTodos);

    (Alert.alert as jest.Mock).mockImplementation(
      (_t, _m, buttons) => {
        buttons?.[1].onPress();
      }
    );

    const { getByText } = render(<TodoList />);

    fireEvent.press(getByText('Delete'));

    expect(dispatchMock).toHaveBeenCalledWith(
      deleteTodo('1')
    );
  });

  it('dispatches clearAll on Delete All Task', () => {
    mockUseAppSelector.mockReturnValueOnce(mockTodos);

    const { getByText } = render(<TodoList />);

    fireEvent.press(getByText('Delete All Task'));

    expect(dispatchMock).toHaveBeenCalledWith(clearAll());
  });
});
