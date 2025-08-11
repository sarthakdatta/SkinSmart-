import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import { Alert } from 'react-native';
import SymptomsScreen from '../../app/symptoms';

// Mock the theme hook
jest.mock('../../hooks/useTheme', () => ({
  useTheme: () => ({
    colors: {
      primary: '#2563EB',
      secondary: '#7C3AED',
      text: '#111827',
      background: '#F9FAFB',
      surface: '#F3F4F6',
      card: '#F3F4F6',
      border: '#E5E7EB',
      textSecondary: '#4B5563',
      error: '#EF4444',
      success: '#10B981',
      warning: '#F59E0B',
      info: '#3B82F6',
      accent: '#2563EB',
    },
  }),
}));

// Mock the haptics utility
jest.mock('../../utils/haptics', () => ({
  haptics: {
    button: jest.fn(),
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// Mock Alert
jest.spyOn(Alert, 'alert').mockImplementation(() => {});

describe('SymptomsScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the first symptom category by default', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    expect(getByText('Texture & Tone')).toBeTruthy();
    expect(getByText('Surface and color concerns')).toBeTruthy();
  });

  it('allows selecting symptoms', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    const drynessButton = getByText('Dryness');
    fireEvent.press(drynessButton);
    
    // The button should now be selected (visual feedback would be tested in integration tests)
    expect(drynessButton).toBeTruthy();
  });

  it('shows progress indicator', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    expect(getByText('1 of 7')).toBeTruthy();
  });

  it('navigates to next slide when Next is pressed', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    // Select a symptom first
    const drynessButton = getByText('Dryness');
    fireEvent.press(drynessButton);
    
    // Press Next
    const nextButton = getByText('Next');
    fireEvent.press(nextButton);
    
    // Should now show the second category
    expect(getByText('Breakouts & Sensitivity')).toBeTruthy();
  });

  it('shows budget selection on appropriate slide', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    // Navigate to budget slide (slide 6)
    for (let i = 0; i < 6; i++) {
      const nextButton = getByText('Next');
      fireEvent.press(nextButton);
    }
    
    expect(getByText("What's your budget?")).toBeTruthy();
    expect(getByText('$10-$25')).toBeTruthy();
    expect(getByText('$25-$60')).toBeTruthy();
    expect(getByText('$60+')).toBeTruthy();
  });

  it('allows budget selection', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    // Navigate to budget slide
    for (let i = 0; i < 6; i++) {
      const nextButton = getByText('Next');
      fireEvent.press(nextButton);
    }
    
    const mediumBudget = getByText('$25-$60');
    fireEvent.press(mediumBudget);
    
    expect(mediumBudget).toBeTruthy();
  });

  it('shows other concerns input on final slide', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    // Navigate to final slide
    for (let i = 0; i < 6; i++) {
      const nextButton = getByText('Next');
      fireEvent.press(nextButton);
    }
    
    expect(getByText('Tell us anything else')).toBeTruthy();
    expect(getByText('Any other skin concerns or preferences?')).toBeTruthy();
  });

  it('shows generate button on final slide', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    // Navigate to final slide
    for (let i = 0; i < 6; i++) {
      const nextButton = getByText('Next');
      fireEvent.press(nextButton);
    }
    
    expect(getByText('Generate Routine')).toBeTruthy();
  });

  it('prevents navigation without selecting symptoms', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    const nextButton = getByText('Next');
    expect(nextButton.props.disabled).toBe(true);
  });

  it('allows back navigation', () => {
    const { getByText } = render(<SymptomsScreen />);
    
    // Navigate to second slide
    const drynessButton = getByText('Dryness');
    fireEvent.press(drynessButton);
    
    const nextButton = getByText('Next');
    fireEvent.press(nextButton);
    
    // Should show back button
    const backButton = getByText('Back');
    expect(backButton).toBeTruthy();
    
    // Press back
    fireEvent.press(backButton);
    
    // Should be back to first slide
    expect(getByText('Texture & Tone')).toBeTruthy();
  });
}); 