import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StatusBar,
  NativeSyntheticEvent,
  NativeScrollEvent,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface Onboarding {
  id: string;
  title: string;
  description: string;
  image: any;
}

const onboardingData: Onboarding[] = [
  {
    id: '1',
    title: 'Welcome to Udrick - Your Dream Home Awaits',
    description:
      'Whether you Buy or Rent!\n\nUdrick connects you with trusted sellers and landlords in a seamless & transparent way.',
    image: require('../assets/slide1.jpg'),
  },
  {
    id: '2',
    title: 'Seamless Experience – Buy or Rent with Ease',
    description:
      'Connect directly with sellers and landlords. No middlemen, no stress.',
    image: require('../assets/slide2.jpg'),
  },
  {
    id: '3',
    title: 'Secure Transactions & Easy Documentation',
    description:
      'Safe payments, digital documentation & verified listings – all in one place.',
    image: require('../assets/slide3.jpg'),
  },
];

const OnboardingScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    }
  };

  const handleGetStarted = () => {
    console.log('Get Started');
    // navigation.replace('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
       <StatusBar barStyle="dark-content" />

  {/* IMAGE SLIDER */}
  <FlatList
    ref={flatListRef}
    data={onboardingData}
    horizontal
    pagingEnabled
    showsHorizontalScrollIndicator={false}
    onMomentumScrollEnd={onScrollEnd}
    keyExtractor={item => item.id}
    renderItem={({ item }) => (
      <View style={{ width, height: '100%' }}>
        <Image
          source={item.image}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
    )}
  />

  {/* FIXED BOTTOM CARD */}
  <View style={styles.bottomCard}>
    <View style={styles.textSection}>
      <Text style={styles.title}>{onboardingData[currentIndex].title}</Text>
      <Text style={styles.description}>
        {onboardingData[currentIndex].description}
      </Text>
    </View>
  </View>

  {/* FIXED DOTS + BUTTONS AT THE VERY BOTTOM */}
  <View style={styles.bottomControls}>
    {currentIndex === onboardingData.length - 1 ? (
      <TouchableOpacity
        onPress={handleGetStarted}
        style={styles.getStartedButton}
      >
        <Text style={styles.getStartedText}>Get Started</Text>
      </TouchableOpacity>
    ) : (
      <>
        <View style={styles.dotContainer}>
          {onboardingData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentIndex && styles.activeDot,
              ]}
            />
          ))}
        </View>

        <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </>
    )}
  </View>
</SafeAreaView>


  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  imageCard: {
    width: '100%',
    height: '100%',
  },

  image: {
    width: '100%',
    height: '80%',
  },

  textSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    lineHeight: 26,
    marginBottom: 12,
  },

  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 22,
  },

  bottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },

  bottomCard: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '30%',
    backgroundColor: '#FFFFFF',
    paddingTop: 24,
    paddingBottom: 32,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,

    // Shadow (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,

    // Shadow (Android)
    elevation: 10,
  },

  dotContainer: {
    flexDirection: 'row',
    gap: 8,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
  },

  activeDot: {
    width: 24,
    backgroundColor: '#8B7355',
  },

  nextButton: {
    backgroundColor: '#8B7355',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },

  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  getStartedButton: {
    flex: 1,
    backgroundColor: '#8B7355',
    paddingVertical: 16,
    borderRadius: 28,
    alignItems: 'center',
  },

  getStartedText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
  
export default OnboardingScreen;