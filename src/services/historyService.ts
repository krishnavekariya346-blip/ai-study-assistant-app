import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = '@study_ai_history_v1';

export interface SummaryRecord {
  id?: string; // Optional so we can save without it
  date: string;
  fileName: string;
  summary: string;
}

export const saveToHistory = async (record: Omit<SummaryRecord, 'id'>) => {
  try {
    const existingData = await AsyncStorage.getItem(HISTORY_KEY);
    const history: SummaryRecord[] = existingData ? JSON.parse(existingData) : [];

    const newRecord: SummaryRecord = {
      ...record,
      id: Date.now().toString(), // Service handles ID generation
    };

    const updatedHistory = [newRecord, ...history].slice(0, 20);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error("Error saving to history:", error);
  }
};

export const getHistory = async (): Promise<SummaryRecord[]> => {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

export const clearHistory = async () => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error("Error clearing history:", error);
  }
};