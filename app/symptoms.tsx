import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BudgetSelector } from '../components/symptoms/BudgetSelector';
import { OtherConcernsInput } from '../components/symptoms/OtherConcernsInput';
import { SymptomSelector } from '../components/symptoms/SymptomSelector';
import { Button } from '../components/ui/Button';
import { useTheme } from '../hooks/useTheme';
import { FONT_SIZE, FONT_WEIGHT, SPACING } from '../utils/constants';
import { haptics } from '../utils/haptics';

// Categorized symptoms with professional Ionicons
const symptomCategories = [
  {
    id: 'texture-tone',
    title: 'Texture & Tone',
    description: 'Surface and color concerns',
    symptoms: [
      { id: 'dryness', label: 'Dryness', icon: 'leaf', color: '#F59E0B' },
      { id: 'oiliness', label: 'Oiliness', icon: 'water', color: '#3B82F6' },
      { id: 'redness', label: 'Redness', icon: 'alert-circle', color: '#EF4444' },
      { id: 'darkSpots', label: 'Dark Spots', icon: 'contrast', color: '#8B5CF6' },
      { id: 'texture', label: 'Texture Issues', icon: 'grid', color: '#6B7280' },
      { id: 'enlargedPores', label: 'Enlarged Pores', icon: 'radio-button-off', color: '#10B981' },
      { id: 'unevenTone', label: 'Uneven Skin Tone', icon: 'color-palette', color: '#F97316' },
      { id: 'dullness', label: 'Dullness', icon: 'cloud', color: '#8B5CF6' },
      { id: 'roughness', label: 'Roughness', icon: 'diamond', color: '#6B7280' },
      { id: 'cloggedPores', label: 'Clogged Pores', icon: 'radio-button-on', color: '#6B7280' },
      { id: 'flakiness', label: 'Flakiness', icon: 'snow', color: '#3B82F6' },
    ]
  },
  {
    id: 'breakouts-sensitivity',
    title: 'Breakouts & Sensitivity',
    description: 'Acne and reactive skin',
    symptoms: [
      { id: 'acne', label: 'Acne & Breakouts', icon: 'warning', color: '#EF4444' },
      { id: 'blackheads', label: 'Blackheads', icon: 'radio-button-on', color: '#1F2937' },
      { id: 'whiteheads', label: 'Whiteheads', icon: 'radio-button-off', color: '#6B7280' },
      { id: 'cysts', label: 'Cysts', icon: 'medical', color: '#DC2626' },
      { id: 'sensitivity', label: 'Sensitivity', icon: 'shield', color: '#F59E0B' },
      { id: 'rosacea', label: 'Rosacea', icon: 'rose', color: '#EC4899' },
      { id: 'eczema', label: 'Eczema', icon: 'medical', color: '#EF4444' },
      { id: 'itchiness', label: 'Itchiness', icon: 'bug', color: '#10B981' },
      { id: 'burning', label: 'Burning', icon: 'flame', color: '#F97316' },
      { id: 'stinging', label: 'Stinging', icon: 'fitness', color: '#EF4444' },
    ]
  },
  {
    id: 'anti-aging',
    title: 'Anti-Aging',
    description: 'Fine lines and firmness',
    symptoms: [
      { id: 'fineLines', label: 'Fine Lines', icon: 'resize', color: '#8B5CF6' },
      { id: 'wrinkles', label: 'Wrinkles', icon: 'analytics', color: '#6B7280' },
      { id: 'lossFirmness', label: 'Loss of Firmness', icon: 'trending-down', color: '#F59E0B' },
      { id: 'sagging', label: 'Sagging Skin', icon: 'arrow-down', color: '#EF4444' },
      { id: 'sunDamage', label: 'Sun Damage', icon: 'sunny', color: '#F97316' },
      { id: 'ageSpots', label: 'Age Spots', icon: 'sunny', color: '#F59E0B' },
      { id: 'crowFeet', label: 'Crow\'s Feet', icon: 'eye', color: '#8B5CF6' },
      { id: 'foreheadLines', label: 'Forehead Lines', icon: 'text', color: '#6B7280' },
      { id: 'marionetteLines', label: 'Marionette Lines', icon: 'happy', color: '#F59E0B' },
    ]
  },
  {
    id: 'specific-areas',
    title: 'Specific Areas',
    description: 'Targeted concerns',
    symptoms: [
      { id: 'eyeBags', label: 'Eye Bags', icon: 'eye', color: '#8B5CF6' },
      { id: 'darkCircles', label: 'Dark Circles', icon: 'moon', color: '#1F2937' },
      { id: 'puffyEyes', label: 'Puffy Eyes', icon: 'ellipse', color: '#F59E0B' },
      { id: 'dryLips', label: 'Dry Lips', icon: 'chatbubble', color: '#EC4899' },
      { id: 'chappedLips', label: 'Chapped Lips', icon: 'heart', color: '#EF4444' },
      { id: 'lipLines', label: 'Lip Lines', icon: 'chatbubble', color: '#8B5CF6' },
    ]
  },
  {
    id: 'other-concerns',
    title: 'Other Concerns',
    description: 'Additional skin issues',
    symptoms: [
      { id: 'dehydration', label: 'Dehydration', icon: 'water', color: '#3B82F6' },
      { id: 'environmental', label: 'Environmental Damage', icon: 'globe', color: '#10B981' },
      { id: 'hyperpigmentation', label: 'Hyperpigmentation', icon: 'color-palette', color: '#8B5CF6' },
      { id: 'scars', label: 'Scars', icon: 'cut', color: '#6B7280' },
    ]
  }
];

const budgetRanges = [
  { id: 'low', label: '$10-$25', icon: 'wallet', description: 'Budget-friendly' },
  { id: 'medium', label: '$25-$60', icon: 'diamond', description: 'Mid-range' },
  { id: 'high', label: '$60+', icon: 'star', description: 'Premium' },
];

export default function SymptomsScreen() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string>('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [otherConcernsText, setOtherConcernsText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  
  const { colors } = useTheme();
  const totalSlides = symptomCategories.length + 2; // +2 for budget and other concerns

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptomId) 
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const selectBudget = (budgetId: string) => {
    setSelectedBudget(budgetId);
  };

  const nextSlide = () => {
    haptics.button();
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    haptics.button();
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const generateRecommendations = async () => {
    if (selectedSymptoms.length === 0) {
      Alert.alert('Select Symptoms', 'Please select at least one skin concern.');
      return;
    }
    if (!selectedBudget) {
      Alert.alert('Select Budget', 'Please select your budget range.');
      return;
    }
    
    haptics.success();
    setIsSubmitting(true);
    
    try {
      router.push({
        pathname: '/results',
        params: {
          symptoms: selectedSymptoms.join(','),
          budget: selectedBudget,
          otherConcerns: otherConcernsText,
        }
      });
    } catch (err) {
      console.error('Error in generateRecommendations:', err);
      setIsSubmitting(false);
      Alert.alert('Error', 'Failed to generate recommendations. Please try again.');
    }
  };

  const renderSlide = () => {
    if (currentSlide < symptomCategories.length) {
      return (
        <SymptomSelector
          category={symptomCategories[currentSlide]}
          selectedSymptoms={selectedSymptoms}
          onToggleSymptom={toggleSymptom}
        />
      );
    } else if (currentSlide === symptomCategories.length) {
      return (
        <BudgetSelector
          budgetOptions={budgetRanges}
          selectedBudget={selectedBudget}
          onSelectBudget={selectBudget}
        />
      );
    } else {
      return (
        <OtherConcernsInput
          value={otherConcernsText}
          onChangeText={setOtherConcernsText}
        />
      );
    }
  };

  const getSlideTitle = () => {
    if (currentSlide < symptomCategories.length) {
      return symptomCategories[currentSlide].title;
    } else if (currentSlide === symptomCategories.length) {
      return 'Budget';
    } else {
      return 'Additional Info';
    }
  };

  const canProceed = () => {
    if (currentSlide < symptomCategories.length) {
      return selectedSymptoms.length > 0;
    } else if (currentSlide === symptomCategories.length) {
      return selectedBudget !== '';
    }
    return true; // Other concerns slide can always proceed
  };

  const isLastSlide = currentSlide === totalSlides - 1;

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <LinearGradient
        colors={["#334d99", "#111827", "#111827"]} // Blue prominent at top 25%, then black
        locations={[0, 0.25, 1]}
        style={styles.container}
      >
        <SafeAreaView style={{ flex: 1 }}>
          {/* Enhanced Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { backgroundColor: colors.surface }]}>
              <LinearGradient
                colors={[colors.primary, colors.secondary]}
                style={[
                  styles.progressFill, 
                  { 
                    width: `${((currentSlide + 1) / totalSlides) * 100}%`,
                  }
                ]} 
              />
            </View>
            <View style={styles.progressText}>
              <View style={[styles.progressIcon, { backgroundColor: colors.primary + '20' }]}>
                <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
              </View>
              <Text style={[styles.progressLabel, { color: colors.text }]}>
                Step {currentSlide + 1} of {totalSlides}
              </Text>
            </View>
          </View>

          {/* Slide Content */}
          <ScrollView contentContainerStyle={styles.slideContent}>
            {renderSlide()}
          </ScrollView>

          {/* Enhanced Navigation Buttons */}
          <View style={[
            styles.navigationContainer,
            isLastSlide && styles.navigationContainerLastSlide
          ]}>
            {currentSlide > 0 && !isLastSlide && (
              <Button
                title="Back"
                onPress={prevSlide}
                variant="secondary"
                size="medium"
                icon={<Ionicons name="arrow-back" size={20} color={colors.text} />}
              />
            )}
            
            {!isLastSlide && <View style={styles.navigationSpacer} />}
            
            {!isLastSlide ? (
              <Button
                title="Next"
                onPress={nextSlide}
                variant="primary"
                size="medium"
                disabled={!canProceed()}
                icon={<Ionicons name="arrow-forward" size={20} color="white" />}
              />
            ) : (
              <Button
                title={isSubmitting ? "Generating..." : "Generate Routine"}
                onPress={generateRecommendations}
                variant="primary"
                size="large"
                disabled={!canProceed() || isSubmitting}
                loading={isSubmitting}
                icon={!isSubmitting ? <Ionicons name="sparkles" size={20} color="white" /> : undefined}
              />
            )}
          </View>
        </SafeAreaView>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressContainer: {
    paddingHorizontal: SPACING.XL, // was SPACING.MD - match LoadingScreen
    paddingTop: SPACING.MD,
    paddingBottom: SPACING.XL,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: SPACING.MD,
    width: '100%', // Ensure full width like LoadingScreen
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4, // was 3
    shadowColor: '#5493eb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 2,
  },
  progressText: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.SM,
  },
  progressIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
  slideContent: {
    flexGrow: 1, // Allow content to grow and take available space
  },
  navigationContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.LG,
    gap: SPACING.MD,
  },
  navigationContainerLastSlide: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: SPACING.MD,
  },
  navigationSpacer: {
    flex: 1,
  },
}); 