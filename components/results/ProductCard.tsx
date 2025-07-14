import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Alert, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { ProductRecommendation } from '../../types';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SPACING } from '../../utils/constants';
import { haptics } from '../../utils/haptics';

interface ProductCardProps {
  product: ProductRecommendation;
}

/**
 * Enhanced product card component with modern design and better visual hierarchy
 */
export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { colors } = useTheme();

  const openAffiliateLink = async (url: string) => {
    try {
      haptics.button();
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Error', 'Could not open link');
    }
  };

  const getProductIcon = (iconName: string) => {
    return (iconName as any) || 'flask-outline';
  };

  return (
    <View style={[styles.productCard, { backgroundColor: colors.card }]}>
      {/* Product Header */}
      <View style={styles.productHeader}>
        <LinearGradient
          colors={[colors.primary + '20', colors.secondary + '10']}
          style={styles.productImageContainer}
        >
          <Ionicons 
            name={getProductIcon(product.image)} 
            size={32} 
            color={colors.primary} 
          />
        </LinearGradient>
        
        <View style={styles.productInfo}>
          <Text style={[styles.productName, { color: colors.text }]} numberOfLines={2}>
            {product.name}
          </Text>
          <View style={styles.productMeta}>
            <View style={[styles.brandTag, { backgroundColor: colors.primary + '20' }]}>
              <Text style={[styles.productBrand, { color: colors.primary }]}>
                {product.name.split(' ')[0] || 'Unknown Brand'}
              </Text>
            </View>
            <Text style={[styles.productCategory, { color: colors.textSecondary }]}>
              {product.category}
            </Text>
          </View>
        </View>
        
        <View style={styles.priceContainer}>
          <Text style={[styles.productPrice, { color: colors.primary }]}>
            {product.price}
          </Text>
        </View>
      </View>
      
      {/* Product Description */}
      <Text style={[styles.productDescription, { color: colors.textSecondary }]}>
        {product.description}
      </Text>

      {/* Key Ingredients */}
      {product.ingredients && product.ingredients.length > 0 && (
        <View style={styles.ingredientsContainer}>
          <View style={styles.ingredientsHeader}>
            <Ionicons name="leaf" size={16} color={colors.primary} />
            <Text style={[styles.ingredientsLabel, { color: colors.primary }]}>
              Key Ingredients
            </Text>
          </View>
          <View style={styles.ingredientsList}>
            {product.ingredients.slice(0, 3).map((ingredient: string, index: number) => (
              <View key={index} style={[styles.ingredientTag, { backgroundColor: colors.primary + '15' }]}>
                <Text style={[styles.ingredientText, { color: colors.primary }]}>
                  {ingredient}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}
      
      {/* Buy Button */}
      <TouchableOpacity
        style={styles.buyButtonContainer}
        onPress={() => openAffiliateLink(product.affiliateLink)}
        accessibilityLabel={`Buy ${product.name}`}
        accessibilityHint={`Opens purchase page for ${product.name}`}
      >
        <LinearGradient
          colors={[colors.secondary, colors.primary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.buyButton}
        >
          <Text style={styles.buyButtonText}>Buy Now</Text>
          <Ionicons name="arrow-forward" size={16} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  productCard: {
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.LG,
    marginBottom: SPACING.MD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.MD,
  },
  productImageContainer: {
    width: 64,
    height: 64,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  productInfo: {
    flex: 1,
    marginRight: SPACING.MD,
  },
  productName: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    marginBottom: SPACING.SM,
    lineHeight: 22,
  },
  productMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.SM,
  },
  brandTag: {
    paddingHorizontal: SPACING.SM,
    paddingVertical: SPACING.XS,
    borderRadius: BORDER_RADIUS.SM,
  },
  productBrand: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
  productCategory: {
    fontSize: FONT_SIZE.XS,
    textTransform: 'capitalize',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  productPrice: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.BOLD,
  },
  productDescription: {
    fontSize: FONT_SIZE.SM,
    lineHeight: 22,
    marginBottom: SPACING.MD,
  },
  ingredientsContainer: {
    marginBottom: SPACING.MD,
  },
  ingredientsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.SM,
    gap: SPACING.XS,
  },
  ingredientsLabel: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
  ingredientsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.XS,
  },
  ingredientTag: {
    paddingHorizontal: SPACING.SM,
    paddingVertical: SPACING.XS,
    borderRadius: BORDER_RADIUS.SM,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  ingredientText: {
    fontSize: FONT_SIZE.XS,
    fontWeight: FONT_WEIGHT.MEDIUM,
  },
  buyButtonContainer: {
    borderRadius: BORDER_RADIUS.MD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.MD,
    borderRadius: BORDER_RADIUS.MD,
    gap: SPACING.XS,
  },
  buyButtonText: {
    color: 'white',
    fontSize: FONT_SIZE.MD,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
  },
}); 