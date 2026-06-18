import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SHADOWS } from '../theme/theme';
import { useNavigation } from '../navigation/NavigationContext';
import { MaterialIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Adaptive dimensions based on screen width
const isSmallScreen = width < 375;
const logoSize = Math.min(width * 0.28, 110);

const FEATURES = [
  {
    id: 0,
    title: 'Live Gate Status',
    description: 'Monitor level crossing gates in real-time. Avoid delays by seeing whether gates are Open or Closed.',
    icon: 'traffic',
    iconColor: COLORS.primary,
  },
  {
    id: 1,
    title: 'Smart Countdown',
    description: 'Exact timing predictions for gate opening and closing, powered by live train movement data.',
    icon: 'hourglass-empty',
    iconColor: COLORS.warning,
  },
  {
    id: 2,
    title: 'Instant Detour Alerts',
    description: 'Receive smart warning push notifications 5 minutes before crossing gates close on your route.',
    icon: 'notifications-active',
    iconColor: COLORS.accent,
  },
];

export default function WelcomeScreen() {
  const { navigate } = useNavigation();
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % FEATURES.length);
    }, 3000); // Switches features every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header Row with Skip */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.skipBtn} 
          onPress={() => navigate('LOGIN')}
          accessibilityLabel="Go to login page"
        >
          <Text style={styles.skipText}>Skip</Text>
          <MaterialIcons name="chevron-right" size={18} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Step 1: Welcome Logo & Title */}
        <View style={styles.brandContainer}>
          <View style={styles.logoCircle}>
            <Image
              source={require('../../assets/logo.jpg')}
              style={styles.logo}
              resizeMode="cover"
            />
          </View>
          <Text style={styles.title}>TrainGateView</Text>
          <Text style={styles.subtitle}>Smart Railway Crossing Alerts</Text>
        </View>

        {/* Step 2: Key Features Interactive Section */}
        <View style={styles.showcaseCard}>
          <Text style={styles.sectionHeader}>Key Features</Text>
          
          <View style={styles.featureContent}>
            <View style={[styles.iconWrapper, { backgroundColor: FEATURES[activeFeature].iconColor + '15' }]}>
              <MaterialIcons
                name={FEATURES[activeFeature].icon}
                size={34}
                color={FEATURES[activeFeature].iconColor}
              />
            </View>
            <Text style={styles.featureTitle}>{FEATURES[activeFeature].title}</Text>
            <Text style={styles.featureDesc}>{FEATURES[activeFeature].description}</Text>
          </View>

          {/* Indicators / Feature Tabs */}
          <View style={styles.tabsRow}>
            {FEATURES.map((feat) => (
              <TouchableOpacity
                key={feat.id}
                style={[
                  styles.tabButton,
                  activeFeature === feat.id && { 
                    borderColor: feat.iconColor, 
                    backgroundColor: feat.iconColor + '10' 
                  },
                ]}
                onPress={() => setActiveFeature(feat.id)}
              >
                <MaterialIcons
                  name={feat.icon}
                  size={18}
                  color={activeFeature === feat.id ? feat.iconColor : COLORS.textMuted}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Step 2 Continued: Login button at bottom */}
        <View style={styles.footerContainer}>
          <TouchableOpacity 
            style={styles.loginBtn} 
            onPress={() => navigate('LOGIN')}
            activeOpacity={0.85}
          >
            <MaterialIcons name="login" size={18} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.loginBtnText}>Log In to Account</Text>
          </TouchableOpacity>
          
          <Text style={styles.versionLabel}>Version 1.0.0 • Mobile UI Shell</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: height * 0.015,
    paddingBottom: 4,
    height: 50,
    alignItems: 'center',
  },
  skipBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  skipText: {
    color: COLORS.textSecondary,
    fontWeight: '600',
    fontSize: 13,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: height * 0.03,
  },
  brandContainer: {
    alignItems: 'center',
    marginTop: height * 0.02,
    marginBottom: height * 0.03,
  },
  logoCircle: {
    width: logoSize,
    height: logoSize,
    borderRadius: logoSize / 2,
    borderWidth: 2.5,
    borderColor: COLORS.primary,
    overflow: 'hidden',
    backgroundColor: '#fff',
    ...SHADOWS.md,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  title: {
    ...TYPOGRAPHY.h1,
    fontSize: isSmallScreen ? 24 : 28,
    marginTop: 12,
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  showcaseCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    width: '100%',
    maxWidth: 450, // Limits width on tablet/web
    padding: isSmallScreen ? 18 : 22,
    alignItems: 'center',
    marginBottom: height * 0.03,
    ...SHADOWS.md,
  },
  sectionHeader: {
    ...TYPOGRAPHY.caption,
    fontSize: 10,
    letterSpacing: 2,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    marginBottom: isSmallScreen ? 12 : 16,
  },
  featureContent: {
    alignItems: 'center',
    minHeight: 140,
    justifyContent: 'center',
    width: '100%',
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: '#fff',
    marginBottom: 6,
    textAlign: 'center',
  },
  featureDesc: {
    ...TYPOGRAPHY.body,
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 8,
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
    paddingTop: 16,
    width: '100%',
  },
  tabButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
  footerContainer: {
    width: '100%',
    maxWidth: 450,
    alignItems: 'center',
  },
  loginBtn: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    height: 50,
    width: '100%',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    ...SHADOWS.md,
  },
  loginBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  versionLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
  },
});
