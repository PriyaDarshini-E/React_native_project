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
  TextInput,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SHADOWS } from '../theme/theme';
import { useNavigation } from '../navigation/NavigationContext';
import { MaterialIcons, FontAwesome5, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';

// Dynamically import WebView for native platforms to prevent crash on web
let WebView = null;
if (Platform.OS !== 'web') {
  try {
    WebView = require('react-native-webview').WebView;
  } catch (e) {
    console.warn('WebView could not be loaded:', e);
  }
}

const { width, height } = Dimensions.get('window');

// Responsive dimension variables
const TRACK_WIDTH = Math.min(width - 40, 420);

// Advertisement slide banners
const AD_SLIDES = [
  {
    id: 1,
    title: 'Upgrade to Premium',
    desc: 'Get ad-free navigation and priority voice alerts.',
    colors: ['#6366F1', '#4F46E5'],
    icon: 'star',
    actionText: 'Go Premium',
  },
  {
    id: 2,
    title: 'Safety First',
    desc: 'Never cross a closed gate arm. Stay safe, wait for green.',
    colors: ['#EF4444', '#DC2626'],
    icon: 'warning',
    actionText: 'Read Safety Rules',
  },
  {
    id: 3,
    title: 'IoT Sensor LC-22 Online',
    desc: 'New high-precision telemetry sensors added at Chromepet.',
    colors: ['#0D9488', '#0F766E'],
    icon: 'settings-input-antenna',
    actionText: 'View Details',
  },
  {
    id: 4,
    title: 'Share Gate Status',
    desc: 'Help friends avoid level crossing delays. Share app now!',
    colors: ['#F59E0B', '#D97706'],
    icon: 'share',
    actionText: 'Share App',
  },
  {
    id: 5,
    title: 'Monsoon delays active',
    desc: 'Expect extra gate wait times during heavy rain alerts.',
    colors: ['#2563EB', '#1D4ED8'],
    icon: 'cloud-queue',
    actionText: 'Check Alerts',
  },
];

export default function DashboardScreen({ onNotificationPress }) {
  const { isDarkMode } = useNavigation();

  // Dynamic Theme Palette
  const theme = {
    background: isDarkMode ? '#0B0F19' : '#F8FAFC',
    card: isDarkMode ? '#161F30' : '#FFFFFF',
    border: isDarkMode ? '#23304A' : '#E2E8F0',
    textPrimary: isDarkMode ? '#FFFFFF' : '#0F172A',
    textSecondary: isDarkMode ? '#94A3B8' : '#64748B',
    textMuted: isDarkMode ? '#475569' : '#94A3B8',
    itemBorder: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : '#F1F5F9',
  };

  const [activeAd, setActiveAd] = useState(0);
  const webViewRef = useRef(null);

  // Map & Location states
  const [locationPermission, setLocationPermission] = useState(null);
  const [address, setAddress] = useState('Fetching location...');
  const [coords, setCoords] = useState({ latitude: 12.9249, longitude: 80.1245 }); // Default Tambaram
  const [mapQuery, setMapQuery] = useState('Tambaram Station');
  const [searchVal, setSearchVal] = useState('');
  const [loadingLocation, setLoadingLocation] = useState(true);

  // Recent Locations search inputs list
  const [recentLocations, setRecentLocations] = useState([
    {
      id: 1,
      title: 'Voyage Software Technologies Private Li...',
      subtitle: '3rd Cross Street, Phase-2, Thirumalai Nagar Anne...',
      latitude: 12.9204,
      longitude: 80.1198,
      favorite: false,
    },
    {
      id: 2,
      title: 'Vijayanagaram medavakkam',
      subtitle: '2nd Main Road, Vijayanagaram, Santhosapuram, M...',
      latitude: 12.9095,
      longitude: 80.1652,
      favorite: false,
    },
    {
      id: 3,
      title: 'Tambaram Sanatorium Bus Stand',
      subtitle: 'Unnamed Road, Subramaniam Rail Nagar, Tambar...',
      latitude: 12.9328,
      longitude: 80.1287,
      favorite: false,
    },
  ]);

  // Carousel timer loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAd((prev) => (prev + 1) % AD_SLIDES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Helper to dynamically reverse-geocode coordinates (supports Web via OSM Nominatim)
  const updateAddressFromCoords = async (latitude, longitude) => {
    try {
      if (Platform.OS !== 'web') {
        const response = await Location.reverseGeocodeAsync({ latitude, longitude });
        if (response && response.length > 0) {
          const current = response[0];
          const name = current.name || '';
          const street = current.street || '';
          const district = current.district || current.city || '';
          const finalAddr = `${name ? name + ', ' : ''}${street ? street + ', ' : ''}${district}`;
          setAddress(finalAddr || 'Location detected');
        } else {
          setAddress('Location detected');
        }
      } else {
        // Fetch from OSM Nominatim API for web geocoding to resolve coordinates to address
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
        );
        const data = await response.json();
        if (data && data.address) {
          const addr = data.address;
          const road = addr.road || addr.suburb || addr.neighbourhood || '';
          const city = addr.city || addr.town || addr.village || '';
          const state = addr.state || '';
          const finalAddr = [road, city, state].filter(Boolean).join(', ');
          setAddress(finalAddr || data.display_name || 'Location detected');
        } else {
          setAddress('Balaji Nagar, Tambaram, Chennai (Web)');
        }
      }
    } catch (error) {
      console.warn('Reverse geocode failed:', error);
      setAddress(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
    }
  };

  // Request Location permissions on mount
  useEffect(() => {
    const requestLocation = async () => {
      try {
        setLoadingLocation(true);
        const { status } = await Location.requestForegroundPermissionsAsync();
        setLocationPermission(status);

        if (status === 'granted') {
          const loc = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });
          const { latitude, longitude } = loc.coords;
          
          setCoords({ latitude, longitude });
          setMapQuery('Your Current Location');
          await updateAddressFromCoords(latitude, longitude);
        } else {
          // Fallback to coordinates from user screenshot
          setAddress('13, Roja Garden 2nd St, Balaji Nagar, Tamb... (Demo)');
          setCoords({ latitude: 12.9204, longitude: 80.1198 });
        }
      } catch (err) {
        console.warn('GPS tracking error:', err);
        setAddress('13, Roja Garden 2nd St, Balaji Nagar, Tamb... (Demo)');
        setCoords({ latitude: 12.9204, longitude: 80.1198 });
      } finally {
        setLoadingLocation(false);
      }
    };
    requestLocation();
  }, []);

  // Sync coords updates to the map inside the WebView/iframe dynamically
  useEffect(() => {
    const payload = JSON.stringify({
      type: 'UPDATE_COORDS',
      lat: coords.latitude,
      lng: coords.longitude,
      q: mapQuery,
    });

    if (Platform.OS === 'web') {
      if (webViewRef.current) {
        webViewRef.current.contentWindow?.postMessage(payload, '*');
      }
    } else {
      if (webViewRef.current) {
        webViewRef.current.postMessage(payload);
      }
    }
  }, [coords, mapQuery]);

  // Handle location item click in bottom sheet list
  const handleLocationSelect = (item) => {
    setSearchVal(item.title);
    setCoords({ latitude: item.latitude, longitude: item.longitude });
    setMapQuery(item.title);
    setAddress(item.subtitle || item.title);
  };

  // Toggle favorite status
  const toggleFavorite = (id) => {
    setRecentLocations((prev) =>
      prev.map((loc) => (loc.id === id ? { ...loc, favorite: !loc.favorite } : loc))
    );
  };

  // Trigger locating check
  const handleRecenter = async () => {
    if (locationPermission === 'granted') {
      try {
        setLoadingLocation(true);
        const loc = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = loc.coords;
        setCoords({ latitude, longitude });
        setMapQuery('Your Current Location');
        await updateAddressFromCoords(latitude, longitude);
      } catch (err) {
        console.warn('Failed to recenter:', err);
      } finally {
        setLoadingLocation(false);
      }
    }
  };

  // Interactive Leaflet wrapper using official Google Maps tileset
  const mapHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <style>
          html, body, #map {
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
            background-color: #F8FAFC;
          }
          /* Custom marker glow circle matching visual layout */
          .glow-pin {
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background-color: #10B981;
            border: 3.5px solid #ffffff;
            box-shadow: 0 0 12px rgba(16, 185, 129, 0.9);
          }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script>
          // Initialize Map
          const map = L.map('map', { 
            zoomControl: false, 
            attributionControl: false 
          }).setView([${coords.latitude}, ${coords.longitude}], 16);
          
          // Load Google Maps roadmap tiles directly for high-clarity street details
          L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
            maxZoom: 20
          }).addTo(map);

          const customIcon = L.divIcon({
            className: 'custom-div-icon',
            html: '<div class="glow-pin"></div>',
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          });

          let marker = L.marker([${coords.latitude}, ${coords.longitude}], { icon: customIcon }).addTo(map);
          marker.bindPopup("<b>" + "${mapQuery}" + "</b>").openPopup();
          
          // Coordinate change listener
          window.addEventListener('message', (e) => {
            try {
              const data = JSON.parse(e.data);
              if (data.type === 'UPDATE_COORDS') {
                map.setView([data.lat, data.lng], 16);
                marker.setLatLng([data.lat, data.lng]);
                marker.bindPopup("<b>" + data.q + "</b>").openPopup();
              }
            } catch (err) {}
          });
        </script>
      </body>
    </html>
  `;

  // Filter recent locations list based on search value
  const filteredRecent = recentLocations.filter(item => 
    item.title.toLowerCase().includes(searchVal.toLowerCase()) ||
    item.subtitle.toLowerCase().includes(searchVal.toLowerCase())
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* Header Section (Welcome with Username + Alert on Right) */}
        <View style={styles.headerRow}>
          <View style={styles.welcomeInfo}>
            <Text style={styles.welcomeText}>Welcome,</Text>
            <Text style={[styles.usernameText, { color: theme.textPrimary }]}>Rahul Sharma!</Text>
            
            <View style={[styles.brandRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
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

          <TouchableOpacity 
            style={[styles.notificationBtn, { backgroundColor: theme.card, borderColor: theme.border }]} 
            activeOpacity={0.7}
            onPress={onNotificationPress}
          >
            <MaterialIcons name="notifications-none" size={26} color={isDarkMode ? '#FFFFFF' : '#1E293B'} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>
 
         {/* Carousel slide banners */}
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
                 <TouchableOpacity 
                   style={styles.adActionBtn}
                   onPress={() => {
                     if (AD_SLIDES[activeAd].actionText === 'Check Alerts') {
                       onNotificationPress?.();
                     }
                   }}
                 >
                   <Text style={styles.adActionBtnText}>{AD_SLIDES[activeAd].actionText}</Text>
                 </TouchableOpacity>
               </View>
              <View style={styles.adIconSide}>
                <MaterialIcons name={AD_SLIDES[activeAd].icon} size={48} color="rgba(255,255,255,0.75)" />
              </View>
            </View>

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

        {/* MAP & LOCATION MODULE CARD (Replacing spacePlaceholder) */}
        <View style={[styles.mapCardFrame, { backgroundColor: theme.card, borderColor: theme.border }]}>
          
          {/* 1. Interactive map Webview container */}
          <View style={styles.mapViewContainer}>
            {Platform.OS === 'web' ? (
              <iframe
                ref={webViewRef}
                srcDoc={mapHtml}
                style={{ width: '100%', height: '100%', border: 'none' }}
                title="Interactive Map"
              />
            ) : WebView ? (
              <WebView
                ref={webViewRef}
                originWhitelist={['*']}
                source={{ html: mapHtml }}
                style={{ flex: 1 }}
                javaScriptEnabled
                domStorageEnabled
              />
            ) : (
              <View style={styles.mapFallback}>
                <MaterialIcons name="map" size={48} color="#94A3B8" />
                <Text style={styles.mapFallbackText}>WebView package missing</Text>
              </View>
            )}
          </View>

          {/* 2. FLOATING ADDRESS BAR indicator (Top of map overlay) */}
          <View style={[styles.floatingAddressBar, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.greenCircleDot} />
            <Text style={[styles.addressText, { color: theme.textPrimary }]} numberOfLines={1} ellipsizeMode="tail">
              {loadingLocation ? 'Detecting current coordinates...' : address}
            </Text>
            {loadingLocation ? (
              <ActivityIndicator size="small" color="#64748B" style={{ marginLeft: 6 }} />
            ) : (
              <TouchableOpacity onPress={handleRecenter} style={styles.gpsButton}>
                <MaterialIcons name="my-location" size={18} color={isDarkMode ? '#FFFFFF' : '#64748B'} />
              </TouchableOpacity>
            )}
          </View>

          {/* 3. SEARCH BOTTOM SHEET (Absolute positioned overlay at the bottom) */}
          <View style={[styles.bottomSheetCard, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
            {/* Top Sheet handle bar line */}
            <View style={[styles.sheetHandleLine, { backgroundColor: theme.border }]} />

            {/* Search Input Box */}
            <View style={[styles.searchInputBox, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <MaterialIcons name="search" size={20} color="#64748B" style={styles.searchIcon} />
              <TextInput
                style={[styles.searchInput, { color: theme.textPrimary }]}
                placeholder="Search railway gates, crossings or locations..."
                placeholderTextColor="#64748B"
                value={searchVal}
                onChangeText={setSearchVal}
              />
            </View>

            {/* Recent/Suggested list items */}
            <View style={styles.recentListContainer}>
              {/* Option to pick dynamic current location */}
              {locationPermission === 'granted' && (
                <View style={[styles.recentItemRow, { borderBottomColor: theme.itemBorder }]}>
                  <TouchableOpacity 
                    style={styles.recentItemTouchable}
                    onPress={() => {
                      setSearchVal('Current Location');
                      handleRecenter();
                    }}
                  >
                    <MaterialIcons name="my-location" size={20} color="#10B981" />
                    <View style={styles.recentTextCol}>
                      <Text style={[styles.recentTitle, { color: '#10B981' }]} numberOfLines={1}>
                        Use Current Location
                      </Text>
                      <Text style={[styles.recentSubtitle, { color: theme.textSecondary }]} numberOfLines={1}>
                        {address}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              )}

              {filteredRecent.map((item, idx) => (
                <View 
                  key={item.id} 
                  style={[
                    styles.recentItemRow,
                    { borderBottomColor: theme.itemBorder },
                    idx === filteredRecent.length - 1 && { borderBottomWidth: 0 }
                  ]}
                >
                  <TouchableOpacity 
                    style={styles.recentItemTouchable}
                    onPress={() => handleLocationSelect(item)}
                  >
                    <MaterialIcons name="history" size={20} color={isDarkMode ? '#94A3B8' : '#64748B'} />
                    <View style={styles.recentTextCol}>
                      <Text style={[styles.recentTitle, { color: theme.textPrimary }]} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text style={[styles.recentSubtitle, { color: theme.textSecondary }]} numberOfLines={1}>
                        {item.subtitle}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.favoriteButton} 
                    onPress={() => toggleFavorite(item.id)}
                  >
                    <Feather 
                      name="heart" 
                      size={18} 
                      color={item.favorite ? '#EF4444' : '#64748B'}
                      style={item.favorite && styles.favoriteFilled} 
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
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
    backgroundColor: 'transparent',
    marginRight: 8,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  brandText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#0F766E',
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

  /* MAP MODULE CARD STYLING */
  mapCardFrame: {
    width: '100%',
    height: 540,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    position: 'relative',
    marginBottom: 16,
    ...SHADOWS.lg,
  },
  mapViewContainer: {
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  mapFallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
  },
  mapFallbackText: {
    marginTop: 10,
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },

  /* FLOATING ADDRESS BAR PILL */
  floatingAddressBar: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    zIndex: 10,
    ...SHADOWS.md,
  },
  greenCircleDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  addressText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
    color: '#334155',
  },
  gpsButton: {
    padding: 6,
  },

  /* BOTTOM SHEET OVERLAY CARD */
  bottomSheetCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 14,
    zIndex: 10,
    borderTopWidth: 1.2,
    borderTopColor: '#F1F5F9',
    ...SHADOWS.lg,
  },
  sheetHandleLine: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
    alignSelf: 'center',
    marginVertical: 10,
  },
  searchInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 24,
    height: 46,
    marginHorizontal: 16,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: 'bold',
    color: '#0F172A',
    height: '100%',
  },
  recentListContainer: {
    marginHorizontal: 16,
    marginTop: 4,
  },
  recentItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    borderStyle: 'dashed',
  },
  recentItemTouchable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentTextCol: {
    flex: 1,
    marginLeft: 12,
    marginRight: 10,
  },
  recentTitle: {
    fontSize: 13.5,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  recentSubtitle: {
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 1.5,
  },
  favoriteButton: {
    padding: 8,
  },
  favoriteFilled: {
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
  },
});
