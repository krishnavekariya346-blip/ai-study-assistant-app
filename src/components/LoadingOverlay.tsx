import React from 'react';
import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native';

interface LoadingOverlayProps {
  visible: boolean;
  message?: string; 
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ 
  visible, 
  message = "Analyzing Study Material..." 
}) => {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.iconWrapper}>
            <ActivityIndicator size="large" color="#2563EB" />
          </View>
          
          <View style={styles.textContainer}>
            <Text style={styles.text}>{message}</Text>
            <Text style={styles.subText}>AI is generating your summary</Text>
          </View>

          <View style={styles.statusPill}>
            <View style={styles.dot} />
            <Text style={styles.statusText}>Processing with AI</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  card: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 34,
    paddingHorizontal: 28,
    borderRadius: 30,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 10,
  },

  iconWrapper: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#EEF4FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },

  textContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  text: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    letterSpacing: -0.4,
    lineHeight: 28,
  },

  subText: {
    marginTop: 8,
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 21,
  },

  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563EB',
    marginRight: 8,
  },

  statusText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#475569',
  },
});