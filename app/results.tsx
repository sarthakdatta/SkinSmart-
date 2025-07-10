import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSavedRoutines } from '../contexts/SavedRoutinesContext';
import { useThemeColor } from '../hooks/useThemeColor';
import { StorageService } from '../services/storage';

import { aiService, SkincareRoutine } from '../services/ai';

export default function ResultsScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<SkincareRoutine | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const hasGenerated = useRef(false);

  const router = useRouter();
  const params = useLocalSearchParams();
  const { saveRoutine: saveRoutineToStorage } = useSavedRoutines();
  
  // Animation refs for loading logo
  const logoScaleAnim = useRef(new Animated.Value(0.8)).current;
  const logoOpacityAnim = useRef(new Animated.Value(0)).current;
  const logoRotationAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const stepOpacityAnim = useRef(new Animated.Value(0)).current;
  
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const purpleColor = '#8B5CF6';
  const cardColor = '#1A1A1A';

  // Loading steps with descriptions
  const loadingSteps = [
    "Analyzing your skin concerns...",
    "Matching products to your needs...",
    "Optimizing for your budget...",
    "Creating your personalized routine...",
    "Finalizing recommendations..."
  ];

  useEffect(() => {
    // Only generate once when the component mounts
    if (hasGenerated.current) return;
    
    const generateRecommendations = async () => {
      try {
        const symptoms = params.symptoms ? (params.symptoms as string).split(',') : [];
        const budget = params.budget as string || 'medium';
        const otherConcerns = params.otherConcerns as string || '';
        

        
        hasGenerated.current = true; // Mark as generated
        
        // Simulate step-by-step progress
        const stepDuration = 600; // 600ms per step
        const totalSteps = loadingSteps.length;
        
        for (let i = 0; i < totalSteps; i++) {
          await new Promise(resolve => setTimeout(resolve, stepDuration));
          setLoadingStep(i + 1);
          

          
          // Animate step text
          stepOpacityAnim.setValue(0);
          Animated.timing(stepOpacityAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }).start();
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
  }, [params]); // Keep params dependency but prevent multiple generations

  // Logo animation effect
  useEffect(() => {
    if (isLoading) {
      // Start logo animations
      Animated.parallel([
        Animated.timing(logoOpacityAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(logoScaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]).start();

      // Continuous rotation animation
      const rotationAnimation = Animated.loop(
        Animated.timing(logoRotationAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        })
      );
      rotationAnimation.start();

      // Progress bar animation
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 3000, // Total duration for all steps
        useNativeDriver: false,
      }).start();

      return () => {
        rotationAnimation.stop();
      };
    }
  }, [isLoading]);

  const openAffiliateLink = async (url: string) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Error', 'Could not open link');
    }
  };

  const saveRoutine = async () => {
    if (!recommendations || isSaving) return;
    
    try {
      setIsSaving(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      const symptoms = params.symptoms ? (params.symptoms as string).split(',') : [];
      const budget = params.budget as string || 'medium';
      
      const routineName = StorageService.generateRoutineName(symptoms);
      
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
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert('Share', 'Sharing functionality coming soon!');
  };

  // Function to get appropriate Ionicons based on product image emoji
  const getProductIcon = (imageEmoji: string) => {
    switch (imageEmoji) {
      case '🧴':
        return 'water-outline';
      case '💧':
        return 'water-outline';
      case '🍊':
        return 'nutrition-outline';
      case '🌙':
        return 'moon-outline';
      case '☀️':
        return 'sunny-outline';
      case '🍯':
        return 'flower-outline';
      case '🌹':
        return 'rose-outline';
      case '🌟':
        return 'star-outline';
      default:
        return 'flask-outline';
    }
  };

  const ProductCard = ({ product }: { product: any }) => (
    <View style={[styles.productCard, { backgroundColor: cardColor }]}>
      <View style={styles.productHeader}>
        <View style={styles.productImageContainer}>
          <Ionicons 
            name={getProductIcon(product.image)} 
            size={32} 
            color={purpleColor} 
          />
        </View>
        <View style={styles.productInfo}>
          <Text style={[styles.productName, { color: textColor }]} numberOfLines={2}>
            {product.name}
          </Text>
          <View style={styles.productMeta}>
            <Text style={[styles.productBrand, { color: purpleColor }]}>
              {product.brand || 'Unknown Brand'}
            </Text>
            <Text style={[styles.productCategory, { color: textColor, opacity: 0.7 }]}>
              {product.category}
            </Text>
          </View>
        </View>
        <View style={styles.priceContainer}>
          <Text style={[styles.productPrice, { color: purpleColor }]}>
            {product.price}
          </Text>
        </View>
      </View>
      
      <Text style={[styles.productDescription, { color: textColor, opacity: 0.8 }]}>
        {product.description}
      </Text>

      {/* Key Ingredients */}
      {product.ingredients && product.ingredients.length > 0 && (
        <View style={styles.ingredientsContainer}>
          <Text style={[styles.ingredientsLabel, { color: purpleColor }]}>
            Key Ingredients:
          </Text>
          <View style={styles.ingredientsList}>
            {product.ingredients.slice(0, 3).map((ingredient: string, index: number) => (
              <View key={index} style={[styles.ingredientTag, { backgroundColor: 'rgba(139, 92, 246, 0.1)' }]}>
                <Text style={[styles.ingredientText, { color: purpleColor }]}>
                  {ingredient}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}
      
      <TouchableOpacity
        style={[styles.buyButton, { backgroundColor: purpleColor }]}
        onPress={() => openAffiliateLink(product.affiliateLink)}
      >
        <Text style={styles.buyButtonText}>Buy Now</Text>
        <Ionicons name="arrow-forward" size={16} color="white" />
      </TouchableOpacity>
    </View>
  );

  if (isLoading) {
    const spin = logoRotationAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg'],
    });

    const progressWidth = progressAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0%', '100%'],
    });

    return (
      <View style={[styles.container, { backgroundColor }]}>
        <View style={styles.loadingContainer}>
          {/* Animated Logo */}
          <Animated.View
            style={[
              styles.logoContainer,
              {
                opacity: logoOpacityAnim,
                transform: [
                  { scale: logoScaleAnim },
                  { rotate: spin }
                ],
              },
            ]}
          >
            <Image 
              source={require('../assets/images/logo.png')}
              style={styles.loadingLogo}
              resizeMode="contain"
            />
          </Animated.View>
          
          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <Animated.View 
                style={[
                  styles.progressFill,
                  { width: progressWidth }
                ]} 
              />
            </View>
            <Text style={[styles.progressText, { color: textColor }]}>
              {Math.round((loadingStep / loadingSteps.length) * 100)}%
            </Text>
          </View>

          {/* Current Step */}
          <Animated.Text
            style={[
              styles.loadingText,
              { 
                color: textColor,
                opacity: stepOpacityAnim
              }
            ]}
          >
            {loadingSteps[loadingStep - 1] || "Initializing..."}
          </Animated.Text>
          
          <Text style={[styles.loadingSubtext, { color: textColor, opacity: 0.7 }]}>
            This usually takes 10-15 seconds
          </Text>

          {/* Loading Dots */}
          <View style={styles.loadingDots}>
            {[0, 1, 2].map((index) => (
              <Animated.View
                key={index}
                style={[
                  styles.dot,
                  {
                    backgroundColor: purpleColor,
                    transform: [{
                      scale: logoRotationAnim.interpolate({
                        inputRange: [index * 0.33, (index + 1) * 0.33, 1],
                        outputRange: [1, 1.3, 1],
                      })
                    }]
                  }
                ]}
              />
            ))}
          </View>
        </View>
      </View>
    );
  }

  if (!recommendations) {
    return (
      <View style={[styles.container, { backgroundColor }]}>
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: textColor }]}>
            No recommendations found
          </Text>
        </View>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={[styles.container, { backgroundColor }]}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton} 
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color={textColor} />
            </TouchableOpacity>
            <Text style={[styles.title, { color: textColor }]}>Your Routine</Text>
            <TouchableOpacity style={styles.shareButton} onPress={shareRoutine}>
              <Ionicons name="share-outline" size={24} color={textColor} />
            </TouchableOpacity>
          </View>

          {/* Summary */}
          <View style={[styles.summaryCard, { backgroundColor: cardColor }]}>
            <Text style={[styles.summaryTitle, { color: textColor }]}>
              Personalized for You
            </Text>
            <Text style={[styles.summaryText, { color: textColor, opacity: 0.8 }]}>
              Based on your skin concerns and budget, here&apos;s your custom routine
            </Text>
            <Text style={[styles.totalCost, { color: purpleColor }]}>
              Total Cost: {recommendations.totalCost}
            </Text>
          </View>

          {/* Symptoms Summary */}
          <View style={[styles.symptomsCard, { backgroundColor: cardColor }]}>
            <View style={styles.symptomsHeader}>
              <Ionicons name="medical" size={20} color={purpleColor} />
              <Text style={[styles.symptomsTitle, { color: textColor }]}>
                Your Skin Concerns
              </Text>
            </View>
            <View style={styles.symptomsList}>
              {params.symptoms && (params.symptoms as string).split(',').map((symptom: string, index: number) => (
                <View key={index} style={[styles.symptomTag, { backgroundColor: 'rgba(139, 92, 246, 0.1)' }]}>
                  <Text style={[styles.symptomText, { color: purpleColor }]}>
                    {symptom.charAt(0).toUpperCase() + symptom.slice(1).replace(/([A-Z])/g, ' $1')}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* AI Insights */}
          {recommendations.aiInsights && (
            <View style={[styles.aiInsightsCard, { backgroundColor: cardColor }]}>
              <View style={styles.aiInsightsHeader}>
                <Ionicons name="sparkles" size={20} color={purpleColor} />
                <Text style={[styles.aiInsightsTitle, { color: textColor }]}>
                  AI Analysis
                </Text>
              </View>
              <Text style={[styles.aiInsightsText, { color: textColor, opacity: 0.8 }]}>
                {recommendations.aiInsights}
              </Text>
            </View>
          )}

          {/* Morning Routine */}
          <View style={styles.routineSection}>
            <View style={styles.routineHeader}>
              <Ionicons name="sunny" size={24} color={purpleColor} />
              <Text style={[styles.routineTitle, { color: textColor }]}>
                Morning Routine
              </Text>
            </View>
            
            {recommendations.morning.map((product, index) => (
              <View key={product.id} style={styles.productContainer}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepText}>{index + 1}</Text>
                </View>
                <ProductCard product={product} />
              </View>
            ))}
          </View>

          {/* Evening Routine */}
          <View style={styles.routineSection}>
            <View style={styles.routineHeader}>
              <Ionicons name="moon" size={24} color={purpleColor} />
              <Text style={[styles.routineTitle, { color: textColor }]}>
                Evening Routine
              </Text>
            </View>
            
            {recommendations.evening.map((product, index) => (
              <View key={product.id} style={styles.productContainer}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepText}>{index + 1}</Text>
                </View>
                <ProductCard product={product} />
              </View>
            ))}
          </View>

          {/* Skincare Tips */}
          {recommendations.tips && recommendations.tips.length > 0 && (
            <View style={[styles.tipsCard, { backgroundColor: cardColor }]}>
              <View style={styles.tipsHeader}>
                <Ionicons name="bulb" size={20} color={purpleColor} />
                <Text style={[styles.tipsTitle, { color: textColor }]}>
                  Personalized Tips
                </Text>
              </View>
              {recommendations.tips.map((tip, index) => (
                <View key={index} style={styles.tipItem}>
                  <Text style={[styles.tipBullet, { color: purpleColor }]}>•</Text>
                  <Text style={[styles.tipText, { color: textColor, opacity: 0.8 }]}>
                    {tip}
                  </Text>
                </View>
              ))}
            </View>
          )}
          

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[
                styles.saveButton, 
                { 
                  backgroundColor: cardColor, 
                  borderColor: purpleColor,
                  opacity: isSaving ? 0.6 : 1
                }
              ]}
              onPress={saveRoutine}
              disabled={isSaving || isSaved}
            >
              <Ionicons 
                name={isSaved ? "checkmark-circle" : isSaving ? "checkmark-circle" : "bookmark-outline"} 
                size={20} 
                color={purpleColor} 
              />
              <Text style={[styles.saveButtonText, { color: purpleColor }]}>
                {isSaved ? 'Saved!' : isSaving ? 'Saving...' : 'Save Routine'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.newScanButton, { backgroundColor: purpleColor }]}
              onPress={() => router.push('/')}
            >
              <Ionicons name="camera" size={20} color="white" />
              <Text style={styles.newScanButtonText}>
                New Scan
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 30,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  shareButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    marginBottom: 40,
  },
  loadingLogo: {
    width: 120,
    height: 120,
  },
  progressContainer: {
    width: '100%',
    marginBottom: 30,
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8B5CF6',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  loadingText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  loadingSubtext: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  loadingDots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  summaryCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 16,
    lineHeight: 24,
  },
  totalCost: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
  },
  aiInsightsCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
  },
  aiInsightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  aiInsightsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  aiInsightsText: {
    fontSize: 16,
    lineHeight: 24,
  },
  routineSection: {
    marginBottom: 40,
  },
  routineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  routineTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  productContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 12,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  stepText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  productCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  productImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  productImage: {
    fontSize: 24,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    flexShrink: 1,
  },
  productMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  productBrand: {
    fontSize: 12,
    fontWeight: '600',
  },
  productCategory: {
    fontSize: 14,
  },
  productDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  buyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  buyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  saveButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  newScanButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  newScanButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  tipsCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipBullet: {
    fontSize: 18,
    color: '#8B5CF6',
    marginRight: 8,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
  },
  ingredientsContainer: {
    marginTop: 12,
    marginBottom: 16,
  },
  ingredientsLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  ingredientsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ingredientTag: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  ingredientText: {
    fontSize: 12,
    fontWeight: '500',
  },
  symptomsCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
  },
  symptomsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  symptomsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  symptomsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  symptomTag: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  symptomText: {
    fontSize: 14,
    fontWeight: '600',
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  priceContainer: {
    flexShrink: 0,
    alignItems: 'flex-end',
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
  },
}); 