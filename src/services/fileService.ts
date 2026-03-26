import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';

export const pickAndReadFile = async () => {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      type: 'text/plain',
      copyToCacheDirectory: true,
    });

    if (result.canceled) return null;
    
    const file = result.assets[0];

    if (file.name.toLowerCase().endsWith('.txt') || file.mimeType === 'text/plain') {
      
    
      const textContent = await FileSystem.readAsStringAsync(file.uri);
      
      if (!textContent || textContent.trim().length === 0) {
        throw new Error("File is empty");
      }

      return {
        name: file.name,
        content: textContent
      };
    } else {
      throw new Error("Invalid file type. Please select a .txt file.");
    }

  } catch (error) {
    console.error("File Reading Error:", error);
    return null;
  }
};