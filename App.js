
import React, { useState } from 'react';
import {
  View,
  Alert,
  StatusBar,
  StyleSheet,
} from 'react-native';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  const goToRegister = () => {
    if (loading) return;
    resetForm();
    setCurrentScreen('register');
  };

  const goToLogin = () => {
    if (loading) return;
    resetForm();
    setCurrentScreen('login');
  };

  const handleLogin = () => {
    if (loading) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      Alert.alert(
        'Login Successful',
        'Login demonstration completed successfully.'
      );
    }, 1500);
  };

  const handleRegister = () => {
    if (loading) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      Alert.alert(
        'Registration Successful',
        'Your registration demonstration is complete.',
        [
          {
            text: 'Continue to Login',
            onPress: () => {
              resetForm();
              setCurrentScreen('login');
            },
          },
        ]
      );
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      {currentScreen === 'login' ? (
        <LoginScreen
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          onLogin={handleLogin}
          onGoRegister={goToRegister}
          loading={loading}
        />
      ) : (
        <RegisterScreen
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          onRegister={handleRegister}
          onGoLogin={goToLogin}
          loading={loading}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
