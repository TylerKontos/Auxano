import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/colors';
import { Fonts, FontSizes } from '../../src/constants/typography';
import { Spacing, BorderRadius } from '../../src/constants/spacing';

const storyEntries = [
  {
    id: '1',
    type: 'milestone',
    date: 'April 2, 2026',
    ageLabel: '6 weeks, 3 days',
    title: 'First Smile',
    body: 'The most incredible moment — a real, intentional smile directed right at you. The world stood still.',
    photo: null,
    tag: 'Milestone · Social',
    tagColor: Colors.midSageGreen,
  },
  {
    id: '2',
    type: 'moment',
    date: 'March 28, 2026',
    ageLabel: '5 weeks, 3 days',
    title: 'Tummy Time Champion',
    body: 'Held that little head up for a full 20 seconds today. You looked so proud of yourself.',
    photo: null,
    tag: 'Milestone · Motor',
    tagColor: Colors.goldAccent,
  },
  {
    id: '3',
    type: 'journal',
    date: 'March 15, 2026',
    ageLabel: '3 weeks, 4 days',
    title: 'First Bath at Home',
    body: 'You were not impressed. But you smelled like lavender and fell asleep in five minutes flat.',
    photo: null,
    tag: 'Memory',
    tagColor: Colors.deepForestGreen,
  },
];

export default function StoryScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>The Storybook</Text>
            <Text style={styles.subtitle}>Auxano's story, from the beginning</Text>
          </View>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={24} color={Colors.warmCream} />
          </TouchableOpacity>
        </View>

        {/* Month grouping label */}
        <Text style={styles.monthLabel}>April 2026</Text>

        {storyEntries.slice(0, 1).map((entry) => (
          <StoryCard key={entry.id} entry={entry} />
        ))}

        <Text style={styles.monthLabel}>March 2026</Text>

        {storyEntries.slice(1).map((entry) => (
          <StoryCard key={entry.id} entry={entry} />
        ))}

        {/* Empty state prompt */}
        <View style={styles.addPrompt}>
          <Ionicons name="pencil-outline" size={28} color={Colors.midSageGreen} />
          <Text style={styles.addPromptTitle}>Add a memory</Text>
          <Text style={styles.addPromptSub}>Tap the + button to write a journal entry, log a milestone, or add a photo moment.</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

function StoryCard({ entry }: { entry: typeof storyEntries[0] }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      {/* Age label */}
      <View style={styles.cardMeta}>
        <Text style={styles.cardDate}>{entry.date}</Text>
        <Text style={styles.cardAge}>· {entry.ageLabel}</Text>
      </View>

      {/* Title */}
      <Text style={styles.cardTitle}>{entry.title}</Text>

      {/* Body */}
      {entry.body && <Text style={styles.cardBody}>{entry.body}</Text>}

      {/* Tag */}
      <View style={[styles.tag, { backgroundColor: entry.tagColor + '18' }]}>
        <Text style={[styles.tagText, { color: entry.tagColor }]}>{entry.tag}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.warmCream },
  scroll: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.xxl },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: Spacing.lg,
  },
  title: {
    fontFamily: Fonts.serif, fontSize: FontSizes.xxl,
    color: Colors.deepForestGreen, fontWeight: '700',
  },
  subtitle: { fontFamily: Fonts.sans, fontSize: FontSizes.sm, color: Colors.placeholder, marginTop: 2 },
  addButton: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: Colors.deepForestGreen,
    alignItems: 'center', justifyContent: 'center',
  },
  monthLabel: {
    fontFamily: Fonts.serif, fontSize: FontSizes.md,
    color: Colors.deepForestGreen, fontWeight: '700',
    marginTop: Spacing.md, marginBottom: Spacing.sm,
  },
  card: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.md, marginBottom: Spacing.sm,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  cardMeta: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.xs },
  cardDate: { fontFamily: Fonts.sans, fontSize: FontSizes.xs, color: Colors.placeholder, fontWeight: '500' },
  cardAge: { fontFamily: Fonts.sans, fontSize: FontSizes.xs, color: Colors.placeholder },
  cardTitle: {
    fontFamily: Fonts.serif, fontSize: FontSizes.lg,
    color: Colors.charcoal, fontWeight: '700', marginBottom: Spacing.xs,
  },
  cardBody: {
    fontFamily: Fonts.serif, fontSize: FontSizes.md,
    color: Colors.charcoal, lineHeight: FontSizes.md * 1.6,
    marginBottom: Spacing.sm,
  },
  tag: { alignSelf: 'flex-start', paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: BorderRadius.full },
  tagText: { fontFamily: Fonts.sans, fontSize: FontSizes.xs, fontWeight: '600' },
  addPrompt: {
    alignItems: 'center', paddingVertical: Spacing.xl,
    gap: Spacing.sm, marginTop: Spacing.md,
  },
  addPromptTitle: {
    fontFamily: Fonts.serif, fontSize: FontSizes.lg,
    color: Colors.charcoal, fontWeight: '700',
  },
  addPromptSub: {
    fontFamily: Fonts.sans, fontSize: FontSizes.sm,
    color: Colors.placeholder, textAlign: 'center', lineHeight: FontSizes.sm * 1.6,
  },
});
