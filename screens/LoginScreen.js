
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
  validateEmail,
  validateLoginPassword,
} from '../utils/validators';

export default function LoginScreen({
  email,
  setEmail,
  password,
  setPassword,
  onLogin,
  onGoRegister,
  loading,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emailValid = validateEmail(email);
  const passwordValid = validateLoginPassword(password);

  const emailError = (email.length > 0 || submitted) && !emailValid;
  const passwordError = (password.length > 0 || submitted) && !passwordValid;

  const formValid = emailValid && passwordValid;

  const handleLogin = () => {
    setSubmitted(true);

    if (!formValid || loading) return;

    onLogin();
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
            Connect with friends and the world around you.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Log In</Text>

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
                : 'Password must contain at least 6 characters.'}
            </Text>
          )}

          <TouchableOpacity
            style={[
              styles.loginButton,
              (!formValid || loading) && styles.disabledButton,
            ]}
            onPress={handleLogin}
            disabled={!formValid || loading}
          >
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator color="#FFFFFF" />
                <Text style={styles.buttonText}>Loading...</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Log In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onGoRegister}
            disabled={loading}
          >
            <Text style={styles.registerText}>
              Don't have an account?{' '}
              <Text style={styles.registerLink}>Create New Account</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          Connect with friends anytime, anywhere.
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
    marginBottom: 28,
  },
  logo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#1877F2',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 14,
    color: '#606770',
    textAlign: 'center',
    marginTop: 8,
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
    marginBottom: 22,
    textAlign: 'center',
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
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
    fontSize: 12,
    marginBottom: 12,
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
  loginButton: {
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
    fontSize: 16,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  registerText: {
    textAlign: 'center',
    color: '#606770',
    fontSize: 13,
  },
  registerLink: {
    color: '#00b894',
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#90949C',
    fontSize: 12,
    marginTop: 28,
  },
});
