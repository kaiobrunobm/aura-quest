import React from 'react';
import { View, Text, Button, Image, ScrollView } from 'react-native';
import { useAuth } from '../../../store/AuthContext';

export const DashboardScreen = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20, paddingTop: 60 }}>
      <View style={{ alignItems: 'center', marginBottom: 30 }}>
        {user.avatarUrl && (
          <Image
            source={{ uri: user.avatarUrl }}
            style={{ width: 100, height: 100, borderRadius: 50, marginBottom: 10 }}
          />
        )}
        <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Welcome, {user.name}!</Text>
        <Text style={{ color: 'gray' }}>{user.email}</Text>
      </View>

      <View style={{ marginBottom: 30 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>My Groups</Text>
        {user.groupsJoined && user.groupsJoined.length > 0 ? (
          user.groupsJoined.map((group) => (
            <View key={group.id} style={{ padding: 15, backgroundColor: '#f0f0f0', borderRadius: 8, marginBottom: 10 }}>
              <Text style={{ fontWeight: 'bold' }}>{group.name}</Text>
              <Text>Total Aura: {group.totalAura}</Text>
            </View>
          ))
        ) : (
          <Text style={{ fontStyle: 'italic', color: 'gray' }}>You haven't joined any groups yet.</Text>
        )}
      </View>

      <View style={{ marginTop: 'auto' }}>
        <Button title="Logout" onPress={logout} color="red" />
      </View>
    </ScrollView>
  );
};
