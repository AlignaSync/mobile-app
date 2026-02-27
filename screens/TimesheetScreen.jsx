import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import api from '../api/axios';

export default function TimesheetScreen() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        fetchTimesheets();
    }, []);

    const fetchTimesheets = async () => {
        try {
            const response = await api.get('/attendance/my');
            setRecords(response.data);
        } catch (error) {
            console.error('Error fetching timesheets:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        fetchTimesheets();
    };

    const formatDate = (dateString) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString(undefined, {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
    };

    const formatTime = (dateString) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const calculateDuration = (start, end) => {
        if (!start || !end) return '-';
        const diff = new Date(end) - new Date(start);
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${minutes}m`;
    };

    const renderItem = ({ item }) => (
        <View className={`mb-3 p-4 rounded-xl border ${isDark ? 'bg-[#05201a] border-gray-800' : 'bg-white border-gray-100 shadow-sm'}`}>
            <View className="flex-row justify-between mb-2">
                <Text className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {formatDate(item.clockInTime)}
                </Text>
                <View className={`px-2 py-1 rounded-full ${item.status === 'completed' ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-amber-100 dark:bg-amber-900/30'}`}>
                    <Text className={`text-xs font-medium ${item.status === 'completed' ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                        {item.status.toUpperCase()}
                    </Text>
                </View>
            </View>

            <View className="flex-row justify-between items-center">
                <View>
                    <Text className={`text-xs mb-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Clock In</Text>
                    <Text className={`text-base font-semibold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        {formatTime(item.clockInTime)}
                    </Text>
                </View>

                <Ionicons name="arrow-forward" size={16} color={isDark ? '#4b5563' : '#9ca3af'} />

                <View>
                    <Text className={`text-xs mb-1 text-right ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Clock Out</Text>
                    <Text className={`text-base font-semibold text-right ${isDark ? 'text-red-400' : 'text-red-500'}`}>
                        {formatTime(item.clockOutTime)}
                    </Text>
                </View>
            </View>

            {item.clockOutTime && (
                <View className={`mt-3 pt-3 border-t ${isDark ? 'border-gray-800' : 'border-gray-100'} flex-row justify-between items-center`}>
                    <Text className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Total Duration</Text>
                    <Text className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {calculateDuration(item.clockInTime, item.clockOutTime)}
                    </Text>
                </View>
            )}
        </View>
    );

    if (loading) {
        return (
            <View className="flex-1 items-center justify-center bg-white dark:bg-[#02120e]">
                <ActivityIndicator size="large" color="#10b981" />
            </View>
        );
    }

    return (
        <View className="flex-1 bg-gray-50 dark:bg-[#02120e] px-4 pt-10">
            <Text className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                My Timesheets
            </Text>

            <FlatList
                data={records}
                renderItem={renderItem}
                keyExtractor={item => item._id}
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#10b981" />
                }
                ListEmptyComponent={
                    <View className="items-center justify-center py-10">
                        <Ionicons name="documents-outline" size={48} color={isDark ? '#4b5563' : '#9ca3af'} />
                        <Text className={`mt-4 text-center ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            No attendance records found
                        </Text>
                    </View>
                }
            />
        </View>
    );
}
