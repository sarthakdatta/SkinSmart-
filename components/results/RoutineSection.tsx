import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { ProductRecommendation } from '../../types';
import { BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT, SPACING } from '../../utils/constants';
import { ProductCard } from './ProductCard';

interface RoutineSectionProps {
  title: string;
  icon: string;
  products: ProductRecommendation[];
  description: string;
}

/**
 * Routine section component for displaying morning/evening routines
 */
export const RoutineSection: React.FC<RoutineSectionProps> = ({
  title,
  icon,
  products,
  description,
}) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIcon}>
          <Ionicons name={icon as any} size={24} color={colors.primary} />
        </View>
        <View style={styles.sectionInfo}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {title}
          </Text>
          <Text style={[styles.sectionDescription, { color: colors.textSecondary }]}>
            {description}
          </Text>
        </View>
      </View>
      
      <View style={styles.productsContainer}>
        {products.map((product, index) => (
          <ProductCard key={`${product.id}-${index}`} product={product} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.LG,
    marginHorizontal: SPACING.LG,
    marginBottom: SPACING.MD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    overflow: 'hidden',
    padding: SPACING.LG,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.LG,
  },
  sectionIcon: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MD,
  },
  sectionInfo: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.XL,
    fontWeight: FONT_WEIGHT.BOLD,
    marginBottom: SPACING.XS,
  },
  sectionDescription: {
    fontSize: FONT_SIZE.SM,
    lineHeight: 20,
  },
  productsContainer: {
    gap: SPACING.MD,
  },
}); 