import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TodoList } from '../components';



export const HomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.container, { paddingTop: Math.max(16, insets.top + 8) }]}>
      <View style={styles.headerWrap}>
        <Text style={styles.title}>Tasks</Text>
      </View>
      <TodoList />
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f8',
    padding: 20,
    alignItems: 'stretch',
  },
  headerWrap: {
    width: '100%',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    color: '#111',
    fontWeight: '700',
    textTransform: 'none',
    marginBottom: 6,
  },
});

export default HomeScreen;
