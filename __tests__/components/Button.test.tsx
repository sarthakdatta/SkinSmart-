import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import { Button } from '../../components/ui/Button';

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

describe('Button Component', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with default props', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} />
    );

    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={mockOnPress} />
    );

    fireEvent.press(getByText('Test Button'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('renders with different variants', () => {
    const { getByText, rerender } = render(
      <Button title="Primary" onPress={mockOnPress} variant="primary" />
    );

    expect(getByText('Primary')).toBeTruthy();

    rerender(
      <Button title="Secondary" onPress={mockOnPress} variant="secondary" />
    );
    expect(getByText('Secondary')).toBeTruthy();
  });

  it('renders with different sizes', () => {
    const { getByText } = render(
      <Button title="Large Button" onPress={mockOnPress} size="large" />
    );

    expect(getByText('Large Button')).toBeTruthy();
  });

  it('renders with icon', () => {
    const { getByText } = render(
      <Button 
        title="Button with Icon" 
        onPress={mockOnPress} 
        icon={<div>Icon</div>}
      />
    );

    expect(getByText('Button with Icon')).toBeTruthy();
  });

  it('is disabled when disabled prop is true', () => {
    const { getByText } = render(
      <Button title="Disabled Button" onPress={mockOnPress} disabled />
    );

    const button = getByText('Disabled Button');
    fireEvent.press(button);
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('shows loading state', () => {
    const { getByText } = render(
      <Button title="Loading Button" onPress={mockOnPress} loading />
    );

    expect(getByText('Loading Button')).toBeTruthy();
  });
}); 