import React, { useContext, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { user, setUser } = useContext(AuthContext);

  const total = user.expenses.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  const deleteExpense = (id) => {
    Alert.alert('Delete', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Yes',
        onPress: () => {
          user.expenses = user.expenses.filter(e => e.id !== id);
          setUser({ ...user });
        }
      }
    ]);
  };

  return (
    <View style={container}>
      <Text style={title}>Expense Tracker</Text>

      {/* TOTAL CARD */}
      <View style={totalCard}>
        <Text style={totalText}>Total Expense</Text>
        <Text style={totalAmount}>₹ {total}</Text>
      </View>

      {/* EXPENSE LIST */}
      <FlatList
        data={user.expenses}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={card}>
            <View>
              <Text style={cardTitle}>{item.title}</Text>
              <Text style={cardAmount}>₹ {item.amount}</Text>
            </View>

            <View style={row}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('AddExpense', { expense: item })
                }
              >
                <Text style={edit}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => deleteExpense(item.id)}>
                <Text style={deleteText}>Delete</Text>

              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={addBtn}
        onPress={() => navigation.navigate('AddExpense')}
      >
        <Text style={addText}>+ Add Expense</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setUser(null)}>
        <Text style={logout}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const container = { flex: 1, padding: 16, backgroundColor: '#f5f5f5' };
const title = { fontSize: 22, textAlign: 'center', marginBottom: 10 };

const totalCard = {
  backgroundColor: '#673AB7',
  padding: 16,
  borderRadius: 12,
  marginBottom: 10
};
const totalText = { color: '#fff', fontSize: 14 };
const totalAmount = { color: '#fff', fontSize: 22, fontWeight: 'bold' };

const card = {
  backgroundColor: '#fff',
  padding: 14,
  borderRadius: 10,
  marginVertical: 6,
  flexDirection: 'row',
  justifyContent: 'space-between',
  elevation: 3
};
const cardTitle = { fontSize: 16 };
const cardAmount = { color: '#4CAF50', marginTop: 4 };

const row = { flexDirection: 'row', gap: 15 };
const edit = { color: '#2196F3' };
const deleteText = { color: 'red' };


const addBtn = {
  backgroundColor: '#FF5722',
  padding: 14,
  borderRadius: 10,
  alignItems: 'center',
  marginTop: 10
};
const addText = { color: '#fff', fontSize: 16 };
const logout = { textAlign: 'center', marginTop: 15, color: 'red' };
