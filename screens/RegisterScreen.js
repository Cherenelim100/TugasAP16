
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  ActivityIndicator,
} from 'react-native';

import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from '../utils/validators';

export default function RegisterScreen({
  name,
  setName,
  email,
  setEmail,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  onRegister,
  onGoLogin,
  loading,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const nameValid = validateName(name);
  const emailValid = validateEmail(email);
  const passwordValid = validatePassword(password);
  const confirmValid = validateConfirmPassword(password, confirmPassword);

  const nameError = (name.length > 0 || submitted) && !nameValid;
  const emailError = (email.length > 0 || submitted) && !emailValid;
  const passwordError = (password.length > 0 || submitted) && !passwordValid;
  const confirmError =
    (confirmPassword.length > 0 || submitted) && !confirmValid;

  const formValid =
    nameValid &&
    emailValid &&
    passwordValid &&
    confirmValid &&
    acceptedTerms;

  const handleRegister = () => {
    setSubmitted(true);

    if (!formValid || loading) return;

    onRegister();
  };

  const getInputStyle = (field, error) => [
    styles.input,
    focusedField === field && styles.inputFocused,
    error && styles.inputError,
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>facebook</Text>
          <Text style={styles.subtitle}>
            Create a new account
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Sign Up</Text>

          <TextInput
            style={getInputStyle('name', nameError)}
            placeholder="Full Name"
            placeholderTextColor="#999999"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField('')}
          />

          {nameError && (
            <Text style={styles.errorText}>
              {name.length === 0
                ? 'Full name is required.'
                : 'Name must contain at least 3 letters without special characters.'}
            </Text>
          )}

          <TextInput
            style={getInputStyle('email', emailError)}
            placeholder="Email address"
            placeholderTextColor="#999999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField('')}
          />

          {emailError && (
            <Text style={styles.errorText}>
              {email.length === 0
                ? 'Email is required.'
                : 'Please enter a valid email address.'}
            </Text>
          )}

          <View style={styles.passwordContainer}>
            <TextInput
              style={[
                getInputStyle('password', passwordError),
                styles.passwordInput,
              ]}
              placeholder="Password"
              placeholderTextColor="#999999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField('')}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.showButton}
            >
              <Text style={styles.showText}>
                {showPassword ? 'HIDE' : 'SHOW'}
              </Text>
            </TouchableOpacity>
          </View>

          {passwordError && (
            <Text style={styles.errorText}>
              {password.length === 0
                ? 'Password is required.'
                : 'Password must be at least 8 characters with an uppercase letter and a number.'}
            </Text>
          )}

          <View style={styles.passwordContainer}>
            <TextInput
              style={[
                getInputStyle('confirm', confirmError),
                styles.passwordInput,
              ]}
              placeholder="Confirm Password"
              placeholderTextColor="#999999"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirm}
              onFocus={() => setFocusedField('confirm')}
              onBlur={() => setFocusedField('')}
            />

            <TouchableOpacity
              onPress={() => setShowConfirm(!showConfirm)}
              style={styles.showButton}
            >
              <Text style={styles.showText}>
                {showConfirm ? 'HIDE' : 'SHOW'}
              </Text>
            </TouchableOpacity>
          </View>

          {confirmError && (
            <Text style={styles.errorText}>
              {confirmPassword.length === 0
                ? 'Please confirm your password.'
                : 'Passwords do not match.'}
            </Text>
          )}

          <TouchableOpacity
            style={styles.termsContainer}
            onPress={() => setAcceptedTerms(!acceptedTerms)}
            disabled={loading}
          >
            <View style={[
              styles.checkbox,
              acceptedTerms && styles.checkboxChecked,
            ]}>
              {acceptedTerms && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </View>

            <Text style={styles.termsText}>
              I agree to the Terms and Conditions
            </Text>
          </TouchableOpacity>

          {submitted && !acceptedTerms && (
            <Text style={styles.errorText}>
              Please accept the Terms and Conditions.
            </Text>
          )}

          <TouchableOpacity
            style={[
              styles.registerButton,
              (!formValid || loading) && styles.disabledButton,
            ]}
            onPress={handleRegister}
            disabled={!formValid || loading}
          >
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator color="#FFFFFF" />
                <Text style={styles.buttonText}>Loading...</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Create Account</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onGoLogin}
            disabled={loading}
          >
            <Text style={styles.loginText}>
              Already have an account?{' '}
              <Text style={styles.loginLink}>Log In</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          Join and connect with your friends.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#1877F2',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 14,
    color: '#606770',
    marginTop: 6,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 22,
    elevation: 3,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#1C1E21',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 14,
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
    color: '#1C1E21',
  },
  inputFocused: {
    borderColor: '#00b894',
    borderWidth: 1.5,
  },
  inputError: {
    borderColor: '#f44336',
  },
  errorText: {
    color: '#f44336',
    fontSize: 11,
    marginBottom: 10,
    marginLeft: 4,
  },
  passwordContainer: {
    position: 'relative',
    justifyContent: 'center',
  },
  passwordInput: {
    paddingRight: 65,
  },
  showButton: {
    position: 'absolute',
    right: 14,
    padding: 8,
  },
  showText: {
    color: '#00b894',
    fontWeight: 'bold',
    fontSize: 12,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#999999',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#00b894',
    borderColor: '#00b894',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  termsText: {
    color: '#606770',
    fontSize: 12,
    flex: 1,
  },
  registerButton: {
    height: 50,
    backgroundColor: '#00b894',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  loginText: {
    textAlign: 'center',
    color: '#606770',
    fontSize: 12,
  },
  loginLink: {
    color: '#00b894',
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#90949C',
    fontSize: 12,
    marginTop: 20,
  },
});
