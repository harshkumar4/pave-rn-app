import React from 'react';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/providers/auth-provider';

const focusCards = [
  {
    title: 'Essays',
    subtitle: 'Personal statement + supplements',
    cta: 'Open outline',
  },
  {
    title: 'College recommendations',
    subtitle: 'See 8 schools that fit your goals',
    cta: 'View list',
  },
  {
    title: 'Deadlines',
    subtitle: 'Stay on track across RD/EA plans',
    cta: 'See timeline',
  },
  {
    title: 'AI coach',
    subtitle: 'Ask for feedback or brainstorming',
    cta: 'Start a chat',
  },
];

const deadlines = [
  { label: 'Common App personal statement', due: 'Draft by Jun 15', status: 'In progress' },
  { label: 'Recommendation letters', due: 'Request by Jul 01', status: 'Not started' },
  { label: 'SAT practice block', due: 'This week', status: 'Scheduled' },
];

const quickWins = [
  'Upload your latest transcript',
  'Pick 3 essay ideas to explore',
  'Tell us your target majors',
];

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const displayName = user?.name || user?.email || 'there';
  const { width } = useWindowDimensions();
  const isLarge = width >= 1024;
  const isTablet = width >= 768;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ThemedView style={styles.heroCard}>
        <View style={styles.heroText}>
          <ThemedText type="title" style={styles.heroTitle}>
            Hi, {displayName} 👋
          </ThemedText>
          <ThemedText style={styles.heroSubtitle}>
            Let&apos;s pave the way to your strongest application. Here&apos;s what to focus on next.
          </ThemedText>
        </View>
        <Pressable onPress={logout} style={({ pressed }) => [styles.secondaryButton, pressed && { opacity: 0.85 }]}>
          <ThemedText type="defaultSemiBold" style={styles.secondaryButtonText}>
            Sign out
          </ThemedText>
        </Pressable>
      </ThemedView>

      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Priorities for this week
          </ThemedText>
          <ThemedText type="link">See all</ThemedText>
        </View>
        <View style={styles.grid}>
          {focusCards.map((item) => (
            <View
              key={item.title}
              style={[
                styles.card,
                isLarge ? styles.cardThird : isTablet ? styles.cardHalf : styles.cardFull,
              ]}>
              <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
                {item.title}
              </ThemedText>
              <ThemedText style={styles.cardSubtitle}>{item.subtitle}</ThemedText>
              <Pressable style={({ pressed }) => [styles.cardCta, pressed && styles.cardCtaPressed]}>
                <ThemedText type="link" style={styles.cardCtaText}>
                  {item.cta}
                </ThemedText>
              </Pressable>
            </View>
          ))}
        </View>
      </ThemedView>

      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Upcoming deadlines
          </ThemedText>
          <ThemedText type="link">Add a task</ThemedText>
        </View>
        <View style={styles.list}>
          {deadlines.map((item) => (
            <View key={item.label} style={styles.listItem}>
              <View style={{ flex: 1 }}>
                <ThemedText type="defaultSemiBold">{item.label}</ThemedText>
                <ThemedText style={styles.listSubtitle}>{item.due}</ThemedText>
              </View>
              <View style={styles.badge}>
                <ThemedText style={styles.badgeText}>{item.status}</ThemedText>
              </View>
            </View>
          ))}
        </View>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Quick wins
        </ThemedText>
        <View style={styles.list}>
          {quickWins.map((item) => (
            <View key={item} style={styles.winRow}>
              <View style={styles.bullet} />
              <ThemedText>{item}</ThemedText>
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
  heroCard: {
    backgroundColor: '#0a7ea4',
    padding: 20,
    borderRadius: 16,
    gap: 12,
  },
  heroText: {
    gap: 6,
  },
  heroTitle: {
    color: '#fff',
    fontFamily: Fonts.rounded,
  },
  heroSubtitle: {
    color: '#E0F4FF',
    lineHeight: 20,
  },
  secondaryButton: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#0f93c2',
  },
  secondaryButtonText: {
    color: '#fff',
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: Colors.light.text,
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
  cardCta: {
    marginTop: 4,
    paddingVertical: 6,
  },
  cardCtaPressed: {
    opacity: 0.75,
  },
  cardCtaText: {
    color: Colors.light.tint,
  },
  list: {
    gap: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  listSubtitle: {
    color: '#475467',
  },
  badge: {
    backgroundColor: '#E0F2FE',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeText: {
    color: '#075985',
    fontSize: 12,
  },
  winRow: {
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
});
