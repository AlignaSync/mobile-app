import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function NextShiftCard() {
    return (
        <View className="bg-[#f7fafc] dark:bg-[#05201a] rounded-2xl p-4 mb-4 border border-[#edf2f7] dark:border-[#0a2f26]">
            <View className="flex-row justify-between items-center mb-3">
                <View className="flex-row items-center">
                    <View className="bg-[#edf2f7] dark:bg-[#0a2f26] p-2 rounded-lg mr-3">
                        <Ionicons name="calendar-outline" size={20} color="#00b87c" />
                    </View>
                    <View>
                        <Text className="text-[#718096] dark:text-[#a0aec0] text-xs font-medium">NEXT SHIFT</Text>
                        <Text className="text-gray-900 dark:text-white text-base font-bold">Tomorrow</Text>
                    </View>
                </View>
                <View className="bg-[#edf2f7] dark:bg-[#0a2f26] px-3 py-1 rounded-full">
                    <Text className="text-primary text-xs font-bold">8h 00m</Text>
                </View>
            </View>

            <View className="flex-row items-center mb-1">
                <Ionicons name="time-outline" size={16} color="#a0aec0" style={{ marginRight: 6 }} />
                <Text className="text-gray-900 dark:text-white text-sm">09:00 AM - 05:00 PM</Text>
            </View>
            <View className="flex-row items-center mb-1">
                <Ionicons name="person-outline" size={16} color="#a0aec0" style={{ marginRight: 6 }} />
                <Text className="text-[#718096] dark:text-[#a0aec0] text-sm">Front Desk Associate</Text>
            </View>
            <View className="flex-row items-center">
                <Ionicons name="location-outline" size={16} color="#a0aec0" style={{ marginRight: 6 }} />
                <Text className="text-[#718096] dark:text-[#a0aec0] text-sm">Main Office</Text>
            </View>

            <View className="mt-4 pt-3 border-t border-[#edf2f7] dark:border-[#0a2f26]">
                <Text className="text-primary text-xs text-center font-medium">Starts in 14 hours 23 mins</Text>
            </View>
        </View>
    );
}
