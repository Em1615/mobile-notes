import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const NoteCard = ({ note, onDelete }) => {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.text} numberOfLines={2}>{note.text}</Text>
      </View>
      <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(note.id)}>
        <Text style={styles.deleteButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: { flex: 1, marginRight: 10 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  text: { fontSize: 14, color: '#666' },
  deleteButton: {
    backgroundColor: '#ff6b6b',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default NoteCard;