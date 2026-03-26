import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SummaryViewProps {
  summary: string;
  onReset: () => void;
}

export const SummaryView: React.FC<SummaryViewProps> = ({ summary, onReset }) => {
  
  const renderFormattedText = (line: string, index: number) => {
    const isError = line.toLowerCase().includes("error:") || line.toLowerCase().includes("failed:");
    const isBullet = line.trim().startsWith('•') || line.trim().startsWith('-');
    
    const parts = line.split(/(\*\*.*?\*\*)/g);

    return (
      <Text
        key={index}
        style={[
          styles.bodyText,
          isError && styles.errorLine,
          isBullet && styles.bulletLine,
        ]}
      >
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <Text key={i} style={styles.boldText}>
                {part.replace(/\*\*/g, '')}
              </Text>
            );
          }
          return part;
        })}
      </Text>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.paperCard}>
        <View style={styles.topBadge}>
          <MaterialIcons name="auto-awesome" size={14} color="#2563EB" />
          <Text style={styles.topBadgeText}>AI Generated Summary</Text>
        </View>

        <View style={styles.headerRow}>
          <View style={styles.iconWrap}>
            <MaterialIcons name="auto-stories" size={22} color="#111827" />
          </View>
          <View style={styles.headerTextWrap}>
            <Text style={styles.title}>Study Analysis</Text>
            <Text style={styles.subtitle}>Your extracted notes have been summarized clearly</Text>
          </View>
        </View>
        
        <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
          {summary.split('\n').map((line, index) => renderFormattedText(line, index))}
        </ScrollView>

        <View style={styles.divider} />

        <TouchableOpacity style={styles.btn} onPress={onReset} activeOpacity={0.85}>
          <MaterialIcons name="replay" size={20} color="#fff" />
          <Text style={styles.btnText}> Process New File</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 4,
    width: '100%',
  },

  paperCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    padding: 24,
    borderWidth: 1,
    borderColor: '#EEF2F7',
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },

  topBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF2FF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 18,
  },

  topBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563EB',
    marginLeft: 6,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  headerTextWrap: {
    flex: 1,
  },

  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111827',
    letterSpacing: -0.4,
  },

  subtitle: {
    fontSize: 13.5,
    color: '#6B7280',
    marginTop: 4,
    lineHeight: 20,
  },

  scrollArea: {
    maxHeight: 460,
    paddingRight: 2,
  },

  bodyText: {
    fontSize: 15.5,
    lineHeight: 28,
    color: '#374151',
    marginBottom: 14,
  },

  boldText: {
    fontWeight: '800',
    color: '#111827',
  },

  bulletLine: {
    paddingLeft: 8,
  },

  errorLine: {
    color: '#B91C1C',
    fontWeight: '700',
    backgroundColor: '#FEF2F2',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },

  divider: {
    height: 1,
    backgroundColor: '#EEF2F7',
    marginVertical: 24,
  },

  btn: {
    backgroundColor: '#111827',
    flexDirection: 'row',
    paddingVertical: 17,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#111827',
    shadowOpacity: 0.14,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  btnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15.5,
  },
});