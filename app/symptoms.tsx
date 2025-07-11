import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useThemeColor } from '../hooks/useThemeColor';


// Categorized symptoms with professional Ionicons (filled)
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
  const [aiError, setAiError] = useState<string | null>(null);
  const router = useRouter();
  
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const purpleColor = '#5493eb';
  const cardColor = '#f8f9fa';

  const totalSlides = symptomCategories.length + 1; // +1 for budget slide

  const toggleSymptom = (symptomId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedSymptoms(prev => 
      prev.includes(symptomId) 
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const selectBudget = (budgetId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedBudget(budgetId);
  };

  const nextSlide = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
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
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsSubmitting(true);
    setAiError(null);
    
    try {
      // Navigate to results screen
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
      setAiError('Failed to generate recommendations. Please try again.');
      Alert.alert('Error', 'Failed to generate recommendations. Please try again.');
    }
  };

  const getSymptomStyle = (symptom: any, isSelected: boolean) => {
    let styleArray: any[] = [styles.symptomButton];
    
    if (isSelected) {
      styleArray.push(styles.symptomButtonSelected);
    }
    
    // Use consistent corner radius for all buttons
    styleArray.push(styles.symptomButtonRounded);
    
    return styleArray;
  };

  const renderSlide = () => {
    if (currentSlide < symptomCategories.length) {
      const category = symptomCategories[currentSlide];
      return (
        <View style={styles.slideContainer}>
          <View style={styles.slideHeader}>
            <Text style={[styles.slideTitle, { color: textColor }]}>
              {category.title}
            </Text>
            <Text style={[styles.slideDescription, { color: textColor }]}>
              {category.description}
            </Text>
          </View>
          
          <View style={styles.symptomsGrid}>
            {category.symptoms.map((symptom) => {
              const isSelected = selectedSymptoms.includes(symptom.id);
              return (
                <TouchableOpacity
                  key={symptom.id}
                  style={getSymptomStyle(symptom, isSelected)}
                  onPress={() => toggleSymptom(symptom.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons 
                    name={symptom.icon as any} 
                    size={24} 
                    color={symptom.color} 
                  />
                  <Text style={[
                    styles.symptomLabel,
                    { color: isSelected ? 'white' : textColor }
                  ]}>
                    {symptom.label}
                  </Text>
                  {isSelected && (
                    <View style={styles.checkmarkContainer}>
                      <Ionicons name="checkmark" size={16} color="white" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Text input for Other Concerns */}
          {category.id === 'other-concerns' && (
            <View style={styles.textInputContainer}>
              <Text style={[styles.textInputLabel, { color: textColor }]}>
                Tell us anything else about your skin
              </Text>
              <TextInput
                style={[styles.textInput, { 
                  backgroundColor: cardColor,
                  color: textColor,
                  borderColor: 'rgba(84, 147, 235, 0.2)'
                }]}
                placeholder="E.g., I have sensitive skin, I'm pregnant, I use retinol..."
                placeholderTextColor="rgba(111, 113, 118, 0.5)"
                value={otherConcernsText}
                onChangeText={setOtherConcernsText}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          )}
        </View>
      );
    } else {
      // Budget slide
      return (
        <View style={styles.slideContainer}>
          <View style={styles.slideHeader}>
            <Text style={[styles.slideTitle, { color: textColor }]}>
              What&apos;s your budget?
            </Text>
            <Text style={[styles.slideDescription, { color: textColor }]}>
              We&apos;ll recommend products within your range
            </Text>
          </View>
          
          <View style={styles.budgetContainer}>
            {budgetRanges.map((budget) => {
              const isSelected = selectedBudget === budget.id;
              return (
                <TouchableOpacity
                  key={budget.id}
                  style={[
                    styles.budgetCard,
                    { backgroundColor: cardColor },
                    isSelected && styles.budgetCardSelected
                  ]}
                  onPress={() => selectBudget(budget.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons name={budget.icon as any} size={32} color={purpleColor} />
                  <Text style={[
                    styles.budgetLabel,
                    { color: isSelected ? 'white' : textColor }
                  ]}>
                    {budget.label}
                  </Text>
                  <Text style={[
                    styles.budgetDescription,
                    { color: isSelected ? 'rgba(255,255,255,0.8)' : 'rgba(111, 113, 118, 0.7)' }
                  ]}>
                    {budget.description}
                  </Text>
                  {isSelected && (
                    <View style={styles.budgetCheckmark}>
                      <Ionicons name="checkmark-circle" size={24} color="white" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      );
    }
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={[styles.container, { backgroundColor }]}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton} 
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color={textColor} />
            </TouchableOpacity>
            <View style={styles.headerContent}>
              <Text style={[styles.title, { color: textColor }]}>Skin Concerns</Text>
              <Text style={[styles.subtitle, { color: textColor }]}>Tell us your skin symptoms</Text>
            </View>
            <View style={styles.placeholder} />
          </View>

          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${((currentSlide + 1) / totalSlides) * 100}%` }]} />
            </View>
            <Text style={[styles.progressText, { color: textColor }]}>
              {currentSlide + 1} of {totalSlides}
            </Text>
          </View>

          {/* Slide Content */}
          <View style={styles.slideWrapper}>
            {renderSlide()}
          </View>

          {/* Navigation Buttons */}
          <View style={styles.navigationContainer}>
            {currentSlide > 0 && (
              <TouchableOpacity
                style={styles.navButton}
                onPress={prevSlide}
                activeOpacity={0.8}
              >
                <Ionicons name="chevron-back" size={24} color={textColor} />
                <Text style={[styles.navButtonText, { color: textColor }]}>Back</Text>
              </TouchableOpacity>
            )}
            
            {currentSlide < totalSlides - 1 ? (
              <TouchableOpacity
                style={[styles.navButton, styles.nextButton]}
                onPress={nextSlide}
                activeOpacity={0.8}
              >
                <Text style={[styles.navButtonText, { color: 'white' }]}>Next</Text>
                <Ionicons name="chevron-forward" size={24} color="white" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[
                  styles.generateButton,
                  (selectedSymptoms.length === 0 || !selectedBudget || isSubmitting) && styles.generateButtonDisabled
                ]}
                onPress={generateRecommendations}
                disabled={selectedSymptoms.length === 0 || !selectedBudget || isSubmitting}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={selectedSymptoms.length > 0 && selectedBudget && !isSubmitting ? ['#5493eb', '#7ba7f0'] : ['#666', '#777']}
                  style={styles.generateButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  {isSubmitting ? (
                    <ActivityIndicator color="white" style={{ marginRight: 8 }} />
                  ) : null}
                  <Text style={styles.generateButtonText}>
                    {isSubmitting ? 'Working...' : 'Generate My Routine'}
                  </Text>
                  <Ionicons name="sparkles" size={20} color="white" />
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(84, 147, 235, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  placeholder: {
    width: 44,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    gap: 12,
    paddingHorizontal: 20,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(84, 147, 235, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#5493eb',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 14,
    opacity: 0.7,
  },
  slideWrapper: {
    flex: 1,
    paddingHorizontal: 20,
  },
  slideContainer: {
    flex: 1,
  },
  slideHeader: {
    marginBottom: 30,
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  slideDescription: {
    fontSize: 18,
    opacity: 0.7,
  },
  symptomsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  symptomButton: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(84, 147, 235, 0.2)',
    minWidth: 100,
    minHeight: 80,
  },
  symptomButtonSelected: {
    backgroundColor: '#5493eb',
    borderColor: '#5493eb',
    shadowColor: '#5493eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  symptomButtonPill: {
    borderRadius: 25,
    flexDirection: 'row',
    minWidth: 120,
  },
  symptomButtonRounded: {
    borderRadius: 16,
  },
  symptomButtonSquare: {
    borderRadius: 8,
  },

  symptomLabel: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  checkmarkContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInputContainer: {
    marginTop: 30,
  },
  textInputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    minHeight: 100,
  },
  budgetContainer: {
    gap: 12,
  },
  budgetCard: {
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(84, 147, 235, 0.2)',
    position: 'relative',
  },
  budgetCardSelected: {
    backgroundColor: '#5493eb',
    borderColor: '#5493eb',
    shadowColor: '#5493eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  budgetIcon: {
    marginBottom: 8,
  },
  budgetLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  budgetDescription: {
    fontSize: 14,
  },
  budgetCheckmark: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(84, 147, 235, 0.1)',
    gap: 8,
  },
  nextButton: {
    backgroundColor: '#5493eb',
    marginLeft: 'auto',
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  generateButton: {
    borderRadius: 16,
    overflow: 'hidden',
    flex: 1,
  },
  generateButtonDisabled: {
    opacity: 0.6,
  },
  generateButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 32,
    gap: 8,
  },
  generateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 