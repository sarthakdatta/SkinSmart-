import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/ThemedText';
import { Colors } from '@/constants/Colors';

interface ParallaxScrollViewProps {
  children: React.ReactNode;
  headerBackgroundColor?: string;
  headerMinHeight?: number;
  headerMaxHeight?: number;
  headerTitle?: string;
  headerTitleStyle?: any;
  headerLeftComponent?: React.ReactNode;
  headerRightComponent?: React.ReactNode;
  parallaxHeaderHeight?: number;
  stickyHeaderHeight?: number;
  stickyHeaderIndices?: number[];
  onScroll?: (event: any) => void;
  scrollEventThrottle?: number;
  showsVerticalScrollIndicator?: boolean;
  style?: any;
  contentContainerStyle?: any;
}

export default function ParallaxScrollView({
  children,
  headerBackgroundColor = Colors.light.background,
  headerMinHeight = 60,
  headerMaxHeight = 200,
  headerTitle,
  headerTitleStyle,
  headerLeftComponent,
  headerRightComponent,
  parallaxHeaderHeight = 200,
  stickyHeaderHeight = 60,
  stickyHeaderIndices,
  onScroll,
  scrollEventThrottle = 16,
  showsVerticalScrollIndicator = false,
  style,
  contentContainerStyle,
}: ParallaxScrollViewProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const scrollY = useRef(new Animated.Value(0)).current;
  const [headerHeight] = useState(headerMaxHeight);

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, headerHeight],
    outputRange: [0, -headerHeight],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, headerHeight / 2, headerHeight],
    outputRange: [1, 0.5, 0],
    extrapolate: 'clamp',
  });

  const titleTranslateY = scrollY.interpolate({
    inputRange: [0, headerHeight / 2, headerHeight],
    outputRange: [0, -20, -40],
    extrapolate: 'clamp',
  });

  const titleOpacity = scrollY.interpolate({
    inputRange: [0, headerHeight / 2, headerHeight],
    outputRange: [1, 0.5, 0],
    extrapolate: 'clamp',
  });

  const stickyHeaderTranslateY = scrollY.interpolate({
    inputRange: [0, headerHeight],
    outputRange: [headerHeight, 0],
    extrapolate: 'clamp',
  });

  const stickyHeaderOpacity = scrollY.interpolate({
    inputRange: [0, headerHeight / 2, headerHeight],
    outputRange: [0, 0.5, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={[styles.container, style]}>
      {/* Parallax Header */}
      <Animated.View
        style={[
          styles.parallaxHeader,
          {
            height: headerHeight,
            backgroundColor: headerBackgroundColor,
            transform: [{ translateY: headerTranslateY }],
            opacity: headerOpacity,
          },
        ]}>
        <View style={[styles.headerContent, { paddingTop: insets.top }]}>
          {headerLeftComponent && (
            <View style={styles.headerLeft}>{headerLeftComponent}</View>
          )}
          
          {headerTitle && (
            <Animated.View
              style={[
                styles.headerTitleContainer,
                {
                  transform: [{ translateY: titleTranslateY }],
                  opacity: titleOpacity,
                },
              ]}>
              <ThemedText style={[styles.headerTitle, headerTitleStyle]}>
                {headerTitle}
              </ThemedText>
            </Animated.View>
          )}
          
          {headerRightComponent && (
            <View style={styles.headerRight}>{headerRightComponent}</View>
          )}
        </View>
      </Animated.View>

      {/* Sticky Header */}
      <Animated.View
        style={[
          styles.stickyHeader,
          {
            height: stickyHeaderHeight,
            backgroundColor: headerBackgroundColor,
            transform: [{ translateY: stickyHeaderTranslateY }],
            opacity: stickyHeaderOpacity,
          },
        ]}>
        <View style={[styles.stickyHeaderContent, { paddingTop: insets.top }]}>
          {headerLeftComponent && (
            <View style={styles.headerLeft}>{headerLeftComponent}</View>
          )}
          
          {headerTitle && (
            <View style={styles.stickyHeaderTitleContainer}>
              <ThemedText style={[styles.stickyHeaderTitle, headerTitleStyle]}>
                {headerTitle}
              </ThemedText>
            </View>
          )}
          
          {headerRightComponent && (
            <View style={styles.headerRight}>{headerRightComponent}</View>
          )}
        </View>
      </Animated.View>

      {/* ScrollView */}
      <Animated.ScrollView
        style={[styles.scrollView, { paddingTop: headerHeight }]}
        contentContainerStyle={contentContainerStyle}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true, listener: onScroll }
        )}
        scrollEventThrottle={scrollEventThrottle}
        showsVerticalScrollIndicator={showsVerticalScrollIndicator}
        stickyHeaderIndices={stickyHeaderIndices}>
        {children}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  parallaxHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  headerLeft: {
    flex: 1,
    alignItems: 'flex-start',
  },
  headerTitleContainer: {
    flex: 2,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerRight: {
    flex: 1,
    alignItems: 'flex-end',
  },
  stickyHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  stickyHeaderContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  stickyHeaderTitleContainer: {
    flex: 2,
    alignItems: 'center',
  },
  stickyHeaderTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
});
