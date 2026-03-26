import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface FilePickerUIProps {
  onPick: () => void;
  fileName: string | null;
  onExtract: () => void;
}

export const FilePickerUI: React.FC<FilePickerUIProps> = ({ onPick, fileName, onExtract }) => {
  return (
    <View style={styles.container}>
      <View style={styles.badgeRow}>
        <View style={styles.badge}>
          <MaterialIcons name="auto-awesome" size={14} color="#2563EB" />
          <Text style={styles.badgeText}>AI Study Tool</Text>
        </View>
      </View>

      <Text style={styles.title}>Ready to Study?</Text>
      <Text style={styles.subtitle}>
        Upload your .txt notes and get a clean AI-powered academic breakdown in seconds.
      </Text>
      
      <TouchableOpacity 
        activeOpacity={0.85}
        style={[styles.uploadArea, fileName ? styles.uploadAreaSuccess : null]} 
        onPress={onPick}
      >
        <View style={[styles.iconCircle, fileName ? styles.iconCircleSuccess : styles.iconCircleDefault]}>
          <MaterialIcons 
            name={fileName ? "check-circle" : "file-upload"} 
            size={38} 
            color={fileName ? "#15803D" : "#2563EB"} 
          />
        </View>
        
        <Text style={[styles.uploadText, fileName ? styles.uploadTextSuccess : null]} numberOfLines={1}>
          {fileName ? fileName : "Tap to select .txt file"}
        </Text>
        
        <Text style={styles.subtext}>
          {fileName ? "Your file is ready for AI analysis" : "Only plain text (.txt) files are supported"}
        </Text>

        {!fileName && (
          <View style={styles.uploadHintBox}>
            <MaterialIcons name="touch-app" size={16} color="#6B7280" />
            <Text style={styles.uploadHintText}>Tap here to browse files</Text>
          </View>
        )}
      </TouchableOpacity>

      {fileName && (
        <TouchableOpacity style={styles.extractButton} onPress={onExtract} activeOpacity={0.85}>
          <MaterialIcons name="analytics" size={22} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.extractButtonText}>Step 1: Analyze Content</Text>
        </TouchableOpacity>
      )}
      
      <View style={styles.infoBox}>
        <View style={styles.infoIconWrap}>
          <MaterialIcons name="auto-awesome" size={18} color="#4B5563" />
        </View>
        <Text style={styles.infoText}>
          Powered by Gemini 3 Flash AI for fast, accurate, and student-friendly summaries.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 4,
    paddingTop: 6,
  },

  badgeRow: {
    width: '100%',
    marginBottom: 14,
  },

  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563EB',
    marginLeft: 6,
  },

  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#111827',
    marginBottom: 10,
    letterSpacing: -0.5,
  },

  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginBottom: 30,
    lineHeight: 23,
    maxWidth: '96%',
  },

  uploadArea: {
    width: '100%',
    minHeight: 250,
    borderWidth: 1.5,
    borderColor: '#D6DCE8',
    borderStyle: 'dashed',
    borderRadius: 28,
    backgroundColor: '#F8FAFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 24,
    paddingVertical: 28,
  },

  uploadAreaSuccess: {
    borderColor: '#BBF7D0',
    backgroundColor: '#F0FDF4',
    borderStyle: 'solid',
    borderWidth: 1.5,
  },

  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  iconCircleDefault: {
    backgroundColor: '#EAF2FF',
  },

  iconCircleSuccess: {
    backgroundColor: '#DCFCE7',
  },

  uploadText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    paddingHorizontal: 16,
    maxWidth: '100%',
  },

  uploadTextSuccess: {
    color: '#166534',
  },

  subtext: {
    fontSize: 13.5,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },

  uploadHintBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  uploadHintText: {
    fontSize: 12.5,
    color: '#6B7280',
    fontWeight: '600',
    marginLeft: 6,
  },

  extractButton: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 26,
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 5,
  },

  extractButtonText: {
    color: '#fff',
    fontSize: 15.5,
    fontWeight: '800',
  },

  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 18,
    alignItems: 'flex-start',
    width: '100%',
    borderWidth: 1,
    borderColor: '#EEF2F7',
  },

  infoIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EEF2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  infoText: {
    fontSize: 13,
    color: '#4B5563',
    flex: 1,
    lineHeight: 20,
    fontWeight: '500',
  },
});