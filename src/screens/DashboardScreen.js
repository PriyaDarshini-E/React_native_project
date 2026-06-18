import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Image,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SHADOWS } from '../theme/theme';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

// 5 related dummy advertisement banners
const AD_SLIDES = [
  {
    id: 1,
    title: 'Upgrade to Premium',
    desc: 'Get ad-free navigation and priority voice alerts.',
    colors: ['#6366F1', '#4F46E5'], // Indigo/Violet
    icon: 'star',
    actionText: 'Go Premium',
  },
  {
    id: 2,
    title: 'Safety First',
    desc: 'Never cross a closed gate arm. Stay safe, wait for green.',
    colors: ['#EF4444', '#DC2626'], // Coral Red
    icon: 'warning',
    actionText: 'Read Safety Rules',
  },
  {
    id: 3,
    title: 'IoT Sensor LC-22 Online',
    desc: 'New high-precision telemetry sensors added at Chromepet.',
    colors: ['#0D9488', '#0F766E'], // Teal/Emerald
    icon: 'settings-input-antenna',
    actionText: 'View Details',
  },
  {
    id: 4,
    title: 'Share Gate Status',
    desc: 'Help friends avoid level crossing delays. Share app now!',
    colors: ['#F59E0B', '#D97706'], // Amber
    icon: 'share',
    actionText: 'Share App',
  },
  {
    id: 5,
    title: 'Monsoon delays active',
    desc: 'Expect extra gate wait times during heavy rain alerts.',
    colors: ['#2563EB', '#1D4ED8'], // Blue
    icon: 'cloud-queue',
    actionText: 'Check Alerts',
  },
];

export default function DashboardScreen() {
  const [activeAd, setActiveAd] = useState(0);
  const scrollViewRef = useRef(null);

  // Auto-scroll logic for Step 3 ads (4-second delay)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAd((prev) => (prev + 1) % AD_SLIDES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Step 1 & 2: Header Section (Welcome with Username + Alert on Right) */}
        <View style={styles.headerRow}>
          <View style={styles.welcomeInfo}>
            <Text style={styles.welcomeText}>Welcome,</Text>
            <Text style={styles.usernameText}>Rahul Sharma!</Text>
            
            {/* Logo (removed white background) & Project Name Row */}
            <View style={styles.brandRow}>
              <View style={styles.logoWrapper}>
                <Image
                  source={require('../../assets/logo.jpg')}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.brandText}>TrainGateView</Text>
            </View>
          </View>

          {/* Step 2: Right Top Corner Alert or Notification */}
          <TouchableOpacity style={styles.notificationBtn} activeOpacity={0.7}>
            <MaterialIcons name="notifications-none" size={26} color="#1E293B" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* Step 3: Auto slide with 5 advertisement images/panels */}
        <View style={styles.carouselContainer}>
          <LinearGradient
            colors={AD_SLIDES[activeAd].colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.adCard}
          >
            <View style={styles.adContent}>
              <View style={styles.adTextSide}>
                <Text style={styles.adTitle}>{AD_SLIDES[activeAd].title}</Text>
                <Text style={styles.adDesc}>{AD_SLIDES[activeAd].desc}</Text>
                <TouchableOpacity style={styles.adActionBtn}>
                  <Text style={styles.adActionBtnText}>{AD_SLIDES[activeAd].actionText}</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.adIconSide}>
                <MaterialIcons name={AD_SLIDES[activeAd].icon} size={48} color="rgba(255,255,255,0.75)" />
              </View>
            </View>

            {/* Pagination dots indicator */}
            <View style={styles.paginationDots}>
              {AD_SLIDES.map((slide, idx) => (
                <View
                  key={slide.id}
                  style={[
                    styles.dot,
                    activeAd === idx ? styles.activeDot : styles.inactiveDot
                  ]}
                />
              ))}
            </View>
          </LinearGradient>
        </View>

        {/* Spacer requested: "in between of step 3 and step 4 leave some space ill say it later" */}
        <View style={styles.spacePlaceholder}>
          <Text style={styles.spaceText}>[ Empty Space - Future Gate Features Screen Modules ]</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC', // Step 1 Theme: Light slate background (different from dark login)
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
    marginTop: 8,
  },
  welcomeInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  usernameText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...SHADOWS.sm,
  },
  logoWrapper: {
    width: 24,
    height: 24,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'transparent', // No white square background
    marginRight: 8,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  brandText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0F766E', // Fresh Teal color theme accent
  },
  notificationBtn: {
    backgroundColor: '#FFF',
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    position: 'relative',
    ...SHADOWS.sm,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  carouselContainer: {
    width: '100%',
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    ...SHADOWS.md,
  },
  adCard: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  adContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  adTextSide: {
    flex: 1,
    marginRight: 10,
  },
  adTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  adDesc: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
    lineHeight: 14,
  },
  adActionBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  adActionBtnText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  adIconSide: {
    paddingLeft: 10,
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  dot: {
    height: 5,
    borderRadius: 2.5,
    marginHorizontal: 3,
  },
  activeDot: {
    width: 14,
    backgroundColor: '#fff',
  },
  inactiveDot: {
    width: 5,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  // Spacing requested: "leave some space in between step 3 and step 4"
  spacePlaceholder: {
    width: '100%',
    height: height * 0.44, // Generous empty space placeholder
    borderRadius: 16,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    marginTop: 10,
  },
  spaceText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
