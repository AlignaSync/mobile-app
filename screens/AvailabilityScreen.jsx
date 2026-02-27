import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TouchableOpacity, Alert, ActivityIndicator, FlatList } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import api from '../api/axios';

const DAYS_MAP = {
    0: 'sunday',
    1: 'monday',
    2: 'tuesday',
    3: 'wednesday',
    4: 'thursday',
    5: 'friday',
    6: 'saturday',
};

// Helper to get dates for a week
const getWeekDates = (offset = 0) => {
    const today = new Date();
    const currentDay = today.getDay(); // 0-6
    const diff = today.getDate() - currentDay + (currentDay === 0 ? -6 : 1); // Adjust to get Monday
    const monday = new Date(today.setDate(diff + (offset * 7)));

    const week = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        week.push(d);
    }
    return week;
};

export default function AvailabilityScreen() {
    const { theme } = useTheme();
    const { userInfo: user } = useContext(AuthContext);
    const isDark = true; // Force dark theme for this specific design requirement or use: theme === 'dark';

    const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
    const [weekDates, setWeekDates] = useState(getWeekDates(0));
    const [availability, setAvailability] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setWeekDates(getWeekDates(currentWeekOffset));
    }, [currentWeekOffset]);

    useEffect(() => {
        if (user && user.availability) {
            setAvailability(user.availability);
        }
    }, [user]);

    const toggleAvailability = (dayId) => {
        setAvailability(prev => {
            const newAvail = { ...prev };
            if (newAvail[dayId]) {
                delete newAvail[dayId];
            } else {
                newAvail[dayId] = ["09:00-17:00"]; // Default full day
            }
            return newAvail;
        });
    };

    const saveAvailability = async () => {
        setSaving(true);
        try {
            await api.put('/users/profile', { availability });
            Alert.alert('Success', 'Availability updated');
        } catch (error) {
            console.error('Error saving availability:', error);
            Alert.alert('Error', 'Failed to update availability');
        } finally {
            setSaving(false);
        }
    };

    const formatDateRange = (dates) => {
        const start = dates[0];
        const end = dates[6];
        const options = { month: 'short', day: 'numeric' };
        return `${start.toLocaleDateString('en-US', options)} - ${end.toLocaleDateString('en-US', options)}`;
    };

    const renderDayRow = ({ item }) => {
        const dayId = DAYS_MAP[item.getDay()];
        const isAvailable = !!availability[dayId];
        const dateNum = item.getDate();
        const dayName = item.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();

        return (
            <TouchableOpacity
                onPress={() => toggleAvailability(dayId)}
                activeOpacity={0.7}
                className="flex-row items-center justify-between py-4 border-b border-gray-800"
            >
                <View>
                    <Text className="text-gray-500 text-xs font-bold mb-0.5">{dayName}</Text>
                    <Text className="text-white text-xl font-bold">{dateNum}</Text>
                </View>

                <View className="flex-row items-center">
                    <Text className={`mr-3 ${isAvailable ? 'text-white' : 'text-gray-600'}`}>
                        {isAvailable ? 'All Day' : 'Unavailable'}
                    </Text>
                    <View className={`w-3 h-3 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-gray-700'}`} />
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View className="flex-1 bg-[#121212] pt-12 px-5">
            {/* Header */}
            <View className="flex-row justify-between items-center mb-6">
                <TouchableOpacity><Ionicons name="menu" size={24} color="white" /></TouchableOpacity>
                <Text className="text-white text-lg font-medium">Availability</Text>
                <TouchableOpacity onPress={saveAvailability}>
                    {saving ? <ActivityIndicator size="small" color="white" /> : <Ionicons name="save-outline" size={24} color="white" />}
                </TouchableOpacity>
            </View>

            {/* Week Selector */}
            <View className="flex-row justify-between mb-8 pb-2 border-b border-gray-800">
                <TouchableOpacity onPress={() => setCurrentWeekOffset(c => c - 1)}>
                    <Text className="text-gray-500 font-medium">Prev</Text>
                </TouchableOpacity>
                <View className="border-b-2 border-white pb-2">
                    <Text className="text-white font-bold text-base">
                        {formatDateRange(weekDates)}
                    </Text>
                </View>
                <TouchableOpacity onPress={() => setCurrentWeekOffset(c => c + 1)}>
                    <Text className="text-gray-500 font-medium">Next</Text>
                </TouchableOpacity>
            </View>

            {/* Status Indicator */}
            <View className="flex-row items-center mb-6">
                <View className="w-2 h-2 rounded-full bg-emerald-500 mr-2" />
                <Text className="text-white font-bold">Approved</Text>
            </View>

            {/* List */}
            <FlatList
                data={weekDates}
                renderItem={renderDayRow}
                keyExtractor={item => item.toISOString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
}
