import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import NoteCard from '../NoteCard/NoteCard';

const NoteList = ({ notes, onDelete }) => {
  if (notes.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>У вас пока нет заметок. Нажмите "+", чтобы добавить.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={notes}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <NoteCard note={item} onDelete={onDelete} />}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: { paddingVertical: 8 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { textAlign: 'center', fontSize: 16, color: '#888' },
});

export default NoteList;