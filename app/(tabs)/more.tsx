import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/hooks/useAuth';
import { Colors } from '../../src/constants/colors';
import { Fonts, FontSizes } from '../../src/constants/typography';
import { Spacing, BorderRadius } from '../../src/constants/spacing';

type IoniconsName = keyof typeof Ionicons.glyphMap;

const menuSections = [
  {
    title: 'Health & Medical',
    items: [
      { label: 'Doctor Visits', icon: 'medical-outline' as IoniconsName, sub: 'No upcoming visits' },
      { label: 'Vaccinations', icon: 'shield-checkmark-outline' as IoniconsName, sub: '2-month vaccines due May 1' },
      { label: 'Medications', icon: 'flask-outline' as IoniconsName, sub: 'No active medications' },
      { label: 'Allergies & Conditions', icon: 'alert-circle-outline' as IoniconsName, sub: 'None recorded' },
    ],
  },
  {
    title: 'Parental Tools',
    items: [
      { label: 'When to Call the Doctor', icon: 'call-outline' as IoniconsName, sub: 'Symptom reference guide' },
      { label: 'Safe Sleep Guide', icon: 'bed-outline' as IoniconsName, sub: 'AAP guidelines' },
      { label: 'Feeding Guide by Age', icon: 'nutrition-outline' as IoniconsName, sub: 'Birth to 12 months' },
      { label: 'Wake Windows', icon: 'sunny-outline' as IoniconsName, sub: 'By age reference' },
      { label: 'Dosing Calculator', icon: 'calculator-outline' as IoniconsName, sub: 'Paracetamol & Ibuprofen' },
    ],
  },
  {
    title: 'Family & Sharing',
    items: [
      { label: 'Family Members', icon: 'people-outline' as IoniconsName, sub: 'Co-parent + 0 viewers' },
      { label: 'Invite Family', icon: 'share-outline' as IoniconsName, sub: 'Share the Storybook' },
    ],
  },
  {
    title: 'Settings',
    items: [
      { label: 'Child Profile', icon: 'person-outline' as IoniconsName, sub: 'Edit name, birthday, photo' },
      { label: 'Units', icon: 'swap-horizontal-outline' as IoniconsName, sub: 'Imperial (lbs, in)' },
      { label: 'Reminders', icon: 'notifications-outline' as IoniconsName, sub: '3 active reminders' },
      { label: 'Subscription', icon: 'star-outline' as IoniconsName, sub: 'Free plan · Upgrade to Premium' },
      { label: 'Export Data', icon: 'download-outline' as IoniconsName, sub: 'PDF or JSON' },
    ],
  },
];

export default function MoreScreen() {
  const { signOut } = useAuth();

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: signOut },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Text style={styles.title}>More</Text>
        </View>

        {menuSections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.card}>
              {section.items.map((item, i) => (
                <TouchableOpacity
                  key={item.label}
                  style={[styles.row, i < section.items.length - 1 && styles.rowBorder]}
                  activeOpacity={0.7}
                >
                  <View style={styles.iconWrap}>
                    <Ionicons name={item.icon} size={20} color={Colors.deepForestGreen} />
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

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        {/* Version */}
        <Text style={styles.version}>Auxano · Version 1.0.0 · Phase 1 MVP</Text>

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
  section: { marginBottom: Spacing.lg },
  sectionTitle: {
    fontFamily: Fonts.sans, fontSize: FontSizes.xs,
    color: Colors.placeholder, fontWeight: '700',
    textTransform: 'uppercase', letterSpacing: 0.8,
    marginBottom: Spacing.xs,
  },
  card: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  row: {
    flexDirection: 'row', alignItems: 'center',
    padding: Spacing.md, gap: Spacing.sm,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  iconWrap: {
    width: 36, height: 36, borderRadius: BorderRadius.sm,
    backgroundColor: Colors.lightSage,
    alignItems: 'center', justifyContent: 'center',
  },
  rowText: { flex: 1 },
  rowLabel: {
    fontFamily: Fonts.sans, fontSize: FontSizes.md,
    color: Colors.charcoal, fontWeight: '500',
  },
  rowSub: {
    fontFamily: Fonts.sans, fontSize: FontSizes.xs,
    color: Colors.placeholder, marginTop: 2,
  },
  signOutButton: {
    padding: Spacing.md, alignItems: 'center',
    borderRadius: BorderRadius.md,
    borderWidth: 1, borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  signOutText: {
    fontFamily: Fonts.sans, fontSize: FontSizes.md,
    color: Colors.error, fontWeight: '500',
  },
  version: {
    fontFamily: Fonts.sans, fontSize: FontSizes.xs,
    color: Colors.placeholder, textAlign: 'center',
    marginBottom: Spacing.lg,
  },
});
