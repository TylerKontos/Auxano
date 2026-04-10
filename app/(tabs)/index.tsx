import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/colors';
import { Fonts, FontSizes } from '../../src/constants/typography';
import { Spacing, BorderRadius } from '../../src/constants/spacing';

// --- Placeholder data (will be replaced with live Supabase data) ---
const mockStatus = {
  lastFeeding: { timeAgo: '1h 42m ago', type: 'Breast · Left', duration: '18 min' },
  sleep: { isSleeping: false, timeAgo: '3h 12m awake' },
  diapers: { count: 4, lastChange: '55m ago' },
  nextFeedingWindow: 'In ~18 min',
};

export default function TodayScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning</Text>
            <Text style={styles.childName}>Auxano</Text>
          </View>
          <TouchableOpacity style={styles.avatarCircle}>
            <Ionicons name="person-outline" size={20} color={Colors.deepForestGreen} />
          </TouchableOpacity>
        </View>

        {/* Status Cards Row */}
        <View style={styles.cardRow}>
          <StatusCard
            icon="nutrition-outline"
            label="Last feeding"
            value={mockStatus.lastFeeding.timeAgo}
            sub={mockStatus.lastFeeding.type}
            color={Colors.feedingColor}
          />
          <StatusCard
            icon="moon-outline"
            label="Sleep"
            value={mockStatus.sleep.timeAgo}
            sub="Currently awake"
            color={Colors.sleepColor}
          />
        </View>
        <View style={styles.cardRow}>
          <StatusCard
            icon="water-outline"
            label="Diapers today"
            value={`${mockStatus.diapers.count} changes`}
            sub={`Last ${mockStatus.diapers.lastChange}`}
            color={Colors.diaperColor}
          />
          <StatusCard
            icon="alarm-outline"
            label="Next feed"
            value={mockStatus.nextFeedingWindow}
            sub="Based on pattern"
            color={Colors.midSageGreen}
          />
        </View>

        {/* Quick Log Buttons */}
        <Text style={styles.sectionTitle}>Quick Log</Text>
        <View style={styles.quickLogRow}>
          <QuickLogButton icon="nutrition-outline" label="Breast" color={Colors.feedingColor} />
          <QuickLogButton icon="cafe-outline" label="Bottle" color={Colors.midSageGreen} />
          <QuickLogButton icon="moon-outline" label="Sleep" color={Colors.sleepColor} />
          <QuickLogButton icon="water-outline" label="Diaper" color={Colors.diaperColor} />
        </View>

        {/* Today's Timeline preview */}
        <Text style={styles.sectionTitle}>Today's Log</Text>
        <View style={styles.timelineCard}>
          <TimelineItem time="9:14 AM" icon="nutrition-outline" label="Breast · Left · 18 min" color={Colors.feedingColor} />
          <TimelineItem time="8:51 AM" icon="water-outline" label="Diaper · Wet" color={Colors.diaperColor} />
          <TimelineItem time="7:30 AM" icon="moon-outline" label="Woke up after 4h 12m" color={Colors.sleepColor} />
          <TimelineItem time="3:18 AM" icon="nutrition-outline" label="Bottle · 3 oz EBM" color={Colors.feedingColor} last />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- Sub-components ---

function StatusCard({
  icon, label, value, sub, color,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  sub: string;
  color: string;
}) {
  return (
    <View style={[styles.statusCard, { borderLeftColor: color }]}>
      <Ionicons name={icon} size={18} color={color} style={{ marginBottom: 4 }} />
      <Text style={styles.statusLabel}>{label}</Text>
      <Text style={styles.statusValue}>{value}</Text>
      <Text style={styles.statusSub}>{sub}</Text>
    </View>
  );
}

function QuickLogButton({
  icon, label, color,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
}) {
  return (
    <TouchableOpacity style={styles.quickLogButton} activeOpacity={0.7}>
      <View style={[styles.quickLogIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <Text style={styles.quickLogLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

function TimelineItem({
  time, icon, label, color, last = false,
}: {
  time: string;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.timelineItem, last && { borderBottomWidth: 0 }]}>
      <Text style={styles.timelineTime}>{time}</Text>
      <View style={[styles.timelineDot, { backgroundColor: color }]} />
      <View style={styles.timelineContent}>
        <Ionicons name={icon} size={14} color={color} />
        <Text style={styles.timelineLabel}>{label}</Text>
      </View>
    </View>
  );
}

// --- Styles ---

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.warmCream },
  scroll: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.xxl },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  greeting: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.sm,
    color: Colors.placeholder,
  },
  childName: {
    fontFamily: Fonts.serif,
    fontSize: FontSizes.xxl,
    color: Colors.deepForestGreen,
    fontWeight: '700',
  },
  avatarCircle: {
    width: 40, height: 40,
    borderRadius: 20,
    backgroundColor: Colors.lightSage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  statusCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderLeftWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  statusLabel: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.xs,
    color: Colors.placeholder,
    marginBottom: 2,
  },
  statusValue: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.md,
    color: Colors.charcoal,
    fontWeight: '600',
    marginBottom: 2,
  },
  statusSub: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.xs,
    color: Colors.placeholder,
  },
  sectionTitle: {
    fontFamily: Fonts.serif,
    fontSize: FontSizes.lg,
    color: Colors.charcoal,
    fontWeight: '700',
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  quickLogRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  quickLogButton: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  quickLogIcon: {
    width: 56, height: 56,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLogLabel: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.xs,
    color: Colors.charcoal,
  },
  timelineCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.sm,
  },
  timelineTime: {
    fontFamily: Fonts.mono,
    fontSize: FontSizes.xs,
    color: Colors.placeholder,
    width: 60,
  },
  timelineDot: {
    width: 8, height: 8,
    borderRadius: 4,
  },
  timelineContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timelineLabel: {
    fontFamily: Fonts.sans,
    fontSize: FontSizes.sm,
    color: Colors.charcoal,
  },
});
