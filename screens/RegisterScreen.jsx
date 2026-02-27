import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [showPassword, setShowPassword] = React.useState(false);

    const { register, isLoading } = React.useContext(AuthContext);

    const handleRegister = () => {
        if (!name || !email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        register(name, email, password, 'employee').then(() => {
            Alert.alert('Success', 'Account created! Please login.');
            navigation.goBack();
        }).catch(err => {
            Alert.alert('Registration Failed', err.response?.data?.message || 'Something went wrong');
        });
    };

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-[#02120e] justify-center px-6">
            <TouchableOpacity onPress={() => navigation.goBack()} className="absolute top-12 left-6 z-10">
                <Ionicons name="arrow-back" size={24} color="#00b87c" />
            </TouchableOpacity>

            <View className="items-center mb-8">
                <Text className="text-3xl font-bold text-gray-900 dark:text-white">Create Account</Text>
                <Text className="text-[#718096] dark:text-[#a0aec0] text-base">Join the team</Text>
            </View>

            <View className="mb-4">
                <Text className="text-gray-900 dark:text-white font-medium mb-2">Full Name</Text>
                <TextInput
                    className="w-full h-14 bg-[#f7fafc] dark:bg-[#05201a] rounded-xl px-4 text-gray-900 dark:text-white border border-[#edf2f7] dark:border-[#0a2f26] focus:border-primary"
                    placeholder="Enter your full name"
                    placeholderTextColor="#52525b"
                    value={name}
                    onChangeText={setName}
                />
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
                        placeholder="Create a password"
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
                onPress={handleRegister}
                disabled={isLoading}
            >
                {isLoading ? (
                    <ActivityIndicator color="black" />
                ) : (
                    <Text className="text-black font-semibold text-lg">Sign Up</Text>
                )}
            </TouchableOpacity>

            <View className="flex-row justify-center mt-4">
                <Text className="text-[#718096] dark:text-[#a0aec0]">Already have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text className="text-primary font-bold">Login</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
