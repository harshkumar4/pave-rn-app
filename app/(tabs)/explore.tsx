import React from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const checklist = [
  'Confirm recommenders and share your brag sheet.',
  'Pick 2–3 colleges to request an early read from.',
  'Draft a 250-word “why us” response for your top school.',
];

const resources = [
  { title: 'Essay library', description: 'Winning examples + tone analysis.' },
  { title: 'Major explorer', description: 'Match your interests to programs.' },
  { title: 'Interview prep', description: 'Practice prompts and rubrics.' },
  { title: 'Financial aid hub', description: 'FAFSA/CSS reminders and links.' },
];

export default function ResourcesScreen() {
  const { width } = useWindowDimensions();
  const isLarge = width >= 1024;
  const isTablet = width >= 768;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ThemedView style={styles.headerCard}>
        <ThemedText type="title" style={styles.title}>
          Your toolkit
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Everything you need to keep momentum: checklists, resources, and guidance from PaveTheWay.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          This week&apos;s checklist
        </ThemedText>
        <View style={styles.list}>
          {checklist.map((item) => (
            <View key={item} style={styles.listRow}>
              <View style={styles.bullet} />
              <ThemedText>{item}</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Resource library
        </ThemedText>
        <View style={styles.grid}>
          {resources.map((resource) => (
            <View
              key={resource.title}
              style={[
                styles.card,
                isLarge ? styles.cardThird : isTablet ? styles.cardHalf : styles.cardFull,
              ]}>
              <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
                {resource.title}
              </ThemedText>
              <ThemedText style={styles.cardSubtitle}>{resource.description}</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 16,
    paddingBottom: 28,
  },
  headerCard: {
    backgroundColor: '#E0F2FE',
    borderRadius: 16,
    padding: 18,
    gap: 8,
  },
  title: {
    fontFamily: Fonts.rounded,
    color: Colors.light.text,
  },
  subtitle: {
    color: '#475467',
    lineHeight: 20,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  sectionTitle: {
    color: Colors.light.text,
  },
  list: {
    gap: 12,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.light.tint,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 14,
    gap: 6,
  },
  cardFull: {
    flexBasis: '100%',
  },
  cardHalf: {
    flexBasis: '48%',
  },
  cardThird: {
    flexBasis: '31%',
  },
  cardTitle: {
    color: Colors.light.text,
  },
  cardSubtitle: {
    color: '#475467',
  },
});
