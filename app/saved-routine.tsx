import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSavedRoutines } from '../contexts/SavedRoutinesContext';
import { useThemeColor } from '../hooks/useThemeColor';

export default function SavedRoutineScreen() {
  const { savedRoutines } = useSavedRoutines();
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const purpleColor = '#8B5CF6';
  const cardColor = '#1A1A1A';

  // Find the saved routine by ID
  const routineId = params.id as string;
  const routine = savedRoutines.find(r => r.id === routineId);

  const openAffiliateLink = async (url: string) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Error', 'Could not open link');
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
          <Text style={[styles.productName, { color: textColor }]}>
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
        <Text style={[styles.productPrice, { color: purpleColor }]}>
          {product.price}
        </Text>
      </View>
      
      <Text style={[styles.productDescription, { color: textColor, opacity: 0.8 }]}>
        {product.description}
      </Text>
      
      <TouchableOpacity
        style={[styles.buyButton, { backgroundColor: purpleColor }]}
        onPress={() => openAffiliateLink(product.affiliateLink)}
      >
        <Text style={styles.buyButtonText}>Buy Now</Text>
        <Ionicons name="arrow-forward" size={16} color="white" />
      </TouchableOpacity>
    </View>
  );

  if (!routine) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={[styles.container, { backgroundColor }]}>
          <View style={styles.loadingContainer}>
            <Text style={[styles.loadingText, { color: textColor }]}>
              Routine not found
            </Text>
            <TouchableOpacity
              style={[styles.backButton, { backgroundColor: purpleColor }]}
              onPress={() => router.back()}
            >
              <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </>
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
            <Text style={[styles.title, { color: textColor }]}>Saved Routine</Text>
            <TouchableOpacity style={styles.shareButton} onPress={shareRoutine}>
              <Ionicons name="share-outline" size={24} color={textColor} />
            </TouchableOpacity>
          </View>

          {/* Summary */}
          <View style={[styles.summaryCard, { backgroundColor: cardColor }]}>
            <Text style={[styles.summaryTitle, { color: textColor }]}>
              {routine.name}
            </Text>
            <Text style={[styles.summaryText, { color: textColor, opacity: 0.8 }]}>
              Created on {routine.date}
            </Text>
            <Text style={[styles.totalCost, { color: purpleColor }]}>
              Total Cost: {routine.totalCost}
            </Text>
          </View>

          {/* AI Insights */}
          {routine.aiInsights && (
            <View style={[styles.aiInsightsCard, { backgroundColor: cardColor }]}>
              <View style={styles.aiInsightsHeader}>
                <Ionicons name="sparkles" size={20} color={purpleColor} />
                <Text style={[styles.aiInsightsTitle, { color: textColor }]}>
                  AI Analysis
                </Text>
              </View>
              <Text style={[styles.aiInsightsText, { color: textColor, opacity: 0.8 }]}>
                {routine.aiInsights}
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
            
            {routine.morning.map((product, index) => (
              <View key={product.id || index} style={styles.productContainer}>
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
            
            {routine.evening.map((product, index) => (
              <View key={product.id || index} style={styles.productContainer}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepText}>{index + 1}</Text>
                </View>
                <ProductCard product={product} />
              </View>
            ))}
          </View>

          {/* Tips Section */}
          {routine.tips && routine.tips.length > 0 && (
            <View style={styles.routineSection}>
              <View style={styles.routineHeader}>
                <Ionicons name="bulb" size={24} color={purpleColor} />
                <Text style={[styles.routineTitle, { color: textColor }]}>
                  Pro Tips
                </Text>
              </View>
              
              <View style={[styles.tipsCard, { backgroundColor: cardColor }]}>
                {routine.tips.map((tip, index) => (
                  <View key={index} style={styles.tipItem}>
                    <Text style={styles.tipBullet}>•</Text>
                    <Text style={[styles.tipText, { color: textColor }]}>
                      {tip}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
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
    padding: 20,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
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
    marginBottom: 8,
  },
  totalCost: {
    fontSize: 18,
    fontWeight: 'bold',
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
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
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
    gap: 12,
  },
  productImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 24,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  productBrand: {
    fontSize: 14,
    fontWeight: '600',
  },
  productCategory: {
    fontSize: 12,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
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
  tipsCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  tipBullet: {
    color: '#8B5CF6',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 2,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  newScanButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  newScanButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
}); 