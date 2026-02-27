import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';


import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen({ navigation }) {
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
    const { theme, toggleTheme } = useTheme();
    const darkModeEnabled = theme === 'dark';

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-[#02120e]">
            <ScrollView className="flex-1 px-5 pt-4">
                {/* Header */}
                <View className="flex-row items-center mb-6">
                    <TouchableOpacity
                        onPress={() => navigation.openDrawer()}
                        className="w-10 h-10 bg-[#edf2f7] dark:bg-[#0a2f26] rounded-full items-center justify-center mr-4"
                    >
                        <Ionicons name="menu" size={24} color="#00b87c" />
                    </TouchableOpacity>
                    <Text className="text-gray-900 dark:text-white text-2xl font-bold">Settings</Text>
                </View>

                {/* Preferences Section */}
                <Text className="text-[#718096] dark:text-[#a0aec0] text-sm uppercase mb-3 ml-1">Preferences</Text>

                <View className="bg-[#edf2f7] dark:bg-[#0a2f26] rounded-2xl mb-4">
                    <View className="flex-row items-center justify-between p-4 border-b border-background">
                        <View className="flex-row items-center flex-1">
                            <Ionicons name="notifications-outline" size={22} color="#00b87c" />
                            <Text className="text-gray-900 dark:text-white text-base ml-3">Notifications</Text>
                        </View>
                        <Switch
                            value={notificationsEnabled}
                            onValueChange={setNotificationsEnabled}
                            trackColor={{ false: '#374151', true: '#00b87c' }}
                            thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
                        />
                    </View>

                    <View className="flex-row items-center justify-between p-4">
                        <View className="flex-row items-center flex-1">
                            <Ionicons name="moon-outline" size={22} color="#00b87c" />
                            <Text className="text-gray-900 dark:text-white text-base ml-3">Dark Mode</Text>
                        </View>
                        <Switch
                            value={darkModeEnabled}
                            onValueChange={() => toggleTheme()}
                            trackColor={{ false: '#374151', true: '#00b87c' }}
                            thumbColor={theme === 'dark' ? '#fff' : '#f4f3f4'}
                        />
                    </View>
                </View>

                {/* Account Section */}
                <Text className="text-[#718096] dark:text-[#a0aec0] text-sm uppercase mb-3 ml-1 mt-4">Account</Text>

                <TouchableOpacity className="bg-[#edf2f7] dark:bg-[#0a2f26] rounded-2xl p-4 mb-3 flex-row items-center justify-between">
                    <View className="flex-row items-center">
                        <Ionicons name="shield-checkmark-outline" size={22} color="#00b87c" />
                        <Text className="text-gray-900 dark:text-white text-base ml-3">Privacy & Security</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
                </TouchableOpacity>

                <TouchableOpacity className="bg-[#edf2f7] dark:bg-[#0a2f26] rounded-2xl p-4 mb-3 flex-row items-center justify-between">
                    <View className="flex-row items-center">
                        <Ionicons name="language-outline" size={22} color="#00b87c" />
                        <Text className="text-gray-900 dark:text-white text-base ml-3">Language</Text>
                    </View>
                    <View className="flex-row items-center">
                        <Text className="text-[#718096] dark:text-[#a0aec0] text-sm mr-2">English</Text>
                        <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
                    </View>
                </TouchableOpacity>

                {/* Support Section */}
                <Text className="text-[#718096] dark:text-[#a0aec0] text-sm uppercase mb-3 ml-1 mt-4">Support</Text>

                <TouchableOpacity className="bg-[#edf2f7] dark:bg-[#0a2f26] rounded-2xl p-4 mb-3 flex-row items-center justify-between">
                    <View className="flex-row items-center">
                        <Ionicons name="help-circle-outline" size={22} color="#00b87c" />
                        <Text className="text-gray-900 dark:text-white text-base ml-3">Help Center</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
                </TouchableOpacity>

                <TouchableOpacity className="bg-[#edf2f7] dark:bg-[#0a2f26] rounded-2xl p-4 mb-3 flex-row items-center justify-between">
                    <View className="flex-row items-center">
                        <Ionicons name="information-circle-outline" size={22} color="#00b87c" />
                        <Text className="text-gray-900 dark:text-white text-base ml-3">About</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
                </TouchableOpacity>

                {/* App Version */}
                <View className="items-center mt-6 mb-4">
                    <Text className="text-[#718096] dark:text-[#a0aec0] text-sm">Version 1.0.0</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
