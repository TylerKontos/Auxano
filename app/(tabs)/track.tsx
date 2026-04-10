import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/colors';
import { Fonts, FontSizes } from '../../src/constants/typography';
import { Spacing, BorderRadius } from '../../src/constants/spacing';

const sections = [
  {
    title: 'Feeding',
    icon: 'nutrition-outline' as const,
    color: Colors.feedingColor,
    items: [
      { label: 'Breast', sub: 'Last: 1h 42m ago · Left · 18 min', icon: 'body-outline' as const },
      { label: 'Bottle', sub: 'Last: 6h 10m ago · 3 oz', icon: 'cafe-outline' as const },
      { label: 'Solids', sub: 'Not yet introduced', icon: 'restaurant-outline' as const },
    ],
  },
  {
    title: 'Sleep',
    icon: 'moon-outline' as const,
    color: Colors.sleepColor,
    items: [
      { label: 'Sleep session', sub: 'Currently awake · 3h 12m', icon: 'moon-outline' as const },
      { label: '7-day pattern', sub: 'Avg 14.2h/day', icon: 'stats-chart-outline' as const },
    ],
  },
  {
    title: 'Diapers',
    icon: 'water-outline' as const,
    color: Colors.diaperColor,
    items: [
      { label: 'Log diaper', sub: '4 changes today', icon: 'water-outline' as const },
      { label: 'Colour guide', sub: 'Reference chart', icon: 'color-palette-outline' as const },
    ],
  },
];

export default function TrackScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Text style={styles.title}>Track</Text>
          <Text style={styles.subtitle}>Today — Wednesday, April 9</Text>
        </View>

        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name={section.icon} size={18} color={section.color} />
              <Text style={[styles.sectionTitle, { color: section.color }]}>{section.title}</Text>
            </View>

            <View style={styles.card}>
              {section.items.map((item, i) => (
                <TouchableOpacity
                  key={item.label}
                  style={[
                    styles.row,
                    i < section.items.length - 1 && styles.rowBorder,
                  ]}
                  activeOpacity={0.7}
                >
                  <View style={[styles.rowIcon, { backgroundColor: section.color + '18' }]}>
                    <Ionicons name={item.icon} size={18} color={section.color} />
                  </View>
                  <View style={styles.rowText}>
                    <Text style={styles.rowLabel}>{item.label}</Text>
                    <Text style={styles.rowSub}>{item.sub}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={Colors.placeholder} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.warmCream },
  scroll: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.xxl },
  header: { paddingVertical: Spacing.lg },
  title: {
    fontFamily: Fonts.serif,
    fontSize: FontSizes.xxl,
    color: Colors.deepForestGreen,
    fontWeight: '700',
  },
  subtitle: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.sm,
    color: Colors.placeholder,
    marginTop: 2,
  },
  section: { marginBottom: Spacing.lg },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  rowIcon: {
    width: 40, height: 40,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { flex: 1 },
  rowLabel: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.md,
    color: Colors.charcoal,
    fontWeight: '500',
  },
  rowSub: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.xs,
    color: Colors.placeholder,
    marginTop: 2,
  },
});
