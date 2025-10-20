import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const API_URL = Constants.expoConfig?.extra?.AUTH_API_URL;
  const { login } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    axios.post(`${API_URL}/login`, {
      username,
      password,
    }, { withCredentials: true })
    .then(response => {
      const user = response.data.username;
      login(response.data.jwtToken, user); 
      router.replace('/(tabs)'); // navigate after login
    })
    .catch(error => {
      if (error.response?.status === 403) {
        alert('Login failed. Please check your credentials.');
      } else {
        alert('An error occurred. Please try again later.');
      }
      console.error('Login error:', error);
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.card}>
        <Text style={styles.welcome}>Welcome Back</Text>
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity style={styles.signInBtn} onPress={handleLogin} disabled={!username || !password}>
          <Text style={styles.signInBtnText}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1E3A5F' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '90%', maxWidth: 400 },
  welcome: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 12 },
  signInBtn: { backgroundColor: '#1E3A5F', padding: 12, borderRadius: 8, alignItems: 'center' },
  signInBtnText: { color: '#fff', fontWeight: 'bold' },
});
