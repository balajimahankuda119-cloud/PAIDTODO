import { StyleSheet } from 'react-native';
import { theme } from '../theme';

export const styles = StyleSheet.create({
  container: { flex: 1, width: '100%' },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#f2f2f7',
    padding: 10,
    borderRadius: 12,
  },

  input: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    marginRight: 8,
  },

  addButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },

  addButtonText: {
    color: theme.colors.onPrimary,
    fontWeight: '600',
  },

  headerControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  clearButton: {
    marginLeft: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#fff',
  },

  clearButtonText: {
    color: '#cc3b3b',
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 1,
  },

 cardHeaderRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
},



  completed: {
    textDecorationLine: 'line-through',
    color: '#888',
  },

 iconButton: {
  marginLeft: 8,
  paddingHorizontal: 8,
  paddingVertical: 6,
  borderRadius: 8,
},

  iconText: {
    color: theme.colors.primary,
    fontWeight: '600',
    fontSize: 16,
  },

  deleteText: {
    color: '#cc3b3b',
  },

  editInput: {
  flex: 1,
  backgroundColor: '#fff',
  borderRadius: 8,
  paddingHorizontal: 10,
},
  dateTop: {
    fontSize: 12,
    color: '#7a7a7a',
    marginLeft: 12,
  },

  empty: {
    textAlign: 'center',
    color: '#666',
    padding: 16,
  },
  titleContainer: {
  flex: 1,              
  marginRight: 8,
},
actionsContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  flexShrink: 0,        
},
cardBody: {
  paddingBottom: 8,
},

itemText: {
  fontSize: 16,
  color: '#111',
  lineHeight: 22,
},

dateText: {
  fontSize: 12,
  color: '#7a7a7a',
  marginTop: 6,
},

cardFooter: {
  flexDirection: 'row',
  justifyContent: 'flex-end',
  borderTopWidth: 1,
  borderTopColor: '#eee',
  paddingTop: 8,
  marginTop: 8,
},

footerButton: {
  marginLeft: 16,
},

footerButtonText: {
  fontSize: 15,
  fontWeight: '600',
  color: theme.colors.primary,
},

});
