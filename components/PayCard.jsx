import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PayCard() {
    const [visible, setVisible] = React.useState(false);

    return (
        <View className="bg-[#f7fafc] dark:bg-[#05201a] rounded-2xl p-4 mb-4 border border-[#edf2f7] dark:border-[#0a2f26]">
            <View className="flex-row justify-between items-center">
                <View>
                    <Text className="text-[#718096] dark:text-[#a0aec0] text-xs font-medium">NEXT PAY</Text>
                    <Text className="text-gray-900 dark:text-white text-base font-bold">Fri, Feb 2nd</Text>
                </View>
                <TouchableOpacity
                    className="flex-row items-center bg-[#edf2f7] dark:bg-[#0a2f26] px-3 py-2 rounded-lg"
                    onPress={() => setVisible(!visible)}
                >
                    <Text className="text-white text-sm font-medium mr-2">
                        {visible ? "£1,240.50" : "• • • • •"}
                    </Text>
                    <Ionicons name={visible ? "eye-off-outline" : "eye-outline"} size={16} color="#a0aec0" />
                </TouchableOpacity>
            </View>
        </View>
    );
}
