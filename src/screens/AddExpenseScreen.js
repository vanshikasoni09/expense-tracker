import React, { useState, useContext, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function AddExpenseScreen({ route, navigation }) {
  const { user, setUser } = useContext(AuthContext);
  const expense = route?.params?.expense;

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    if (expense) {
      setTitle(expense.title);
      setAmount(expense.amount.toString());
    }
  }, []);

  const save = () => {
    if (!title || !amount) return alert('Fill all fields');

    if (expense) {
      // UPDATE
      user.expenses = user.expenses.map(e =>
        e.id === expense.id
          ? { ...e, title, amount: Number(amount) }
          : e
      );
    } else {
      // CREATE
      user.expenses.push({
        id: Date.now().toString(),
        title,
        amount: Number(amount)
      });
    }

    setUser({ ...user });
    navigation.goBack();
  };

  return (
    <View style={container}>
      <View style={card}>
        <Text style={titleText}>
          {expense ? 'Edit Expense' : 'Add Expense'}
        </Text>

        <TextInput
          placeholder="Expense Title"
          value={title}
          onChangeText={setTitle}
          style={input}
        />

        <TextInput
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
          style={input}
        />

        <TouchableOpacity style={btn} onPress={save}>
          <Text style={btnText}>
            {expense ? 'Update' : 'Save'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const container = {
  flex: 1,
  justifyContent: 'center',
  padding: 20,
  backgroundColor: '#f5f5f5'
};

const card = {
  backgroundColor: '#fff',
  padding: 20,
  borderRadius: 12,
  elevation: 4
};

const titleText = {
  fontSize: 20,
  textAlign: 'center',
  marginBottom: 15
};

const input = {
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 8,
  padding: 12,
  marginBottom: 12
};

const btn = {
  backgroundColor: '#673AB7',
  padding: 14,
  borderRadius: 8
};

const btnText = {
  color: '#fff',
  textAlign: 'center',
  fontSize: 16
};
