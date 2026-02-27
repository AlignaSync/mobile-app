import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useNavigation } from '@react-navigation/native';

export default function HolidayCard() {
    const navigation = useNavigation();

    return (
        <View className="bg-[#f7fafc] dark:bg-[#05201a] rounded-2xl p-4 mb-20 border border-[#edf2f7] dark:border-[#0a2f26]">
            <View className="flex-row justify-between items-center mb-4">
                <View>
                    <Text className="text-[#718096] dark:text-[#a0aec0] text-xs font-medium">LEAVE BALANCE</Text>
                    <Text className="text-gray-900 dark:text-white text-3xl font-bold">12 <Text className="text-base text-[#718096] dark:text-[#a0aec0] font-normal">days</Text></Text>
                </View>
                <TouchableOpacity
                    className="bg-primary px-4 py-2 rounded-xl flex-row items-center"
                    onPress={() => navigation.navigate('Request')}
                >
                    <Ionicons name="add" size={20} color="black" />
                    <Text className="text-black font-bold ml-1">Request</Text>
                </TouchableOpacity>
            </View>

            <View className="bg-[#edf2f7] dark:bg-[#0a2f26] rounded-xl p-3 flex-row items-center">
                <Ionicons name="checkmark-circle-outline" size={20} color="#00b87c" style={{ marginRight: 8 }} />
                <View>
                    <Text className="text-white text-sm font-medium">Approved Leave</Text>
                    <Text className="text-[#718096] dark:text-[#a0aec0] text-xs">Feb 20 - Feb 22, 2026</Text>
                </View>
            </View>
        </View>
    );
}
