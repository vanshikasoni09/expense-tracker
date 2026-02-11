import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function SignupScreen({ navigation }) {
  const { users, setUsers } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signup = () => {
    if (!email || !password) return alert('Fill all fields');

    const exists = users.find(u => u.email === email);
    if (exists) return alert('User already exists');

    setUsers([...users, { email, password, expenses: [] }]);
    alert('Signup successful');
    navigation.navigate('Login');
  };

  return (
    <View style={container}>
      <Text style={title}>Signup</Text>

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

      <TouchableOpacity style={btn} onPress={signup}>
        <Text style={btnText}>Create Account</Text>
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
const btn = { backgroundColor: '#4CAF50', padding: 12, borderRadius: 8 };
const btnText = { color: '#fff', textAlign: 'center' };
