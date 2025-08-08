import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Dimensions, Image, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import supabase from '../services/supabase';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('login');

  useEffect(() => {
    const checkSession = async () => {
      setLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.replace('/(tabs)');
      }
      setLoading(false);
    };
    checkSession();
  }, []);

  const handleAuth = async () => {
    setLoading(true);
    let result;
    if (mode === 'login') {
      result = await supabase.auth.signInWithPassword({ email, password });
    } else {
      result = await supabase.auth.signUp({ email, password });
    }
    setLoading(false);
    if (result.error) {
      Alert.alert('Auth Error', result.error.message);
    } else if (result.data.session) {
      router.replace('/(tabs)');
    } else if (mode === 'signup') {
      Alert.alert('Check your email', 'A confirmation email has been sent. Please verify your account.');
      setMode('login');
    }
  };

  return (
    <View style={styles.screenContainer}>
      <Text style={styles.heading1}>{mode === 'login' ? 'Welcome Back' : 'Create an account'}</Text>
  <View style={styles.illustrationContainer}>
  <Image
    source={require('../assets/images/logo.png')}
    style={styles.logoImage}
    resizeMode="contain"
    accessibilityLabel="App illustration"
  />
</View>
  <View style={styles.formContainer}>
    
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>Email</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter your email"
        placeholderTextColor="#ADB5BD"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        accessibilityLabel="Email"
      />
    </View>
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>Password</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter your password"
        placeholderTextColor="#ADB5BD"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        accessibilityLabel="Password"
      />
    </View>
    <TouchableOpacity
      style={styles.forgotPasswordLink}
      accessibilityRole="button"
      accessibilityLabel="Forgot Password"
      activeOpacity={0.7}
    >
      <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
    </TouchableOpacity>
    <TouchableOpacity
      style={styles.primaryButton}
      onPress={handleAuth}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel={mode === 'login' ? 'Login' : 'Sign Up'}
      activeOpacity={0.85}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#FFFFFF" />
      ) : (
        <Text style={styles.primaryButtonText}>{mode === 'login' ? 'Login' : 'Sign Up'}</Text>
      )}
    </TouchableOpacity>
    <View style={styles.signUpContainer}>
      <Text style={styles.signUpText}>{mode === 'login' ? "Don't have an account?" : 'Already have an account?'}</Text>
      <TouchableOpacity
        onPress={() => router.replace('/signup')}
        style={styles.signUpLink}
        accessibilityRole="button"
        accessibilityLabel="Sign Up"
      >
        <Text style={styles.signUpLinkText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  </View>
</View>
  );
}

const { width } = Dimensions.get('window');
const isSmall = width < 375;
const isLarge = width > 428;

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: isSmall ? 16 : isLarge ? 24 : 24,
    paddingVertical: 40,
    backgroundColor: '#4A3780',
    // Gradient background workaround for React Native: use a View with absolute position or use expo-linear-gradient in production
  },
  formContainer: {
    marginTop: 0,
    gap: 0,
    backgroundColor: 'transparent',
    width: '100%',
    maxWidth: isLarge ? 400 : '100%',
    alignSelf: isLarge ? 'center' : 'stretch',
    marginBottom: 0,
  },
  heading1: {
    fontFamily: Platform.OS === 'web' ? 'Poppins, Montserrat, Arial, sans-serif' : undefined,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 34,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
    marginTop: 0,
    letterSpacing: 0.2,
  },
  inputGroup: {
    marginBottom: 0,
    backgroundColor: 'transparent',
    width: '100%',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Platform.OS === 'web' ? 'Poppins, Montserrat, Arial, sans-serif' : undefined,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#495057',
    borderWidth: 0,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    width: '100%',
  },
  forgotPasswordLink: {
    alignSelf: 'flex-end',
    marginTop: 8,
    marginBottom: 24,
    backgroundColor: 'transparent',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: Platform.OS === 'web' ? 'Poppins, Montserrat, Arial, sans-serif' : undefined,
    color: '#4ECDC4',
    textDecorationLine: 'none',
  },
  primaryButton: {
    backgroundColor: '#4ECDC4',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    marginTop: 8,
    marginBottom: 8,
    minHeight: 52,
    width: '100%',
  },
  primaryButtonText: {
    fontFamily: Platform.OS === 'web' ? 'Poppins, Montserrat, Arial, sans-serif' : undefined,
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: 'transparent',
    gap: 4,
  },
  signUpText: {
    fontSize: 15,
    fontWeight: '400',
    fontFamily: Platform.OS === 'web' ? 'Poppins, Montserrat, Arial, sans-serif' : undefined,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  signUpLink: {
    marginLeft: 4,
    backgroundColor: 'transparent',
  },
  signUpLinkText: {
    fontSize: 15,
    fontWeight: '700',
    fontFamily: Platform.OS === 'web' ? 'Poppins, Montserrat, Arial, sans-serif' : undefined,
    color: '#4ECDC4',
    textDecorationLine: 'none',
    textAlign: 'center',
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 32,
    backgroundColor: 'transparent',
    width: '100%',
  },
  illustrationMock: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 160,
    height: 170,
    marginBottom: 8,
  },
  phoneIllustration: {
    width: 120,
    height: 150,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 0,
    padding: 12,
  },
  characterIllustration: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 40,
    height: 60,
    backgroundColor: 'transparent',
  },
  logoImage: {
    width: 120,
    height: 150,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 0,
    padding: 12,
    alignSelf: 'center',
  },
});
