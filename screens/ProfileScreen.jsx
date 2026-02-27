import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen({ navigation }) {
    const { userInfo } = React.useContext(AuthContext);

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
                    <Text className="text-gray-900 dark:text-white text-2xl font-bold">Profile</Text>
                </View>

                {/* Profile Card */}
                <View className="bg-[#edf2f7] dark:bg-[#0a2f26] rounded-2xl p-6 mb-4">
                    <View className="items-center mb-6">
                        <View className="w-24 h-24 bg-primary rounded-full items-center justify-center mb-4">
                            <Ionicons name="person" size={48} color="#000" />
                        </View>
                        <Text className="text-gray-900 dark:text-white text-2xl font-bold mb-1">
                            {userInfo?.name || 'User Name'}
                        </Text>
                        <Text className="text-[#718096] dark:text-[#a0aec0] text-base">
                            {userInfo?.email || 'user@example.com'}
                        </Text>
                    </View>

                    {/* Profile Info */}
                    <View className="space-y-4">
                        <View className="border-b border-background pb-3">
                            <Text className="text-[#718096] dark:text-[#a0aec0] text-sm mb-1">Role</Text>
                            <Text className="text-gray-900 dark:text-white text-base">
                                {userInfo?.role || 'Employee'}
                            </Text>
                        </View>
                        <View className="border-b border-background pb-3">
                            <Text className="text-[#718096] dark:text-[#a0aec0] text-sm mb-1">Email</Text>
                            <Text className="text-gray-900 dark:text-white text-base">
                                {userInfo?.email || 'user@example.com'}
                            </Text>
                        </View>
                        <View className="pb-3">
                            <Text className="text-[#718096] dark:text-[#a0aec0] text-sm mb-1">Member Since</Text>
                            <Text className="text-gray-900 dark:text-white text-base">
                                {userInfo?.createdAt ? new Date(userInfo.createdAt).toLocaleDateString() : 'N/A'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Action Buttons */}
                <TouchableOpacity className="bg-[#edf2f7] dark:bg-[#0a2f26] rounded-2xl p-4 mb-3 flex-row items-center justify-between">
                    <View className="flex-row items-center">
                        <Ionicons name="create-outline" size={22} color="#00b87c" />
                        <Text className="text-gray-900 dark:text-white text-base ml-3">Edit Profile</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
                </TouchableOpacity>

                <TouchableOpacity className="bg-[#edf2f7] dark:bg-[#0a2f26] rounded-2xl p-4 mb-3 flex-row items-center justify-between">
                    <View className="flex-row items-center">
                        <Ionicons name="lock-closed-outline" size={22} color="#00b87c" />
                        <Text className="text-gray-900 dark:text-white text-base ml-3">Change Password</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#a0aec0" />
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
