import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { users, setUser } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = () => {
    const found = users.find(
      u => u.email === email && u.password === password
    );

    if (!found) return alert('Invalid credentials');
    setUser(found);
  };

  return (
    <View style={container}>
      <Text style={title}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={input}
      />

      <TouchableOpacity style={btn} onPress={login}>
        <Text style={btnText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={link}>New user? Create account</Text>
      </TouchableOpacity>
    </View>
  );
}

const container = {
  flex: 1,
  justifyContent: 'center',
  padding: 20,
  backgroundColor: '#fff'
};

const title = { fontSize: 24, marginBottom: 20 };
const input = { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 };
const btn = { backgroundColor: '#2196F3', padding: 12, borderRadius: 8 };
const btnText = { color: '#fff', textAlign: 'center' };
const link = { marginTop: 15, color: '#2196F3', textAlign: 'center' };
