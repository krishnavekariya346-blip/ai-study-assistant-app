import { MaterialIcons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { summarizeText } from '../../src/api/openai';
import { LoadingOverlay } from '../../src/components/LoadingOverlay';
import { saveToHistory } from '../../src/services/historyService';

export default function HomeScreen() {
  const [file, setFile] = useState<any>(null);
  const [extractedText, setExtractedText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePickAndExtract = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: 'text/plain' });
      if (!result.canceled) {
        setLoading(true);
        const selectedFile = result.assets[0];

        if (!selectedFile.name.toLowerCase().endsWith('.txt')) {
          Alert.alert("Invalid File", "Please select a .txt file.");
          setLoading(false);
          return;
        }

        setFile(selectedFile);
        const response = await fetch(selectedFile.uri);
        const text = await response.text();

        if (!text || text.trim().length === 0) {
          Alert.alert("Empty File", "Selected file has no content.");
          return;
        }
        setExtractedText(text);
      }
    } catch (err) {
      Alert.alert("Error", "Failed to read file.");
    } finally {
      setLoading(false);
    }
  };

  let lastRequestTime = 0;

  const handleSummarize = async () => {
    const now = Date.now();

    if (now - lastRequestTime < 60000) {
      Alert.alert("Wait", "Please wait 1 minute before next request.");
      return;
    }

    lastRequestTime = now;

    if (!extractedText) return;

    setLoading(true);

    try {
      const aiResponse = await summarizeText(extractedText);
      setSummary(aiResponse);

      await saveToHistory({
        fileName: file?.name || "Untitled Notes",
        summary: aiResponse,
        date: new Date().toISOString(),
      });

    } catch (err) {
      Alert.alert("AI Error", "Failed to generate summary.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setExtractedText('');
    setSummary('');
  };

  const renderFormattedSummary = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return (
      <Text style={styles.summaryBody}>
        {parts.map((part, i) => (
          part.startsWith('**') && part.endsWith('**')
            ? <Text key={i} style={styles.boldText}>{part.replace(/\*\*/g, '')}</Text>
            : part
        ))}
      </Text>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" />
      <LoadingOverlay visible={loading} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerSection}>
          <View style={styles.headerBadge}>
            <MaterialIcons name="auto-awesome" size={16} color="#2563EB" />
            <Text style={styles.headerBadgeText}>AI Powered</Text>
          </View>

          <Text style={styles.mainTitle}>Study Assistant</Text>
          <Text style={styles.tagline}>
            Upload your notes and get clean AI-powered study summaries instantly.
          </Text>
        </View>

        {!extractedText && (
          <View style={styles.card}>
            <TouchableOpacity style={styles.uploadBox} onPress={handlePickAndExtract} activeOpacity={0.85}>
              <View style={styles.uploadIconWrapper}>
                <MaterialIcons name="cloud-upload" size={42} color="#2563EB" />
              </View>
              <Text style={styles.uploadTitle}>Upload .txt Notes</Text>
              <Text style={styles.uploadSubtitle}>
                Select your text notes to extract and analyze with AI
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {extractedText !== '' && summary === '' && (
          <View style={styles.card}>
            <View style={styles.fileHeaderRow}>
              <View style={styles.fileIconBox}>
                <MaterialIcons name="description" size={22} color="#2563EB" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.stepLabel}>UPLOADED FILE</Text>
                <Text style={styles.fileNameText} numberOfLines={1}>
                  {file?.name}
                </Text>
              </View>
            </View>

            <View style={styles.previewCard}>
              <Text style={styles.previewHeading}>Preview</Text>
              <ScrollView style={styles.previewArea} nestedScrollEnabled showsVerticalScrollIndicator={false}>
                <Text style={styles.previewText}>{extractedText}</Text>
              </ScrollView>
            </View>

            <TouchableOpacity
              style={[styles.summarizeBtn, loading && { opacity: 0.7 }]}
              onPress={handleSummarize}
              disabled={loading}
              activeOpacity={0.85}
            >
              <MaterialIcons name="auto-awesome" size={20} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.btnText}>Analyze with AI</Text>
            </TouchableOpacity>
          </View>
        )}

        {summary !== '' && (
          <View style={[styles.card, styles.paperCard]}>
            <View style={styles.row}>
              <View>
                <Text style={styles.stepLabel}>STUDY NOTES</Text>
                <Text style={styles.summaryTitle}>AI Summary</Text>
              </View>

              <TouchableOpacity style={styles.shareBtn} onPress={() => Share.share({ message: summary })} activeOpacity={0.8}>
                <MaterialIcons name="share" size={20} color="#2563EB" />
              </TouchableOpacity>
            </View>

            <View style={styles.summaryContainer}>
              {renderFormattedSummary(summary)}
            </View>

            <TouchableOpacity style={styles.resetBtnPrimary} onPress={handleReset} activeOpacity={0.85}>
              <MaterialIcons name="refresh" size={18} color="#FFF" style={{ marginRight: 8 }} />
              <Text style={styles.resetBtnText}>New Session</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F6F8FC',
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 32,
  },

  headerSection: {
    marginBottom: 28,
  },

  headerBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 14,
  },

  headerBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563EB',
    marginLeft: 6,
  },

  mainTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1E3A5F',
    letterSpacing: -0.6,
  },

  tagline: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 8,
    lineHeight: 22,
    maxWidth: '95%',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 22,
    marginBottom: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 4,
  },

  paperCard: {
    backgroundColor: '#FFFDF8',
    borderWidth: 1,
    borderColor: '#EAE7D6',
  },

  uploadBox: {
    minHeight: 260,
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'dashed',
    borderWidth: 1.5,
    borderColor: '#BFD3F6',
    borderRadius: 24,
    backgroundColor: '#F8FBFF',
    paddingHorizontal: 24,
  },

  uploadIconWrapper: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  uploadTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E3A5F',
    marginBottom: 8,
  },

  uploadSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
  },

  fileHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  fileIconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#EDF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  stepLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 4,
  },

  fileNameText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },

  previewCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 16,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  previewHeading: {
    fontSize: 14,
    fontWeight: '800',
    color: '#334155',
    marginBottom: 12,
  },

  previewArea: {
    maxHeight: 220,
  },

  previewText: {
    color: '#475569',
    fontSize: 14.5,
    lineHeight: 24,
  },

  summarizeBtn: {
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    paddingVertical: 18,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 4,
  },

  btnText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 15,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  shareBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EEF4FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  summaryTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E3A5F',
    marginTop: 2,
  },

  summaryContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EAE7D6',
  },

  summaryBody: {
    fontSize: 16,
    lineHeight: 28,
    color: '#334155',
  },

  boldText: {
    fontWeight: '700',
    color: '#1E293B',
  },

  resetBtnPrimary: {
    marginTop: 22,
    backgroundColor: '#0F172A',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },

  resetBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
  }
});