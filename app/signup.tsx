import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Dimensions, Image, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import supabase from '../services/supabase';

export default function SignupScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!fullName.trim()) {
      Alert.alert('Validation Error', 'Full Name is required.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Validation Error', 'Passwords do not match.');
      return;
    }
    setLoading(true);
    const result = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName }
      }
    });
    setLoading(false);
    if (result.error) {
      Alert.alert('Signup Error', result.error.message);
    } else if (result.data.session) {
      router.replace('/(tabs)');
    } else {
      Alert.alert('Check your email', 'A confirmation email has been sent. Please verify your account.');
      router.replace('/login');
    }
  };

  return (
    <View style={styles.screenContainer}>
      <Text style={styles.heading1}>Create an account</Text>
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
          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter your full name"
            placeholderTextColor="#ADB5BD"
            autoCapitalize="words"
            value={fullName}
            onChangeText={setFullName}
            accessibilityLabel="Full Name"
          />
        </View>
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
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Confirm Password</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Confirm your password"
            placeholderTextColor="#ADB5BD"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            accessibilityLabel="Confirm Password"
          />
        </View>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleSignup}
          disabled={loading}
          accessibilityRole="button"
          accessibilityLabel="Sign Up"
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.primaryButtonText}>Sign Up</Text>
          )}
        </TouchableOpacity>
        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>Already have an account?</Text>
          <TouchableOpacity
            onPress={() => router.replace('/login')}
            style={styles.signUpLink}
            accessibilityRole="button"
            accessibilityLabel="Login"
          >
            <Text style={styles.signUpLinkText}>Login</Text>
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
    marginBottom: 12,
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
