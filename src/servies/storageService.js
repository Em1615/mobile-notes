import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';

export const saveNotes = async (notes) => {
  try {
    const jsonValue = JSON.stringify(notes);
    await AsyncStorage.setItem(STORAGE_KEYS.NOTES, jsonValue);
  } catch (e) {
    console.error('Failed to save notes.', e);
  }
};

export const loadNotes = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.NOTES);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Failed to load notes.', e);
    return [];
  }
};
