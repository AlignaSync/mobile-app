import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

export default function ClockInScreen({ navigation }) {
    const { userToken, backendUrl } = React.useContext(AuthContext);
    const [status, setStatus] = React.useState('verifying');
    const [currentTime, setCurrentTime] = React.useState(new Date());
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);

        // Mock location verification
        const verifyTimer = setTimeout(() => {
            setStatus('verified');
        }, 1500);

        return () => {
            clearInterval(timer);
            clearTimeout(verifyTimer);
        };
    }, []);

    const handleClockIn = async () => {
        setLoading(true);
        try {
            await axios.post(`${backendUrl}/attendance`,
                {
                    type: 'in',
                    location: { latitude: 51.5074, longitude: -0.1278 } // Mocked location
                },
                {
                    headers: { Authorization: `Bearer ${userToken}` }
                }
            );
            Alert.alert('Success', 'Clocked in successfully');
            navigation.navigate('DrawerRoot', {
                screen: 'HomeTabs',
                params: {
                    screen: 'Dashboard',
                    params: { refresh: Date.now() }
                }
            });
        } catch (err) {
            console.error('Clock in error:', err);
            Alert.alert('Error', err.response?.data?.message || 'Failed to clock in');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-black/90 justify-end">
            {/* Modal Content */}
            <View className="bg-[#f7fafc] dark:bg-[#05201a] rounded-t-3xl p-6 h-[60%] justify-between">

                <View className="items-center mt-4">
                    <View className={`w-24 h-24 rounded-full items-center justify-center mb-4 ${status === 'verified' ? 'bg-primary/20' : 'bg-[#edf2f7] dark:bg-[#0a2f26]'}`}>
                        {status === 'verifying' ? (
                            <ActivityIndicator size="large" color="#00b87c" />
                        ) : (
                            <Ionicons name="checkmark-circle" size={50} color="#00b87c" />
                        )}
                    </View>
                    <Text className="text-gray-900 dark:text-white text-2xl font-bold mb-1">
                        {status === 'verifying' ? 'Verifying Location...' : 'Location Verified'}
                    </Text>
                    <Text className="text-[#718096] dark:text-[#a0aec0] text-base">
                        {status === 'verifying' ? 'Checking geo-fence status' : 'You are within the work zone'}
                    </Text>
                </View>

                <View>
                    <View className="flex-row justify-between mb-4 bg-[#edf2f7] dark:bg-[#0a2f26] p-4 rounded-xl">
                        <Text className="text-[#718096] dark:text-[#a0aec0]">Current Time</Text>
                        <Text className="text-gray-900 dark:text-white font-bold">
                            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </Text>
                    </View>
                    <View className="flex-row justify-between mb-6 bg-[#edf2f7] dark:bg-[#0a2f26] p-4 rounded-xl">
                        <Text className="text-[#718096] dark:text-[#a0aec0]">Location</Text>
                        <Text className="text-gray-900 dark:text-white font-bold">Main Office HQ</Text>
                    </View>

                    <View className="flex-row gap-4">
                        <TouchableOpacity
                            className="flex-1 py-4 rounded-xl border border-[#edf2f7] dark:border-[#0a2f26] items-center"
                            onPress={() => navigation.goBack()}
                        >
                            <Text className="text-gray-900 dark:text-white font-semibold">Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            className={`flex-1 py-4 rounded-xl items-center ${status === 'verified' && !loading ? 'bg-primary' : 'bg-[#edf2f7] dark:bg-[#0a2f26] opacity-50'}`}
                            disabled={status !== 'verified' || loading}
                            onPress={handleClockIn}
                        >
                            {loading ? (
                                <ActivityIndicator color="black" />
                            ) : (
                                <Text className={`font-bold text-lg ${status === 'verified' ? 'text-black' : 'text-[#718096] dark:text-[#a0aec0]'}`}>
                                    Confirm Clock In
                                </Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

            </View>
        </View>
    );
}
