import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

export default function CustomDrawerContent(props) {
    const { logout, userInfo } = React.useContext(AuthContext);

    return (
        <View className="flex-1 bg-white dark:bg-[#02120e]">
            <DrawerContentScrollView
                {...props}
            >
                {/* User Header */}
                <View className="p-5 border-b border-[#edf2f7] dark:border-[#0a2f26] mb-2">
                    <View className="flex-row items-center mb-4">
                        <View className="w-16 h-16 bg-[#edf2f7] dark:bg-[#0a2f26] rounded-full items-center justify-center mr-3">
                            <Ionicons name="person" size={30} color="#00b87c" />
                        </View>
                        <View>
                            <Text className="text-gray-900 dark:text-white text-lg font-bold">
                                {userInfo?.name || 'User Name'}
                            </Text>
                            <Text className="text-[#718096] dark:text-[#a0aec0] text-sm">
                                {userInfo?.email || 'user@example.com'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Drawer Items */}
                <View className="flex-1 bg-white dark:bg-[#02120e] pt-2">
                    <DrawerItemList {...props} />
                    <DrawerItem
                        label="Help"
                        onPress={() => Linking.openURL('https://mywebsite.com/help')}
                        icon={({ color }) => (
                            <Ionicons name="help-circle-outline" size={22} color={color} />
                        )}
                        labelStyle={{ color: '#a0aec0', marginLeft: -10, fontSize: 16 }}
                    />
                </View>
            </DrawerContentScrollView>

            {/* Bottom Section - Sign Out */}
            <View className="p-5 border-t border-[#edf2f7] dark:border-[#0a2f26]">
                <TouchableOpacity onPress={logout} className="flex-row items-center">
                    <Ionicons name="log-out-outline" size={22} color="#ef4444" />
                    <Text className="text-red-500 font-medium ml-3 text-base">Sign Out</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
