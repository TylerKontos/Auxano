import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/colors';
import { Fonts, FontSizes } from '../../src/constants/typography';
import { Spacing, BorderRadius } from '../../src/constants/spacing';

const measurements = [
  {
    label: 'Weight',
    value: '8 lbs 6 oz',
    metric: '3.8 kg',
    percentile: '45th',
    trend: '+4 oz this week',
    icon: 'scale-outline' as const,
    color: Colors.deepForestGreen,
  },
  {
    label: 'Height',
    value: '21.5 in',
    metric: '54.6 cm',
    percentile: '52nd',
    trend: '+0.5 in this month',
    icon: 'resize-outline' as const,
    color: Colors.midSageGreen,
  },
  {
    label: 'Head',
    value: '14.2 in',
    metric: '36.1 cm',
    percentile: '38th',
    trend: 'Stable',
    icon: 'ellipse-outline' as const,
    color: Colors.goldAccent,
  },
];

const milestones = [
  { label: 'First smile', achieved: true, date: 'Apr 2', category: 'Social' },
  { label: 'Lifts head during tummy time', achieved: true, date: 'Mar 28', category: 'Motor' },
  { label: 'Follows moving objects', achieved: false, date: null, category: 'Cognitive' },
  { label: 'Responds to sounds', achieved: false, date: null, category: 'Language' },
];

export default function GrowScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Text style={styles.title}>Grow</Text>
          <Text style={styles.subtitle}>Age: 6 weeks, 3 days</Text>
        </View>

        {/* Chart Standard Badge */}
        <View style={styles.badge}>
          <Ionicons name="ribbon-outline" size={14} color={Colors.deepForestGreen} />
          <Text style={styles.badgeText}>WHO Growth Standards · Birth to 24 months</Text>
        </View>

        {/* Measurement Cards */}
        <Text style={styles.sectionTitle}>Measurements</Text>
        {measurements.map((m) => (
          <TouchableOpacity key={m.label} style={styles.measureCard} activeOpacity={0.7}>
            <View style={[styles.measureIconWrap, { backgroundColor: m.color + '18' }]}>
              <Ionicons name={m.icon} size={22} color={m.color} />
            </View>
            <View style={styles.measureContent}>
              <Text style={styles.measureLabel}>{m.label}</Text>
              <Text style={styles.measureValue}>{m.value} <Text style={styles.measureMetric}>({m.metric})</Text></Text>
              <Text style={styles.measureTrend}>{m.trend}</Text>
            </View>
            <View style={styles.percentileWrap}>
              <Text style={[styles.percentileValue, { color: m.color }]}>{m.percentile}</Text>
              <Text style={styles.percentileLabel}>percentile</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Chart placeholder */}
        <View style={styles.chartPlaceholder}>
          <Ionicons name="analytics-outline" size={40} color={Colors.placeholder} />
          <Text style={styles.chartPlaceholderText}>Growth chart coming in next build</Text>
          <Text style={styles.chartPlaceholderSub}>WHO percentile curves with your baby's trajectory</Text>
        </View>

        {/* Milestones */}
        <View style={styles.milestonesHeader}>
          <Text style={styles.sectionTitle}>Milestones</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          {milestones.map((m, i) => (
            <View
              key={m.label}
              style={[styles.milestoneRow, i < milestones.length - 1 && styles.rowBorder]}
            >
              <View style={[styles.checkCircle, m.achieved && styles.checkCircleAchieved]}>
                {m.achieved && <Ionicons name="checkmark" size={14} color={Colors.white} />}
              </View>
              <View style={styles.milestoneText}>
                <Text style={[styles.milestoneLabel, !m.achieved && styles.milestoneIncomplete]}>
                  {m.label}
                </Text>
                <Text style={styles.milestoneMeta}>
                  {m.category} {m.achieved ? `· ${m.date}` : '· Not yet'}
                </Text>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.warmCream },
  scroll: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.xxl },
  header: { paddingVertical: Spacing.lg },
  title: {
    fontFamily: Fonts.serif, fontSize: FontSizes.xxl,
    color: Colors.deepForestGreen, fontWeight: '700',
  },
  subtitle: { fontFamily: Fonts.sans, fontSize: FontSizes.sm, color: Colors.placeholder, marginTop: 2 },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: Colors.lightSage,
    paddingHorizontal: Spacing.sm, paddingVertical: 6,
    borderRadius: BorderRadius.full, alignSelf: 'flex-start',
    marginBottom: Spacing.md,
  },
  badgeText: { fontFamily: Fonts.sans, fontSize: FontSizes.xs, color: Colors.deepForestGreen },
  sectionTitle: {
    fontFamily: Fonts.serif, fontSize: FontSizes.lg,
    color: Colors.charcoal, fontWeight: '700', marginBottom: Spacing.sm,
  },
  milestonesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.lg },
  seeAll: { fontFamily: Fonts.sans, fontSize: FontSizes.sm, color: Colors.deepForestGreen },
  measureCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.md, marginBottom: Spacing.sm,
    gap: Spacing.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  measureIconWrap: { width: 48, height: 48, borderRadius: BorderRadius.sm, alignItems: 'center', justifyContent: 'center' },
  measureContent: { flex: 1 },
  measureLabel: { fontFamily: Fonts.sans, fontSize: FontSizes.xs, color: Colors.placeholder, marginBottom: 2 },
  measureValue: { fontFamily: Fonts.sans, fontSize: FontSizes.md, color: Colors.charcoal, fontWeight: '600' },
  measureMetric: { fontFamily: Fonts.sans, fontSize: FontSizes.sm, color: Colors.placeholder, fontWeight: '400' },
  measureTrend: { fontFamily: Fonts.sans, fontSize: FontSizes.xs, color: Colors.midSageGreen, marginTop: 2 },
  percentileWrap: { alignItems: 'center' },
  percentileValue: { fontFamily: Fonts.sans, fontSize: FontSizes.lg, fontWeight: '700' },
  percentileLabel: { fontFamily: Fonts.sans, fontSize: FontSizes.xs, color: Colors.placeholder },
  chartPlaceholder: {
    backgroundColor: Colors.lightSage, borderRadius: BorderRadius.md,
    padding: Spacing.xl, alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.lg,
  },
  chartPlaceholderText: { fontFamily: Fonts.sans, fontSize: FontSizes.md, color: Colors.charcoal, fontWeight: '500' },
  chartPlaceholderSub: { fontFamily: Fonts.sans, fontSize: FontSizes.sm, color: Colors.placeholder, textAlign: 'center' },
  card: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  milestoneRow: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, gap: Spacing.sm },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  checkCircle: {
    width: 24, height: 24, borderRadius: 12,
    borderWidth: 2, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center',
  },
  checkCircleAchieved: { backgroundColor: Colors.deepForestGreen, borderColor: Colors.deepForestGreen },
  milestoneText: { flex: 1 },
  milestoneLabel: { fontFamily: Fonts.sans, fontSize: FontSizes.sm, color: Colors.charcoal, fontWeight: '500' },
  milestoneIncomplete: { color: Colors.placeholder },
  milestoneMeta: { fontFamily: Fonts.sans, fontSize: FontSizes.xs, color: Colors.placeholder, marginTop: 2 },
});
