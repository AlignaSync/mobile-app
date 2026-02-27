import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import NextShiftCard from '../components/NextShiftCard';
import PayCard from '../components/PayCard';
import HolidayCard from '../components/HolidayCard';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen({ navigation, route }) {
    const { logout, userInfo, userToken, backendUrl } = React.useContext(AuthContext);
    const [activeSession, setActiveSession] = React.useState(null);
    const [fetchingSession, setFetchingSession] = React.useState(true);

    const checkActiveSession = async () => {
        try {
            const res = await axios.get(`${backendUrl}/attendance/my`, {
                headers: { Authorization: `Bearer ${userToken}` }
            });
            const active = res.data.find(r => r.status === 'active');
            setActiveSession(active);
        } catch (err) {
            console.error('Check session error:', err);
        } finally {
            setFetchingSession(false);
        }
    };

    React.useEffect(() => {
        checkActiveSession();
    }, [route.params?.refresh]);

    const handleClockOut = async () => {
        Alert.alert(
            'Clock Out',
            'Are you sure you want to clock out?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Confirm',
                    onPress: async () => {
                        try {
                            await axios.post(`${backendUrl}/attendance`,
                                {
                                    type: 'out',
                                    location: { latitude: 51.5074, longitude: -0.1278 }
                                },
                                {
                                    headers: { Authorization: `Bearer ${userToken}` }
                                }
                            );
                            Alert.alert('Success', 'Clocked out successfully');
                            checkActiveSession();
                        } catch (err) {
                            Alert.alert('Error', 'Failed to clock out');
                        }
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-[#02120e]">
            <ScrollView className="flex-1 px-5 pt-4">

                {/* Header Greeting */}
                <View className="flex-row justify-between items-center mb-6">
                    <View className="flex-row items-center gap-3">
                        <TouchableOpacity
                            onPress={() => navigation.openDrawer()}
                            className="w-10 h-10 bg-[#edf2f7] dark:bg-[#0a2f26] rounded-full items-center justify-center"
                        >
                            <Ionicons name="menu" size={24} color="#00b87c" />
                        </TouchableOpacity>
                        <View>
                            <Text className="text-[#718096] dark:text-[#a0aec0] text-base">Good morning,</Text>
                            <Text className="text-gray-900 dark:text-white text-2xl font-bold">{userInfo?.name || 'User'}</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        className="w-10 h-10 bg-[#edf2f7] dark:bg-[#0a2f26] rounded-full items-center justify-center"
                        onPress={logout}
                    >
                        <Ionicons name="log-out-outline" size={20} color="#ef4444" />
                    </TouchableOpacity>
                </View>

                <NextShiftCard />

                {activeSession && (
                    <TouchableOpacity
                        className="bg-primary/10 border border-primary/20 rounded-2xl p-4 mb-4 flex-row items-center justify-between"
                        onPress={handleClockOut}
                    >
                        <View className="flex-row items-center">
                            <View className="bg-primary p-2 rounded-lg mr-3 shadow-sm shadow-primary/40">
                                <Ionicons name="time" size={20} color="black" />
                            </View>
                            <View>
                                <Text className="text-primary text-xs font-bold uppercase tracking-wider">Active Shift</Text>
                                <Text className="text-gray-900 dark:text-white text-base font-bold">
                                    Started at {new Date(activeSession.clockInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </Text>
                            </View>
                        </View>
                        <View className="bg-primary px-3 py-1.5 rounded-full">
                            <Text className="text-black text-xs font-bold font-black">CLOCK OUT</Text>
                        </View>
                    </TouchableOpacity>
                )}

                <PayCard />
                <HolidayCard />

            </ScrollView>

            {/* Floating Action Button - Only show if NO active session */}
            {!activeSession && !fetchingSession && (
                <TouchableOpacity
                    className="absolute bottom-6 right-6 w-16 h-16 bg-primary rounded-full items-center justify-center shadow-lg shadow-primary/30"
                    onPress={() => navigation.navigate('ClockIn')}
                >
                    <Ionicons name="time" size={32} color="black" />
                </TouchableOpacity>
            )}

            {fetchingSession && (
                <View className="absolute bottom-10 right-10">
                    <ActivityIndicator color="#00b87c" />
                </View>
            )}
        </SafeAreaView>
    );
}
