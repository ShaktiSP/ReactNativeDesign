import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';

type UserType = 'student' | 'parent' | null;

export function NextScreen ({ navigation }:any) {
  const [selectedType, setSelectedType] = useState<UserType>(null);

  const handleContinue = () => {
     navigation.navigate('Profile')
    // if (selectedType) {
    //   console.log('Selected user type:', selectedType);
    //   // Navigate to next screen
    // }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Let's Get to{'\n'}Know You</Text>
          <Text style={styles.subtitle}>
            Choose the option that best describes you.
          </Text>
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {/* Student Option */}
          <TouchableOpacity
            style={[
              styles.option,
              selectedType === 'student' && styles.optionSelected,
            ]}
            onPress={() => setSelectedType('student')}
            activeOpacity={0.7}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionIcon}>🎓</Text>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>I'm a Student</Text>
                <Text style={styles.optionDescription}>
                  I want to study, earn rewards,{'\n'}and track progress.
                </Text>
              </View>
            </View>
            <View
              style={[
                styles.radioButton,
                selectedType === 'student' && styles.radioButtonSelected,
              ]}
            >
              {selectedType === 'student' && (
                <View style={styles.radioButtonInner} />
              )}
            </View>
          </TouchableOpacity>

          {/* Parent Option */}
          <TouchableOpacity
            style={[
              styles.option,
              selectedType === 'parent' && styles.optionSelected,
            ]}
            onPress={() => setSelectedType('parent')}
            activeOpacity={0.7}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionIcon}>👨‍👩‍👧</Text>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>I'm a Parent</Text>
                <Text style={styles.optionDescription}>
                  I want to track my child's{'\n'}learning and guide their growth.
                </Text>
              </View>
            </View>
            <View
              style={[
                styles.radioButton,
                selectedType === 'parent' && styles.radioButtonSelected,
              ]}
            >
              {selectedType === 'parent' && (
                <View style={styles.radioButtonInner} />
              )}
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedType && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedType}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
        <Text style={styles.footerHint}>
          This helps personalize your learning journey!
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2d1b69',
    marginBottom: 8,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 32,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  optionSelected: {
    borderColor: '#7c3aed',
    backgroundColor: '#f3f0ff',
  },
  optionContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionIcon: {
    fontSize: 40,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d0d0d0',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  radioButtonSelected: {
    borderColor: '#7c3aed',
    backgroundColor: '#7c3aed',
  },
  radioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 8,
  },
  continueButton: {
    backgroundColor: '#7c3aed',
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footerHint: {
    textAlign: 'center',
    fontSize: 13,
    color: '#999',
  },
});

export default NextScreen;
  