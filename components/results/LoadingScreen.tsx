import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { FONT_SIZE, FONT_WEIGHT, SPACING } from '../../utils/constants';

interface LoadingScreenProps {
  loadingStep: number;
  loadingSteps: string[];
}

/**
 * Enhanced loading screen component with modern design and engaging animations
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  loadingStep,
  loadingSteps,
}) => {
  const { colors } = useTheme();
  
  // Animation refs
  const logoScaleAnim = useRef(new Animated.Value(0.8)).current;
  const logoOpacityAnim = useRef(new Animated.Value(0)).current;
  const logoRotationAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const stepOpacityAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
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

    // Pulse animation
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();

    // Progress bar animation
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start();

    return () => {
      rotationAnimation.stop();
      pulseAnimation.stop();
    };
  }, []);

  // Animate step text when step changes
  useEffect(() => {
    stepOpacityAnim.setValue(0);
    Animated.timing(stepOpacityAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [loadingStep]);

  const spin = logoRotationAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <LinearGradient
      colors={[colors.background, 'rgba(37, 99, 235, 0.05)', colors.background]}
      style={styles.container}
    >
      <View style={styles.loadingContainer}>
        {/* Animated Logo with Glow */}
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
          <LinearGradient
            colors={['rgba(37, 99, 235, 0.2)', 'rgba(124, 58, 237, 0.1)', 'transparent']}
            style={styles.logoGlow}
          />
          <Image 
            source={require('../../assets/images/logo.png')}
            style={styles.loadingLogo}
            resizeMode="contain"
          />
        </Animated.View>
        
        {/* Progress Section */}
        <View style={styles.progressSection}>
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { backgroundColor: colors.surface }]}>
              <Animated.View 
                style={[
                  styles.progressFill,
                  { width: progressWidth }
                ]} 
              />
            </View>
            <Text style={[styles.progressText, { color: colors.text }]}>
              {Math.round((loadingStep / loadingSteps.length) * 100)}%
            </Text>
          </View>

          {/* Current Step */}
          <Animated.Text
            style={[
              styles.loadingText,
              { 
                color: colors.text,
                opacity: stepOpacityAnim
              }
            ]}
          >
            {loadingSteps[loadingStep - 1] || "Initializing..."}
          </Animated.Text>
          
          <Text style={[styles.loadingSubtext, { color: colors.textSecondary }]}>
            This usually takes 10-15 seconds
          </Text>
        </View>

        {/* Enhanced Loading Dots */}
        <View style={styles.loadingDots}>
          {[0, 1, 2].map((index) => (
            <Animated.View
              key={index}
              style={[
                styles.dot,
                {
                  backgroundColor: colors.primary,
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

        {/* Decorative Elements */}
        <View style={styles.decorativeContainer}>
          <Animated.View
            style={[
              styles.decorativeCircle,
              {
                backgroundColor: colors.primary + '20',
                transform: [{ scale: pulseAnim }],
              }
            ]}
          />
          <Animated.View
            style={[
              styles.decorativeCircle,
              {
                backgroundColor: colors.secondary + '20',
                transform: [{ scale: pulseAnim }],
                marginLeft: SPACING.XL,
              }
            ]}
          />
        </View>
      </View>
    </LinearGradient>
  );
};

const SCREEN_WIDTH = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingHorizontal: SPACING.XL,
  },
  logoContainer: {
    marginBottom: SPACING.XL,
    position: 'relative',
  },
  logoGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    top: -20,
    left: -20,
  },
  loadingLogo: {
    width: 120,
    height: 120,
  },
  progressSection: {
    width: '100%',
    marginBottom: SPACING.XL,
  },
  progressContainer: {
    width: SCREEN_WIDTH * 0.8, // 80% of screen width
    alignSelf: 'center',
    marginBottom: SPACING.LG,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: SPACING.SM,
    width: '100%', // fill the container
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#5493eb',
    borderRadius: 4,
    shadowColor: '#5493eb',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 2,
  },
  progressText: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM,
    textAlign: 'center',
  },
  loadingText: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.MEDIUM,
    textAlign: 'center',
    marginBottom: SPACING.SM,
  },
  loadingSubtext: {
    fontSize: FONT_SIZE.SM,
    textAlign: 'center',
    marginBottom: SPACING.LG,
  },
  loadingDots: {
    flexDirection: 'row',
    gap: SPACING.SM,
    marginBottom: SPACING.XL,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  decorativeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  decorativeCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
}); 