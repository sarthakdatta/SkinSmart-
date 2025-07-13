import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useOnboarding } from '../contexts/OnboardingContext';
import { useTheme } from '../hooks/useTheme';

const { width, height } = Dimensions.get('window');

interface OnboardingSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  image?: any;
}

const onboardingSlides: OnboardingSlide[] = [
  {
    id: 1,
    title: 'Welcome to SkinSmart',
    subtitle: 'Your AI-Powered Skincare Companion',
    description: 'Get personalized skincare recommendations based on your unique skin concerns and budget.',
    icon: 'sparkles',
  },
  {
    id: 2,
    title: 'How It Works',
    subtitle: 'Simple 3-Step Process',
    description: '1. Take photos of your skin\n2. Select your symptoms\n3. Get personalized recommendations',
    icon: 'camera',
  },
  {
    id: 3,
    title: 'AI-Powered Analysis',
    subtitle: 'Smart Recommendations',
    description: 'Our AI analyzes your skin concerns and matches you with the perfect products from our curated database.',
    icon: 'analytics',
  },
  {
    id: 4,
    title: 'Important Information',
    subtitle: 'Please Read Carefully',
    description: 'Before you begin, please review our important disclaimers and policies.',
    icon: 'information-circle',
  },
];

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const router = useRouter();
  const { completeOnboarding } = useOnboarding();
  const { colors } = useTheme();

  // Add debugging
  console.log('🎯 OnboardingScreen rendered!');

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    if (currentSlide < onboardingSlides.length - 1) {
      const nextSlide = currentSlide + 1;
      setCurrentSlide(nextSlide);
      scrollViewRef.current?.scrollTo({
        x: nextSlide * width,
        animated: true,
      });
    } else {
      if (!agreedToTerms) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        return;
      }
      console.log('🎉 Completing onboarding from handleNext');
      completeOnboarding();
      router.replace('/(tabs)');
    }
  };

  const handleSkip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    console.log('⏭️ Skipping onboarding');
    completeOnboarding();
    router.replace('/(tabs)');
  };

  const handleScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentSlide(slideIndex);
  };

  const toggleAgreement = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAgreedToTerms(!agreedToTerms);
  };

  const renderSlide = (slide: OnboardingSlide) => (
    <View key={slide.id} style={styles.slide}>
      <View style={styles.iconContainer}>
        <View style={[styles.iconBackground, { backgroundColor: colors.primary + '15', borderColor: colors.primary + '30' }]}>
          <Ionicons name={slide.icon as any} size={60} color={colors.primary} />
        </View>
      </View>
      
      <Text style={[styles.title, { color: colors.text }]}>{slide.title}</Text>
      <Text style={[styles.subtitle, { color: colors.primary }]}>{slide.subtitle}</Text>
      <Text style={[styles.description, { color: colors.textSecondary }]}>{slide.description}</Text>
      
      {slide.id === 2 && (
        <View style={styles.stepsContainer}>
          <View style={styles.stepItem}>
            <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={[styles.stepText, { color: colors.text }]}>Take photos</Text>
          </View>
          <View style={styles.stepItem}>
            <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={[styles.stepText, { color: colors.text }]}>Select symptoms</Text>
          </View>
          <View style={styles.stepItem}>
            <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={[styles.stepText, { color: colors.text }]}>Get recommendations</Text>
          </View>
        </View>
      )}
      
      {slide.id === 4 && (
        <ScrollView style={styles.disclaimerScrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.disclaimerContainer}>
            <View style={[styles.disclaimerBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.disclaimerHeader}>
                <Ionicons name="medical" size={24} color={colors.error} />
                <Text style={[styles.disclaimerTitle, { color: colors.text }]}>Medical Disclaimer</Text>
              </View>
              <Text style={[styles.disclaimerText, { color: colors.textSecondary }]}>
                This app provides general skincare recommendations for informational purposes only. 
                It is not a substitute for professional medical advice, diagnosis, or treatment. 
                Always consult with a qualified dermatologist or healthcare provider for serious 
                skin concerns, persistent issues, or before starting any new skincare regimen.
              </Text>
            </View>
            
            <View style={[styles.disclaimerBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.disclaimerHeader}>
                <Ionicons name="card" size={24} color={colors.warning} />
                <Text style={[styles.disclaimerTitle, { color: colors.text }]}>Affiliate Disclosure</Text>
              </View>
              <Text style={[styles.disclaimerText, { color: colors.textSecondary }]}>
                We are Amazon affiliates and may earn commission from purchases made through our app. 
                This helps us keep the app free and maintain our product database. Product recommendations 
                are based on our analysis and user reviews, not commission rates.
              </Text>
            </View>
            
            <View style={[styles.disclaimerBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.disclaimerHeader}>
                <Ionicons name="shield-checkmark" size={24} color={colors.success} />
                <Text style={[styles.disclaimerTitle, { color: colors.text }]}>Privacy & Data</Text>
              </View>
              <Text style={[styles.disclaimerText, { color: colors.textSecondary }]}>
                Your photos and data are processed securely and are not stored permanently. 
                We use your information only to provide personalized recommendations and 
                improve our service. Your privacy is important to us.
              </Text>
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Background Gradient */}
      <View style={[styles.backgroundGradient, { backgroundColor: colors.background }]} />
      
      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={[styles.skipText, { color: colors.primary }]}>Skip</Text>
      </TouchableOpacity>

      {/* Slides */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {onboardingSlides.map(renderSlide)}
      </ScrollView>

      {/* Pagination Dots */}
      <View style={styles.paginationContainer}>
        {onboardingSlides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              { backgroundColor: colors.primary + '30' },
              index === currentSlide && [styles.paginationDotActive, { backgroundColor: colors.primary }],
            ]}
          />
        ))}
      </View>

      {/* Agreement Checkbox for last slide */}
      {currentSlide === onboardingSlides.length - 1 && (
        <View style={styles.agreementContainer}>
          <TouchableOpacity style={styles.agreementCheckbox} onPress={toggleAgreement}>
            <View style={[styles.checkbox, { borderColor: colors.primary }, agreedToTerms && { backgroundColor: colors.primary }]}>
              {agreedToTerms && <Ionicons name="checkmark" size={16} color="white" />}
            </View>
            <Text style={[styles.agreementText, { color: colors.text }]}>
              I have read and agree to the terms and conditions
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Next/Get Started Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[
            styles.nextButton, 
            { backgroundColor: colors.primary, shadowColor: colors.primary },
            currentSlide === onboardingSlides.length - 1 && !agreedToTerms && { backgroundColor: colors.primary + '30', shadowOpacity: 0.1 }
          ]} 
          onPress={handleNext}
        >
          <Text style={[
            styles.nextButtonText,
            currentSlide === onboardingSlides.length - 1 && !agreedToTerms && styles.nextButtonTextDisabled
          ]}>
            {currentSlide === onboardingSlides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          <Ionicons
            name={currentSlide === onboardingSlides.length - 1 ? 'checkmark' : 'arrow-forward'}
            size={20}
            color={currentSlide === onboardingSlides.length - 1 && !agreedToTerms ? 'rgba(255,255,255,0.5)' : 'white'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width,
    height: height - 200,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 40,
  },
  iconContainer: {
    marginBottom: 30,
    marginTop: 40,
  },
  iconBackground: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  stepsContainer: {
    marginTop: 30,
    width: '100%',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepText: {
    fontSize: 16,
    fontWeight: '500',
  },
  disclaimerScrollView: {
    flex: 1,
    width: '100%',
    marginTop: 20,
  },
  disclaimerContainer: {
    width: '100%',
    paddingBottom: 20,
  },
  disclaimerBox: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  disclaimerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  disclaimerText: {
    fontSize: 14,
    lineHeight: 20,
  },
  agreementContainer: {
    paddingHorizontal: 40,
    paddingVertical: 16,
  },
  agreementCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  agreementText: {
    fontSize: 14,
    flex: 1,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  paginationDotActive: {
    width: 24,
  },
  buttonContainer: {
    paddingHorizontal: 40,
    paddingBottom: 40,
  },
  nextButton: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  nextButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  nextButtonTextDisabled: {
    color: 'rgba(255,255,255,0.5)',
  },
}); 