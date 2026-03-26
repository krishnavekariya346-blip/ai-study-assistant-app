import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import {
  clearHistory,
  getHistory,
  SummaryRecord
} from '../../src/services/historyService';

export default function HistoryScreen() {
  const [history, setHistory] = useState<SummaryRecord[]>([]);
  const [selectedItem, setSelectedItem] = useState<SummaryRecord | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);

  const loadData = async () => {
    const data = await getHistory();
    setHistory(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleClearAll = async () => {
    import('react-native').then(({ Alert }) => {
      Alert.alert(
        "Clear All History",
        "This will permanently delete all saved summaries. Continue?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete Everything",
            style: "destructive",
            onPress: async () => {
              await clearHistory();
              setHistory([]);
              await loadData();

              Alert.alert("Deleted", "History has been cleared.");
            }
          }
        ]
      );
    });
  };

  const handleCardPress = (item: SummaryRecord) => {
    setSelectedItem(item);
    setDetailVisible(true);
  };

  const renderFormattedSnippet = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);

    return (
      <Text numberOfLines={3} style={styles.summarySnippet}>
        {parts.map((part, index) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <Text key={index} style={styles.boldText}>
                {part.replace(/\*\*/g, '')}
              </Text>
            );
          }
          return part;
        })}
      </Text>
    );
  };

  const renderFormattedFullText = (text: string) => {
    return text.split('\n').map((line, lineIndex) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);

      return (
        <Text key={lineIndex} style={styles.fullSummaryText}>
          {parts.map((part, index) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <Text key={index} style={styles.boldText}>
                  {part.replace(/\*\*/g, '')}
                </Text>
              );
            }
            return part;
          })}
          {'\n'}
        </Text>
      );
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>History</Text>
          <Text style={styles.subtitle}>Your previously analyzed study notes</Text>
        </View>

        {history.length > 0 && (
          <TouchableOpacity style={styles.deleteBtn} onPress={handleClearAll} activeOpacity={0.8}>
            <MaterialIcons name="delete-sweep" size={22} color="#DC2626" />
          </TouchableOpacity>
        )}
      </View>

      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconWrap}>
            <MaterialIcons name="history" size={42} color="#94A3B8" />
          </View>
          <Text style={styles.emptyTitle}>No summaries yet</Text>
          <Text style={styles.emptyText}>
            Your saved AI-generated study summaries will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id || Math.random().toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.historyCard}
              onPress={() => handleCardPress(item)}
            >
              <View style={styles.cardTopRow}>
                <View style={styles.fileIconWrap}>
                  <MaterialIcons name="description" size={20} color="#2563EB" />
                </View>

                <View style={styles.cardTextWrap}>
                  <Text style={styles.fileName} numberOfLines={1}>
                    {item.fileName}
                  </Text>
                  <Text style={styles.dateText}>
                    {new Date(item.date).toLocaleDateString()}
                  </Text>
                </View>

                <MaterialIcons name="chevron-right" size={22} color="#9CA3AF" />
              </View>

              <View style={styles.summaryBox}>
                {renderFormattedSnippet(item.summary)}
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Professional History Detail Modal */}
      <Modal
        visible={detailVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setDetailVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHandle} />

            <View style={styles.modalHeader}>
              <View style={styles.modalTitleWrap}>
                <View style={styles.modalIconWrap}>
                  <MaterialIcons name="article" size={20} color="#2563EB" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.modalTitle} numberOfLines={1}>
                    {selectedItem?.fileName || 'Saved Summary'}
                  </Text>
                  <Text style={styles.modalDate}>
                    {selectedItem?.date ? new Date(selectedItem.date).toLocaleDateString() : ''}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setDetailVisible(false)}
                activeOpacity={0.8}
              >
                <MaterialIcons name="close" size={22} color="#111827" />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.modalScroll}
              contentContainerStyle={styles.modalScrollContent}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.fullSummaryBox}>
                {selectedItem?.summary ? renderFormattedFullText(selectedItem.summary) : (
                  <Text style={styles.fullSummaryText}>No summary available.</Text>
                )}
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.doneBtn}
              onPress={() => setDetailVisible(false)}
              activeOpacity={0.85}
            >
              <Text style={styles.doneBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 30,
    marginBottom: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: -0.5,
  },

  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
    lineHeight: 20,
  },

  deleteBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FEF2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  emptyIconWrap: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#EEF2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },

  emptyText: {
    color: '#6B7280',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },

  listContent: {
    paddingBottom: 24,
  },

  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EEF2F7',
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  fileIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#EEF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  cardTextWrap: {
    flex: 1,
  },

  fileName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 5,
  },

  dateText: {
    fontSize: 12.5,
    color: '#2563EB',
    fontWeight: '500',
  },

  summaryBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },

  summarySnippet: {
    fontSize: 14.5,
    color: '#475569',
    lineHeight: 23,
  },

  boldText: {
    fontWeight: '400',
    color: '#111827',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },

  modalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 26,
    maxHeight: '88%',
  },

  modalHandle: {
    width: 52,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#D1D5DB',
    alignSelf: 'center',
    marginBottom: 18,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  modalTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },

  modalIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#EEF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#111827',
  },

  modalDate: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 3,
  },

  closeBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalScroll: {
    flexGrow: 0,
  },

  modalScrollContent: {
    paddingBottom: 10,
  },

  fullSummaryBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EEF2F7',
  },

  fullSummaryText: {
    fontSize: 15.5,
    color: '#374151',
    lineHeight: 28,
    marginBottom: 10,
  },

  doneBtn: {
    marginTop: 18,
    backgroundColor: '#111827',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  doneBtnText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '800',
  },
});