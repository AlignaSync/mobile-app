import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [showPassword, setShowPassword] = React.useState(false);

    const { login, isLoading } = React.useContext(AuthContext);

    const handleLogin = () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        login(email, password).catch(err => {
            Alert.alert('Login Failed', err.response?.data?.message || 'Invalid credentials');
        });
    };

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-[#02120e] justify-center px-6">
            <View className="items-center mb-10">
                <View className="w-20 h-20 bg-primary rounded-2xl items-center justify-center mb-4">
                    <Ionicons name="time-outline" size={40} color="black" />
                </View>
                <Text className="text-3xl font-bold text-gray-900 dark:text-white">ShiftSync</Text>
                <Text className="text-[#718096] dark:text-[#a0aec0] text-base">Staff Management</Text>
            </View>

            <View className="mb-4">
                <Text className="text-gray-900 dark:text-white font-medium mb-2">Email</Text>
                <TextInput
                    className="w-full h-14 bg-[#f7fafc] dark:bg-[#05201a] rounded-xl px-4 text-gray-900 dark:text-white border border-[#edf2f7] dark:border-[#0a2f26] focus:border-primary"
                    placeholder="Enter your email"
                    placeholderTextColor="#52525b"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />
            </View>

            <View className="mb-6">
                <Text className="text-gray-900 dark:text-white font-medium mb-2">Password</Text>
                <View className="w-full h-14 bg-[#f7fafc] dark:bg-[#05201a] rounded-xl px-4 flex-row items-center border border-[#edf2f7] dark:border-[#0a2f26] focus:border-primary">
                    <TextInput
                        className="flex-1 text-gray-900 dark:text-white h-full"
                        placeholder="Enter your password"
                        placeholderTextColor="#52525b"
                        secureTextEntry={!showPassword}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#a0aec0" />
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity
                className="w-full h-14 bg-primary rounded-xl items-center justify-center mb-6"
                onPress={handleLogin}
                disabled={isLoading}
            >
                {isLoading ? (
                    <ActivityIndicator color="black" />
                ) : (
                    <Text className="text-black font-semibold text-lg">Sign In</Text>
                )}
            </TouchableOpacity>

            <View className="flex-row justify-center mt-4">
                <Text className="text-[#718096] dark:text-[#a0aec0]">Don't have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                    <Text className="text-primary font-bold">Register</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
