import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, ActivityIndicator, Alert, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../src/lib/supabase';
import { useAuth } from '../src/hooks/useAuth';
import { Colors } from '../src/constants/colors';
import { Fonts, FontSizes } from '../src/constants/typography';
import { Spacing, BorderRadius } from '../src/constants/spacing';

type Sex = 'male' | 'female' | 'other';
type Step = 1 | 2 | 3;

export default function OnboardingScreen() {
  const { user } = useAuth();
  const router = useRouter();

  // Step 1 — child's name
  const [step, setStep] = useState<Step>(1);

  // Form state
  const [childName, setChildName] = useState('');
  const [sex, setSex] = useState<Sex | null>(null);
  const [dobDay, setDobDay] = useState('');
  const [dobMonth, setDobMonth] = useState('');
  const [dobYear, setDobYear] = useState('');
  const [isPremature, setIsPremature] = useState(false);
  const [loading, setLoading] = useState(false);

  const dobString = dobYear && dobMonth && dobDay
    ? `${dobYear}-${dobMonth.padStart(2, '0')}-${dobDay.padStart(2, '0')}`
    : null;

  const handleNext = () => {
    if (step === 1) {
      if (!childName.trim()) { Alert.alert('Please enter your baby\'s name.'); return; }
      setStep(2);
    } else if (step === 2) {
      if (!sex) { Alert.alert('Please select your baby\'s sex.'); return; }
      setStep(3);
    }
  };

  const handleCreate = async () => {
    if (!dobString) { Alert.alert('Please enter a valid date of birth.'); return; }
    if (!user) return;

    setLoading(true);
    const { error } = await supabase.from('children').insert({
      name: childName.trim(),
      date_of_birth: dobString,
      sex,
      is_premature: isPremature,
      created_by: user.id,
    });
    setLoading(false);

    if (error) {
      Alert.alert('Something went wrong', error.message);
    } else {
      router.replace('/(tabs)/');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Progress dots */}
        <View style={styles.progress}>
          {[1, 2, 3].map((s) => (
            <View key={s} style={[styles.dot, step >= s && styles.dotActive]} />
          ))}
        </View>

        {/* ── STEP 1: Name ── */}
        {step === 1 && (
          <View style={styles.stepContent}>
            <Text style={styles.emoji}>👶</Text>
            <Text style={styles.heading}>What is your baby's name?</Text>
            <Text style={styles.subheading}>This is how they'll appear throughout Auxano.</Text>
            <TextInput
              style={styles.input}
              placeholder="Baby's name"
              placeholderTextColor={Colors.placeholder}
              value={childName}
              onChangeText={setChildName}
              autoFocus
              autoCapitalize="words"
            />
          </View>
        )}

        {/* ── STEP 2: Sex ── */}
        {step === 2 && (
          <View style={styles.stepContent}>
            <Text style={styles.emoji}>💚</Text>
            <Text style={styles.heading}>Tell us about {childName || 'your baby'}</Text>
            <Text style={styles.subheading}>We use this for the correct growth chart standards.</Text>

            <View style={styles.sexRow}>
              {(['male', 'female', 'other'] as Sex[]).map((s) => (
                <TouchableOpacity
                  key={s}
                  style={[styles.sexButton, sex === s && styles.sexButtonActive]}
                  onPress={() => setSex(s)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.sexEmoji}>
                    {s === 'male' ? '👦' : s === 'female' ? '👧' : '🌿'}
                  </Text>
                  <Text style={[styles.sexLabel, sex === s && styles.sexLabelActive]}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Premature toggle */}
            <TouchableOpacity
              style={styles.toggleRow}
              onPress={() => setIsPremature(!isPremature)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, isPremature && styles.checkboxActive]}>
                {isPremature && <Ionicons name="checkmark" size={14} color={Colors.white} />}
              </View>
              <View style={styles.toggleText}>
                <Text style={styles.toggleLabel}>{childName || 'Baby'} was born premature</Text>
                <Text style={styles.toggleSub}>We'll use corrected age for developmental milestones</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* ── STEP 3: Date of Birth ── */}
        {step === 3 && (
          <View style={styles.stepContent}>
            <Text style={styles.emoji}>🗓️</Text>
            <Text style={styles.heading}>When was {childName || 'your baby'} born?</Text>
            <Text style={styles.subheading}>We use this to track age and plot growth percentiles.</Text>

            <View style={styles.dobRow}>
              <View style={styles.dobField}>
                <Text style={styles.dobLabel}>Month</Text>
                <TextInput
                  style={styles.dobInput}
                  placeholder="MM"
                  placeholderTextColor={Colors.placeholder}
                  value={dobMonth}
                  onChangeText={(v) => setDobMonth(v.replace(/[^0-9]/g, '').slice(0, 2))}
                  keyboardType="number-pad"
                  maxLength={2}
                />
              </View>
              <View style={styles.dobField}>
                <Text style={styles.dobLabel}>Day</Text>
                <TextInput
                  style={styles.dobInput}
                  placeholder="DD"
                  placeholderTextColor={Colors.placeholder}
                  value={dobDay}
                  onChangeText={(v) => setDobDay(v.replace(/[^0-9]/g, '').slice(0, 2))}
                  keyboardType="number-pad"
                  maxLength={2}
                />
              </View>
              <View style={[styles.dobField, { flex: 1.4 }]}>
                <Text style={styles.dobLabel}>Year</Text>
                <TextInput
                  style={styles.dobInput}
                  placeholder="YYYY"
                  placeholderTextColor={Colors.placeholder}
                  value={dobYear}
                  onChangeText={(v) => setDobYear(v.replace(/[^0-9]/g, '').slice(0, 4))}
                  keyboardType="number-pad"
                  maxLength={4}
                />
              </View>
            </View>

            <View style={styles.privacyNote}>
              <Ionicons name="lock-closed-outline" size={14} color={Colors.midSageGreen} />
              <Text style={styles.privacyText}>
                Stored securely in your private Supabase database. Never shared.
              </Text>
            </View>
          </View>
        )}

        {/* CTA Button */}
        <View style={styles.footer}>
          {step < 3 ? (
            <TouchableOpacity style={styles.button} onPress={handleNext} activeOpacity={0.8}>
              <Text style={styles.buttonText}>Continue</Text>
              <Ionicons name="arrow-forward" size={18} color={Colors.warmCream} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleCreate}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color={Colors.warmCream} />
              ) : (
                <>
                  <Text style={styles.buttonText}>Meet {childName || 'your baby'}</Text>
                  <Text style={styles.buttonEmoji}>🌱</Text>
                </>
              )}
            </TouchableOpacity>
          )}

          {step > 1 && (
            <TouchableOpacity style={styles.backButton} onPress={() => setStep((s) => (s - 1) as Step)}>
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.warmCream },
  scroll: { flexGrow: 1, paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xxl },
  progress: {
    flexDirection: 'row', gap: 8, justifyContent: 'center',
    paddingTop: Spacing.lg, paddingBottom: Spacing.md,
  },
  dot: {
    width: 8, height: 8, borderRadius: 4,
    backgroundColor: Colors.border,
  },
  dotActive: { backgroundColor: Colors.deepForestGreen },
  stepContent: { flex: 1, paddingTop: Spacing.xl },
  emoji: { fontSize: 48, textAlign: 'center', marginBottom: Spacing.md },
  heading: {
    fontFamily: Fonts.serif, fontSize: FontSizes.xxl,
    color: Colors.charcoal, fontWeight: '700',
    textAlign: 'center', marginBottom: Spacing.sm,
  },
  subheading: {
    fontFamily: Fonts.sans, fontSize: FontSizes.md,
    color: Colors.placeholder, textAlign: 'center',
    lineHeight: FontSizes.md * 1.5, marginBottom: Spacing.xl,
  },
  input: {
    backgroundColor: Colors.white, borderWidth: 1,
    borderColor: Colors.border, borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.md,
    fontSize: FontSizes.xl, color: Colors.charcoal,
    fontFamily: Fonts.serif, textAlign: 'center',
  },
  sexRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.lg },
  sexButton: {
    flex: 1, backgroundColor: Colors.white,
    borderWidth: 2, borderColor: Colors.border,
    borderRadius: BorderRadius.md, paddingVertical: Spacing.md,
    alignItems: 'center', gap: 6,
  },
  sexButtonActive: { borderColor: Colors.deepForestGreen, backgroundColor: Colors.lightSage },
  sexEmoji: { fontSize: 28 },
  sexLabel: {
    fontFamily: Fonts.sans, fontSize: FontSizes.sm,
    color: Colors.placeholder, fontWeight: '500',
  },
  sexLabelActive: { color: Colors.deepForestGreen },
  toggleRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    gap: Spacing.sm, padding: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    borderWidth: 1, borderColor: Colors.border,
  },
  checkbox: {
    width: 22, height: 22, borderRadius: 6,
    borderWidth: 2, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center',
    marginTop: 1,
  },
  checkboxActive: { backgroundColor: Colors.deepForestGreen, borderColor: Colors.deepForestGreen },
  toggleText: { flex: 1 },
  toggleLabel: { fontFamily: Fonts.sans, fontSize: FontSizes.md, color: Colors.charcoal, fontWeight: '500' },
  toggleSub: { fontFamily: Fonts.sans, fontSize: FontSizes.xs, color: Colors.placeholder, marginTop: 2 },
  dobRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.lg },
  dobField: { flex: 1 },
  dobLabel: {
    fontFamily: Fonts.sans, fontSize: FontSizes.xs,
    color: Colors.placeholder, marginBottom: 6,
    textTransform: 'uppercase', letterSpacing: 0.5,
  },
  dobInput: {
    backgroundColor: Colors.white, borderWidth: 1,
    borderColor: Colors.border, borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm, paddingVertical: Spacing.md,
    fontSize: FontSizes.xl, color: Colors.charcoal,
    fontFamily: Fonts.mono, textAlign: 'center',
  },
  privacyNote: {
    flexDirection: 'row', alignItems: 'center',
    gap: 6, justifyContent: 'center',
  },
  privacyText: {
    fontFamily: Fonts.sans, fontSize: FontSizes.xs,
    color: Colors.midSageGreen,
  },
  footer: { paddingTop: Spacing.xl, gap: Spacing.sm },
  button: {
    backgroundColor: Colors.deepForestGreen,
    borderRadius: BorderRadius.md, paddingVertical: Spacing.md,
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: Spacing.sm,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: {
    color: Colors.warmCream, fontSize: FontSizes.md,
    fontWeight: '600', fontFamily: Fonts.sans,
  },
  buttonEmoji: { fontSize: 18 },
  backButton: { alignItems: 'center', paddingVertical: Spacing.sm },
  backText: {
    fontFamily: Fonts.sans, fontSize: FontSizes.sm,
    color: Colors.placeholder,
  },
});
