import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import * as StoreReview from 'expo-store-review';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LoadingScreen } from '../components/results/LoadingScreen';
import { ResultsHeader } from '../components/results/ResultsHeader';
import { RoutineSection } from '../components/results/RoutineSection';
import { Button } from '../components/ui/Button';
import { useSavedRoutines } from '../contexts/SavedRoutinesContext';
import { useTheme } from '../hooks/useTheme';
import { aiService, SkincareRoutine } from '../services/ai';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SPACING } from '../utils/constants';
import { haptics } from '../utils/haptics';
import { ReviewPromptStorage } from '../utils/storage';

export default function ResultsScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<SkincareRoutine | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const hasGenerated = useRef(false);
  const [showReviewPrompt, setShowReviewPrompt] = useState(false);

  const router = useRouter();
  const params = useLocalSearchParams();
  const { saveRoutine: saveRoutineToStorage } = useSavedRoutines();
  const { colors } = useTheme();

  // Loading steps with descriptions
  const loadingSteps = [
    "Analyzing your skin concerns...",
    "Matching products to your needs...",
    "Optimizing for your budget...",
    "Creating your personalized routine...",
    "Finalizing recommendations..."
  ];

  useEffect(() => {
    if (hasGenerated.current) return;
    
    const generateRecommendations = async () => {
      try {
        const symptoms = params.symptoms ? (params.symptoms as string).split(',') : [];
        const budget = params.budget as string || 'medium';
        const otherConcerns = params.otherConcerns as string || '';
        
        hasGenerated.current = true;
        
        // Simulate step-by-step progress
        const stepDuration = 600;
        const totalSteps = loadingSteps.length;
        
        for (let i = 0; i < totalSteps; i++) {
          await new Promise(resolve => setTimeout(resolve, stepDuration));
          setLoadingStep(i + 1);
        }
        
        const routine = await aiService.generateRoutine(symptoms, budget, otherConcerns);
        setRecommendations(routine);
      } catch (error) {
        console.error('Error generating recommendations:', error);
        Alert.alert('Error', 'Failed to generate recommendations. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    generateRecommendations();
  }, [params, loadingSteps.length]);

  useEffect(() => {
    if (!isLoading && recommendations) {
      (async () => {
        // Check review prompt eligibility
        const hasShown = await ReviewPromptStorage.hasShownReviewPrompt();
        if (hasShown) return;
        const launchCount = await ReviewPromptStorage.getLaunchCount();
        const firstLaunch = await ReviewPromptStorage.getFirstLaunchDate();
        if (!firstLaunch) return;
        const daysSinceFirst = (Date.now() - new Date(firstLaunch).getTime()) / (1000 * 60 * 60 * 24);
        if (launchCount >= 5 && daysSinceFirst >= 3) {
          if (Math.random() < 0.5) {
            setShowReviewPrompt(true);
          }
        }
      })();
    }
  }, [isLoading, recommendations]);

  const saveRoutine = async () => {
    if (!recommendations || isSaving) return;
    
    try {
      setIsSaving(true);
      haptics.success();
      
      const symptoms = params.symptoms ? (params.symptoms as string).split(',') : [];
      const budget = params.budget as string || 'medium';
      
      const routineName = `Routine for ${symptoms.join(', ')}`;
      
      await saveRoutineToStorage({
        name: routineName,
        symptoms,
        budget,
        totalCost: recommendations.totalCost,
        morning: recommendations.morning,
        evening: recommendations.evening,
        tips: recommendations.tips,
        aiInsights: recommendations.aiInsights,
      });
      
      setIsSaved(true);
      Alert.alert('Saved!', 'Your routine has been saved to your profile.');
    } catch (error) {
      console.error('Error saving routine:', error);
      Alert.alert('Error', 'Failed to save routine. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const shareRoutine = () => {
    haptics.button();
    Alert.alert('Share', 'Sharing functionality coming soon!');
  };

  const handleStarPress = async () => {
    setShowReviewPrompt(false);
    await ReviewPromptStorage.setHasShownReviewPrompt();
    if (await StoreReview.isAvailableAsync()) {
      StoreReview.requestReview();
    }
  };

  if (isLoading) {
    return <LoadingScreen loadingStep={loadingStep} loadingSteps={loadingSteps} />;
  }

  if (!recommendations) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.text }]}>
            No recommendations found
          </Text>
        </View>
      </View>
    );
  }

  const symptoms = params.symptoms ? (params.symptoms as string).split(',') : [];

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <LinearGradient
        colors={["#334d99", "#111827", "#111827"]} // Blue prominent at top 25%, then black
        locations={[0, 0.25, 1]}
        style={styles.container}
      >
        {/* If you want to use SafeAreaView, wrap the content below in it, but do not set a backgroundColor */}
        {/* <SafeAreaView style={{ flex: 1 }}> */}
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <ResultsHeader onShare={shareRoutine} />

          {/* Enhanced Summary Card */}
          <View style={[styles.summaryCard, { backgroundColor: colors.card }]}>
            <LinearGradient
              colors={[colors.primary + '10', colors.secondary + '05']}
              style={styles.summaryGradient}
            >
              <View style={styles.summaryContent}>
                <Text style={[styles.summaryTitle, { color: colors.text }]}>
                  Your Personalized Routine
                </Text>
                <Text style={[styles.summaryText, { color: colors.textSecondary }]}>
                  Based on your skin concerns and budget, here&apos;s your custom routine
                </Text>
                <View style={styles.costContainer}>
                  <Ionicons name="wallet" size={20} color={colors.accent} />
                  <Text style={[styles.totalCost, { color: colors.accent }]}>
                    Total Cost: {recommendations.totalCost}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Enhanced Symptoms Summary */}
          <View style={[styles.symptomsCard, { backgroundColor: colors.card }]}>
            <View style={styles.symptomsHeader}>
              <LinearGradient
                colors={[colors.primary, colors.secondary]}
                style={styles.symptomsIcon}
              >
                <Ionicons name="medical" size={20} color="white" />
              </LinearGradient>
              <Text style={[styles.symptomsTitle, { color: colors.text }]}>
                Your Skin Concerns
              </Text>
            </View>
            <View style={styles.symptomsList}>
              {symptoms.map((symptom: string, index: number) => (
                <View key={index} style={[styles.symptomTag, { backgroundColor: colors.primary + '15' }]}>
                  <Text style={[styles.symptomText, { color: colors.primary }]}>
                    {symptom.charAt(0).toUpperCase() + symptom.slice(1).replace(/([A-Z])/g, ' $1')}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Morning Routine */}
          <RoutineSection
            title="Morning Routine"
            icon="sunny"
            products={recommendations.morning}
            description="Start your day with these essential products"
          />

          {/* Evening Routine */}
          <RoutineSection
            title="Evening Routine"
            icon="moon"
            products={recommendations.evening}
            description="End your day with these restorative products"
          />

          {/* Enhanced Tips Section */}
          {recommendations.tips && recommendations.tips.length > 0 && (
            <View style={[styles.tipsCard, { backgroundColor: colors.card }]}>
              <View style={styles.tipsHeader}>
                <LinearGradient
                  colors={[colors.accent, colors.primary]}
                  style={styles.tipsIcon}
                >
                  <Ionicons name="bulb" size={20} color="white" />
                </LinearGradient>
                <Text style={[styles.tipsTitle, { color: colors.text }]}>
                  Pro Tips
                </Text>
              </View>
              {recommendations.tips.map((tip, index) => (
                <View key={index} style={styles.tipItem}>
                  <View style={[styles.tipNumberContainer, { backgroundColor: colors.primary + '20' }]}>
                    <Text style={[styles.tipNumber, { color: colors.primary }]}>
                      {index + 1}
                    </Text>
                  </View>
                  <Text style={[styles.tipText, { color: colors.textSecondary }]}>
                    {tip}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Enhanced AI Insights */}
          {recommendations.aiInsights && (
            <View style={[styles.insightsCard, { backgroundColor: colors.card }]}>
              <View style={styles.insightsHeader}>
                <LinearGradient
                  colors={[colors.secondary, colors.primary]}
                  style={styles.insightsIcon}
                >
                  <Ionicons name="sparkles" size={20} color="white" />
                </LinearGradient>
                <Text style={[styles.insightsTitle, { color: colors.text }]}>
                  AI Insights
                </Text>
              </View>
              <Text style={[styles.insightsText, { color: colors.textSecondary }]}>
                {recommendations.aiInsights}
              </Text>
            </View>
          )}

          {/* Enhanced Save Button */}
          <View style={styles.saveButtonContainer}>
            <Button
              title={isSaved ? "Saved!" : "Save Routine"}
              onPress={saveRoutine}
              disabled={isSaving || isSaved}
              loading={isSaving}
              variant={isSaved ? "secondary" : "primary"}
              size="large"
              icon={isSaved ? <Ionicons name="checkmark" size={20} color="white" /> : undefined}
            />
          </View>
        </ScrollView>
        {/* </SafeAreaView> */}
      </LinearGradient>
      {showReviewPrompt && (
        <View style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
        }}>
          <View style={{ backgroundColor: '#222', borderRadius: 16, padding: 24, alignItems: 'center', width: 300 }}>
            <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' }}>
              Enjoying SkinSmart?
            </Text>
            <Text style={{ color: 'white', fontSize: 15, marginBottom: 20, textAlign: 'center' }}>
              Tap a star to rate us on the App Store!
            </Text>
            <View style={{ flexDirection: 'row', marginBottom: 12 }}>
              {[1,2,3,4,5].map((star) => (
                <TouchableOpacity key={star} onPress={handleStarPress}>
                  <Ionicons name="star" size={36} color="#FFD700" style={{ marginHorizontal: 4 }} />
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity onPress={() => setShowReviewPrompt(false)}>
              <Text style={{ color: '#aaa', fontSize: 14, marginTop: 8 }}>Maybe later</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
  summaryCard: {
    borderRadius: BORDER_RADIUS.LG,
    marginHorizontal: SPACING.LG,
    marginBottom: SPACING.MD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    overflow: 'hidden',
  },
  summaryGradient: {
    padding: SPACING.LG,
  },
  summaryContent: {
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: FONT_SIZE.XL,
    fontWeight: FONT_WEIGHT.BOLD,
    marginBottom: SPACING.SM,
    textAlign: 'center',
  },
  summaryText: {
    fontSize: FONT_SIZE.SM,
    lineHeight: 22,
    marginBottom: SPACING.MD,
    textAlign: 'center',
  },
  costContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.SM,
  },
  totalCost: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.BOLD,
  },
  symptomsCard: {
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.LG,
    marginHorizontal: SPACING.LG,
    marginBottom: SPACING.MD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  symptomsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.MD,
  },
  symptomsIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.SM,
  },
  symptomsTitle: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
  },
  symptomsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.SM,
  },
  symptomTag: {
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.SM,
    borderRadius: BORDER_RADIUS.MD,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  symptomText: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
  tipsCard: {
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.LG,
    marginHorizontal: SPACING.LG,
    marginBottom: SPACING.MD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.MD,
  },
  tipsIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.SM,
  },
  tipsTitle: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.MD,
  },
  tipNumberContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.SM,
    marginTop: 2,
  },
  tipNumber: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.BOLD,
  },
  tipText: {
    fontSize: FONT_SIZE.SM,
    lineHeight: 22,
    flex: 1,
  },
  insightsCard: {
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.LG,
    marginHorizontal: SPACING.LG,
    marginBottom: SPACING.MD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.MD,
  },
  insightsIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.SM,
  },
  insightsTitle: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
  },
  insightsText: {
    fontSize: FONT_SIZE.SM,
    lineHeight: 22,
  },
  saveButtonContainer: {
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.LG,
  },
}); 