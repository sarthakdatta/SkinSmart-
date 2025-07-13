import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import ModernButton from './ModernButton';
import ModernCard from './ModernCard';

export default function ThemeExample() {
  const { theme, colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        Theme Example ({theme} mode)
      </Text>
      
      <ModernCard variant="elevated" padding="large" style={styles.card}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          Modern Card
        </Text>
        <Text style={[styles.cardText, { color: colors.textSecondary }]}>
          This card automatically adapts to light and dark mode using the new theme system.
        </Text>
        
        <View style={styles.buttonContainer}>
          <ModernButton
            title="Primary Button"
            onPress={() => console.log('Primary pressed')}
            variant="primary"
            style={styles.button}
          />
          
          <ModernButton
            title="Secondary Button"
            onPress={() => console.log('Secondary pressed')}
            variant="secondary"
            style={styles.button}
          />
          
          <ModernButton
            title="Outline Button"
            onPress={() => console.log('Outline pressed')}
            variant="outline"
            style={styles.button}
          />
          
          <ModernButton
            title="Gradient Button"
            onPress={() => console.log('Gradient pressed')}
            variant="gradient"
            style={styles.button}
          />
        </View>
      </ModernCard>
      
      <ModernCard variant="glass" padding="medium" style={styles.card}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>
          Glass Effect Card
        </Text>
        <Text style={[styles.cardText, { color: colors.textSecondary }]}>
          This card uses a glassmorphism effect that works in both light and dark modes.
        </Text>
      </ModernCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    marginBottom: 8,
  },
}); 