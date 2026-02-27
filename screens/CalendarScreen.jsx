import React, { useState, useEffect, useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CalendarScreen() {
    const insets = useSafeAreaInsets();
    const { userInfo: user } = useContext(AuthContext);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [markedDates, setMarkedDates] = useState({});
    const [eventsMap, setEventsMap] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            fetchData();
        }
    }, [user, selectedDate]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [shiftsRes, attendanceRes] = await Promise.all([
                api.get(`/shifts?userId=${user._id}`),
                api.get('/attendance/my')
            ]);

            const newMarkedDates = {};
            const newEventsMap = {};

            // Helper to process date keys
            const processEvent = (date, type, data, dotColor) => {
                if (!newMarkedDates[date]) {
                    newMarkedDates[date] = { dots: [] };
                }
                const key = `${type}-${data._id}`;
                if (!newMarkedDates[date].dots.find(d => d.key === key)) {
                    newMarkedDates[date].dots.push({ key: key, color: dotColor });
                }

                if (!newEventsMap[date]) newEventsMap[date] = [];
                newEventsMap[date].push({ type, data });
            };

            // Process Shifts
            shiftsRes.data.forEach(shift => {
                const date = shift.date.split('T')[0];
                processEvent(date, 'shift', shift, '#8b5cf6'); // Purple for shifts
            });

            // Process Attendance
            attendanceRes.data.forEach(record => {
                const date = record.clockInTime.split('T')[0];
                const color = record.status === 'completed' ? '#10b981' : '#f59e0b';
                processEvent(date, 'attendance', record, color);
            });

            // Mark selected date
            const finalMarkedDates = { ...newMarkedDates };
            if (finalMarkedDates[selectedDate]) {
                finalMarkedDates[selectedDate] = {
                    ...finalMarkedDates[selectedDate],
                    selected: true,
                    selectedColor: '#8b5cf6',
                    selectedTextColor: '#ffffff'
                };
            } else {
                finalMarkedDates[selectedDate] = {
                    selected: true,
                    selectedColor: '#8b5cf6',
                    selectedTextColor: '#ffffff'
                };
            }

            setMarkedDates(finalMarkedDates);
            setEventsMap(newEventsMap);

        } catch (error) {
            console.error('Error fetching calendar data:', error);
        } finally {
            setLoading(false);
        }
    };

    const onDayPress = (day) => {
        setSelectedDate(day.dateString);
    };

    const renderEventCard = (event, index) => {
        const isShift = event.type === 'shift';
        const data = event.data;
        const startTime = isShift ? new Date(data.startTime) : new Date(data.clockInTime);
        const endTime = isShift ? new Date(data.endTime) : (data.clockOutTime ? new Date(data.clockOutTime) : null);

        const timeString = `${startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${endTime ? endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Active'}`;
        const duration = endTime ? ((endTime - startTime) / (1000 * 60 * 60)).toFixed(1) + 'h' : '--';

        // Status Logic
        let status = 'Pending';
        let statusColor = 'bg-orange-100 text-orange-600 border-orange-400';

        if (!isShift) {
            status = data.status === 'completed' ? 'Confirmed' : 'Active';
            statusColor = data.status === 'completed' ? 'bg-emerald-100 text-emerald-600 border-emerald-500' : 'bg-blue-100 text-blue-600 border-blue-500';
        } else if (new Date(data.startTime) < new Date()) {
            status = 'Unverified'; // Past shift but no attendance record linked here (conceptual)
            statusColor = 'bg-gray-100 text-gray-600 border-gray-400';
        }

        return (
            <View key={index} className="flex-row bg-white rounded-2xl mb-4 shadow-sm elevation-2 overflow-hidden">
                {/* Colored Left Border */}
                <View className={`w-1.5 ${statusColor.split(' ')[2].replace('border-', 'bg-')}`} />

                <View className="flex-1 p-4 flex-row justify-between items-center">
                    <View>
                        <View className="flex-row items-center mb-1">
                            <Ionicons name="time-outline" size={16} color="#4b5563" />
                            <Text className="text-gray-900 font-bold ml-1.5 text-base">{timeString}</Text>
                        </View>

                        <View className="flex-row items-center mb-2">
                            <Ionicons name="location-outline" size={14} color="#9ca3af" />
                            <Text className="text-gray-500 text-sm ml-1">Downtown Store</Text>
                        </View>

                        <View className="flex-row items-center space-x-2">
                            <Text className="text-gray-400 text-xs font-medium">{isShift ? data.role : 'Attendance'}</Text>
                            <View className={`px-2 py-0.5 rounded-full ${statusColor.split(' ')[0]}`}>
                                <Text className={`text-[10px] font-bold ${statusColor.split(' ')[1]}`}>{status}</Text>
                            </View>
                        </View>
                    </View>

                    <View className="items-end">
                        <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
                        <Text className="text-gray-400 text-xs mt-2 font-medium">{duration}</Text>
                    </View>
                </View>
            </View>
        );
    };

    const selectedDateObj = new Date(selectedDate);

    return (
        <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
            {/* Header */}
            <View className="px-5 py-4 flex-row justify-between items-center bg-white">
                <View>
                    <Text className="text-2xl font-bold text-gray-900">
                        {selectedDateObj.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </Text>
                    <Text className="text-gray-500 text-sm mt-0.5">
                        {selectedDateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </Text>
                </View>
                <View className="flex-row items-center space-x-3">
                    <TouchableOpacity className="w-10 h-10 bg-gray-50 rounded-full items-center justify-center">
                        <Ionicons name="notifications-outline" size={22} color="#1f2937" />
                    </TouchableOpacity>
                    <View className="w-10 h-10 bg-purple-100 rounded-full items-center justify-center">
                        <Text className="text-purple-600 font-bold text-lg">{user?.name ? user.name[0] : 'U'}</Text>
                    </View>
                </View>
            </View>

            {/* Calendar Widget */}
            <Calendar
                current={selectedDate}
                onDayPress={onDayPress}
                markedDates={markedDates}
                markingType={'multi-dot'}
                theme={{
                    backgroundColor: '#ffffff',
                    calendarBackground: '#ffffff',
                    textSectionTitleColor: '#9ca3af',
                    selectedDayBackgroundColor: '#8b5cf6',
                    selectedDayTextColor: '#ffffff',
                    todayTextColor: '#8b5cf6',
                    dayTextColor: '#1f2937',
                    textDisabledColor: '#d1d5db',
                    dotColor: '#8b5cf6',
                    selectedDotColor: '#ffffff',
                    arrowColor: '#1f2937',
                    monthTextColor: '#1f2937',
                    textDayFontWeight: '500',
                    textMonthFontWeight: 'bold',
                    textDayHeaderFontWeight: '500',
                    textDayFontSize: 16,

                    // Hide the default header since we built a custom one? 
                    // Keeping it simple for now, standard header is fine but maybe hide title
                    textMonthFontSize: 0, // Hack to hide month title if needed, or better:
                    // 'stylesheet.calendar.header': { header: { height: 0 } } // Advanced theming
                }}
                // Hide default header title to rely on our custom one
                renderHeader={() => null}
            />

            {/* Your Shifts Section */}
            <View className="flex-1 bg-gray-50 rounded-t-[30px] px-5 pt-6 mt-4 shadow-inner">
                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-lg font-bold text-gray-900">Your Shifts</Text>
                    <View className="flex-row bg-gray-200 rounded-lg p-0.5">
                        <TouchableOpacity className="p-1.5 bg-white rounded-md shadow-sm">
                            <Ionicons name="grid-outline" size={16} color="#4b5563" />
                        </TouchableOpacity>
                        <TouchableOpacity className="p-1.5 ml-1">
                            <Ionicons name="list-outline" size={16} color="#9ca3af" />
                        </TouchableOpacity>
                    </View>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    {eventsMap[selectedDate] && eventsMap[selectedDate].length > 0 ? (
                        eventsMap[selectedDate].map((event, index) => renderEventCard(event, index))
                    ) : (
                        <View className="items-center justify-center py-10 opacity-50">
                            <Ionicons name="calendar-outline" size={48} color="#9ca3af" />
                            <Text className="text-gray-400 mt-2 font-medium">No shifts for this day</Text>
                        </View>
                    )}
                    <View className="h-10" />
                </ScrollView>
            </View>
        </View>
    );
}
