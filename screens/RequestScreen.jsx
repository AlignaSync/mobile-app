import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

export default function RequestScreen({ navigation }) {
    const { backendUrl, userToken } = React.useContext(AuthContext);
    const [type, setType] = React.useState('leave');
    const [startDate, setStartDate] = React.useState(new Date().toISOString().split('T')[0]);
    const [endDate, setEndDate] = React.useState(new Date().toISOString().split('T')[0]);
    const [reason, setReason] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async () => {
        if (!reason) {
            Alert.alert('Error', 'Please provide a reason');
            return;
        }

        setLoading(true);
        try {
            console.log('Using Token:', userToken ? 'Present' : 'Missing');

            await axios.post(`${backendUrl}/requests`, {
                type,
                startDate,
                endDate,
                reason
            }, {
                headers: { Authorization: `Bearer ${userToken}` }
            });

            Alert.alert('Success', 'Request submitted successfully', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (error) {
            console.error(error);
            const errorMessage = error.response?.data?.message || error.message || 'Failed to submit request';
            Alert.alert('Error', errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-[#02120e]">
            <View className="px-5 py-4 flex-row items-center border-b border-[#edf2f7] dark:border-[#0a2f26]">
                <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
                    <Ionicons name="arrow-back" size={24} color="#00b87c" />
                </TouchableOpacity>
                <Text className="text-xl font-bold text-gray-900 dark:text-white">New Request</Text>
            </View>

            <ScrollView className="flex-1 p-5">
                <View className="mb-6">
                    <Text className="text-[#718096] dark:text-[#a0aec0] mb-2 font-medium">Request Type</Text>
                    <View className="flex-row gap-3">
                        {['leave', 'adjustment', 'availability'].map((t) => (
                            <TouchableOpacity
                                key={t}
                                onPress={() => setType(t)}
                                className={`px-4 py-2 rounded-lg border ${type === t ? 'bg-[#00b87c] border-[#00b87c]' : 'bg-[#f7fafc] dark:bg-[#05201a] border-[#edf2f7] dark:border-[#0a2f26]'}`}
                            >
                                <Text className={`capitalize font-medium ${type === t ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                                    {t}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View className="flex-row gap-4 mb-6">
                    <View className="flex-1">
                        <Text className="text-[#718096] dark:text-[#a0aec0] mb-2 font-medium">Start Date (YYYY-MM-DD)</Text>
                        <TextInput
                            className="bg-[#f7fafc] dark:bg-[#05201a] border border-[#edf2f7] dark:border-[#0a2f26] rounded-xl p-4 text-gray-900 dark:text-white"
                            value={startDate}
                            onChangeText={setStartDate}
                            placeholder="2024-01-01"
                            placeholderTextColor="#a0aec0"
                        />
                    </View>
                    <View className="flex-1">
                        <Text className="text-[#718096] dark:text-[#a0aec0] mb-2 font-medium">End Date (YYYY-MM-DD)</Text>
                        <TextInput
                            className="bg-[#f7fafc] dark:bg-[#05201a] border border-[#edf2f7] dark:border-[#0a2f26] rounded-xl p-4 text-gray-900 dark:text-white"
                            value={endDate}
                            onChangeText={setEndDate}
                            placeholder="2024-01-02"
                            placeholderTextColor="#a0aec0"
                        />
                    </View>
                </View>

                <View className="mb-6">
                    <Text className="text-[#718096] dark:text-[#a0aec0] mb-2 font-medium">Reason</Text>
                    <TextInput
                        className="bg-[#f7fafc] dark:bg-[#05201a] border border-[#edf2f7] dark:border-[#0a2f26] rounded-xl p-4 text-gray-900 dark:text-white h-32"
                        value={reason}
                        onChangeText={setReason}
                        placeholder="Please describe your request..."
                        placeholderTextColor="#a0aec0"
                        multiline
                        textAlignVertical="top"
                    />
                </View>

                <TouchableOpacity
                    className={`bg-primary h-14 rounded-xl items-center justify-center ${loading ? 'opacity-70' : ''}`}
                    onPress={handleSubmit}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="black" />
                    ) : (
                        <Text className="text-black font-bold text-lg">Submit Request</Text>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
