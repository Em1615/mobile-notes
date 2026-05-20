import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { loadNotes, saveNotes } from './src/services/storageService';
import NoteList from './src/components/NoteList/NoteList';
import NoteForm from './src/components/NoteForm/NoteForm';
import { generateId } from './src/utils/generateId';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // Загрузка заметок при запуске
  useEffect(() => {
    const fetchNotes = async () => {
      const loadedNotes = await loadNotes();
      setNotes(loadedNotes);
    };
    fetchNotes();
  }, []);

  // Сохранение при каждом изменении
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const handleAddNote = (newNote) => {
    const noteWithId = { ...newNote, id: generateId() };
    setNotes(prevNotes => [noteWithId, ...prevNotes]);
  };

  const handleDeleteNote = useCallback((id) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Мои заметки</Text>
          <TouchableOpacity style={styles.addButton} onPress={() => setIsModalVisible(true)}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
        <NoteList notes={notes} onDelete={handleDeleteNote} />
        <NoteForm
          visible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
          onSave={handleAddNote}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8f9fa' },
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  addButton: {
    backgroundColor: '#2196F3',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  addButtonText: { color: '#fff', fontSize: 28, fontWeight: 'bold', lineHeight: 32 },
});