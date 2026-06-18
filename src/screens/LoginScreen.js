import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SHADOWS } from '../theme/theme';
import { useNavigation } from '../navigation/NavigationContext';
import { MaterialIcons, FontAwesome5, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');
const isSmallScreen = width < 375;
const logoSize = Math.min(width * 0.28, 110);

export default function LoginScreen() {
  const { navigate } = useNavigation();
  
  // Step 3: Initialize with dummy data
  const [email, setEmail] = useState('demo@traingateview.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Step 4: Focus tracking state for inputs
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const handleLogin = () => {
    navigate('MAIN');
  };

  return (
    <LinearGradient
      // Step 1: Lighter background colors (rich deep indigo/purple space gradient)
      colors={['#0C0E24', '#191742', '#100E30']}
      style={styles.container}
    >
      {/* Enhanced background glow spots */}
      <View style={[styles.glowCircle, styles.glowTopLeft]} />
      <View style={[styles.glowCircle, styles.glowBottomRight]} />

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {/* Header Section */}
            <View style={styles.brandContainer}>
              <View style={styles.logoOutline}>
                <Image
                  source={require('../../assets/logo.jpg')}
                  style={styles.logo}
                  resizeMode="cover"
                />
              </View>
              
              {/* Brand Title: TrainGateView (Capitalised T, G, V) */}
              <View style={styles.titleRow}>
                <Text style={styles.titleWhite}>TrainGate</Text>
                <Text style={styles.titleBlue}>View</Text>
              </View>

              {/* Indicator bar: — • — */}
              <View style={styles.indicatorContainer}>
                <View style={styles.indicatorLine} />
                <View style={styles.indicatorDot} />
                <View style={styles.indicatorLine} />
              </View>

              <Text style={styles.slogan}>
                Know Railway Gate Status{'\n'}Before You Reach
              </Text>
            </View>

            {/* Login Glowing Glass Card */}
            <View style={styles.glassCard}>
              {/* Step 2: Welcoming title centered */}
              <Text style={styles.welcomeTitle}>Welcome Back!</Text>
              <Text style={styles.welcomeSubtitle}>Sign in to continue your journey</Text>

              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email Address</Text>
                {/* Step 4: Border type changes dynamically on focus */}
                <View 
                  style={[
                    styles.inputBox, 
                    isEmailFocused && styles.inputBoxFocused
                  ]}
                >
                  <Feather 
                    name="mail" 
                    size={18} 
                    color={isEmailFocused ? '#818CF8' : '#6366F1'} 
                    style={styles.inputIcon} 
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="youremail@example.com"
                    placeholderTextColor="rgba(255, 255, 255, 0.25)"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onFocus={() => setIsEmailFocused(true)}
                    onBlur={() => setIsEmailFocused(false)}
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <View style={styles.passwordLabelRow}>
                  <Text style={styles.inputLabel}>Password</Text>
                  <TouchableOpacity>
                    <Text style={styles.forgotText}>Forgot Password?</Text>
                  </TouchableOpacity>
                </View>
                {/* Step 4: Border type changes dynamically on focus */}
                <View 
                  style={[
                    styles.inputBox, 
                    isPasswordFocused && styles.inputBoxFocused
                  ]}
                >
                  <Feather 
                    name="lock" 
                    size={18} 
                    color={isPasswordFocused ? '#818CF8' : '#6366F1'} 
                    style={styles.inputIcon} 
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="•••••••••"
                    placeholderTextColor="rgba(255, 255, 255, 0.25)"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                    autoCapitalize="none"
                    onFocus={() => setIsPasswordFocused(true)}
                    onBlur={() => setIsPasswordFocused(false)}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Feather
                      name={showPassword ? 'eye' : 'eye-off'}
                      size={18}
                      color="rgba(255, 255, 255, 0.35)"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Remember Me checkbox */}
              <TouchableOpacity
                style={styles.checkboxContainer}
                activeOpacity={0.8}
                onPress={() => setRememberMe(!rememberMe)}
              >
                <View style={[styles.checkboxSquare, rememberMe && styles.checkboxSquareChecked]}>
                  {rememberMe && <Feather name="check" size={12} color="#fff" />}
                </View>
                <Text style={styles.checkboxLabel}>Remember me</Text>
              </TouchableOpacity>

              {/* Sign In button with gradient */}
              <TouchableOpacity
                style={styles.submitBtnContainer}
                activeOpacity={0.85}
                onPress={handleLogin}
              >
                <LinearGradient
                  colors={['#7C3AED', '#3B82F6']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.submitGradient}
                >
                  <View style={styles.submitBtnContent}>
                    <Text style={styles.submitBtnText}>Sign In</Text>
                    <Feather name="arrow-right" size={18} color="#fff" style={styles.arrowIcon} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* OR separator */}
              <View style={styles.orContainer}>
                <View style={styles.orLine} />
                <Text style={styles.orText}>OR</Text>
                <View style={styles.orLine} />
              </View>

              {/* Google login option */}
              <TouchableOpacity style={styles.googleBtn} activeOpacity={0.85} onPress={handleLogin}>
                <Image
                  source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg' }}
                  style={styles.googleIcon}
                  resizeMode="contain"
                />
                <Text style={styles.googleBtnText}>Continue with Google</Text>
              </TouchableOpacity>

              {/* Sign up prompt footer */}
              <View style={styles.signupPromptRow}>
                <Text style={styles.signupPromptText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => navigate('REGISTER')}>
                  <Text style={styles.signupLink}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  glowCircle: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.22,
  },
  glowTopLeft: {
    backgroundColor: '#7C3AED',
    top: -60,
    left: -60,
  },
  glowBottomRight: {
    backgroundColor: '#3B82F6',
    bottom: -60,
    right: -60,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: height * 0.03,
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: height * 0.02,
  },
  logoOutline: {
    width: logoSize,
    height: logoSize,
    borderRadius: logoSize / 2,
    borderWidth: 1.5,
    borderColor: '#5B4CF5',
    overflow: 'hidden',
    backgroundColor: '#fff',
    ...SHADOWS.md,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  titleWhite: {
    fontSize: isSmallScreen ? 26 : 30,
    fontWeight: '800',
    color: '#fff',
  },
  titleBlue: {
    fontSize: isSmallScreen ? 26 : 30,
    fontWeight: '800',
    color: '#3B82F6',
  },
  indicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  indicatorLine: {
    width: 24,
    height: 1.5,
    backgroundColor: '#5B4CF5',
    opacity: 0.8,
  },
  indicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#5B4CF5',
    marginHorizontal: 6,
  },
  slogan: {
    fontSize: 13,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 18,
    fontWeight: '500',
  },
  // Step 2: Glowing glass card container with violet border and outer shadow glow
  glassCard: {
    backgroundColor: 'rgba(16, 14, 34, 0.72)',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: 'rgba(91, 76, 245, 0.35)', // Glowing violet border
    width: '100%',
    maxWidth: 450,
    paddingHorizontal: isSmallScreen ? 18 : 24,
    paddingVertical: isSmallScreen ? 24 : 28,
    // Outer shadow glow (matching iOS/Web shadow style)
    shadowColor: '#5B4CF5',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.38,
    shadowRadius: 18,
    // Elevation for Android
    elevation: 8,
  },
  // Step 2: Centered titles
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 20,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 6,
  },
  forgotText: {
    fontSize: 11,
    color: '#5B4CF5',
    fontWeight: '500',
  },
  // Step 4: Basic input box layout
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 12,
    height: 48,
    paddingHorizontal: 12,
    transition: 'border-color 0.2s, box-shadow 0.2s', // Web transitions compatibility
  },
  // Step 4: Focused input box glowing style
  inputBoxFocused: {
    borderColor: '#818CF8', // Bright glowing indigo border
    backgroundColor: 'rgba(129, 140, 248, 0.03)',
    // Optional glow style
    shadowColor: '#818CF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  inputIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    height: '100%',
  },
  eyeIcon: {
    padding: 6,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkboxSquare: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  checkboxSquareChecked: {
    borderColor: '#5B4CF5',
    backgroundColor: '#5B4CF5',
  },
  checkboxLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  submitBtnContainer: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 18,
    ...SHADOWS.md,
  },
  submitGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  arrowIcon: {
    marginLeft: 8,
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 14,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  orText: {
    fontSize: 11,
    color: '#475569',
    marginHorizontal: 12,
    fontWeight: 'bold',
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.01)',
    borderWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 12,
    height: 48,
    marginBottom: 18,
  },
  googleIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
  },
  googleBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  signupPromptRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  signupPromptText: {
    fontSize: 12,
    color: '#64748B',
  },
  signupLink: {
    fontSize: 12,
    color: '#5B4CF5',
    fontWeight: 'bold',
  },
});
