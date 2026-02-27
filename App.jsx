import './global.css';
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import ClockInScreen from './screens/ClockInScreen';
import AvailabilityScreen from './screens/AvailabilityScreen';
import TimesheetScreen from './screens/TimesheetScreen';
import CalendarScreen from './screens/CalendarScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import RequestScreen from './screens/RequestScreen';
import CustomDrawer from './components/CustomDrawer';
import { SessionProvider, AuthContext } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Tab Navigator
function MainTabs() {
    const insets = useSafeAreaInsets();
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: isDark ? '#02120e' : '#ffffff',
                    borderTopColor: isDark ? '#05201a' : '#e2e8f0',
                    height: 60 + insets.bottom,
                    paddingTop: 10,
                    paddingBottom: insets.bottom,
                },
                tabBarActiveTintColor: '#00b87c',
                tabBarInactiveTintColor: isDark ? '#a0aec0' : '#718096',
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
                    else if (route.name === 'Availability') iconName = focused ? 'checkmark-circle' : 'checkmark-circle-outline';
                    else if (route.name === 'Timesheet') iconName = focused ? 'list' : 'list-outline';
                    else if (route.name === 'Calendar') iconName = focused ? 'calendar' : 'calendar-outline';
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Dashboard" component={HomeScreen} />
            <Tab.Screen name="Availability" component={AvailabilityScreen} />
            <Tab.Screen name="Timesheet" component={TimesheetScreen} />
            <Tab.Screen name="Calendar" component={CalendarScreen} />
        </Tab.Navigator>
    );
}

// Drawer Navigator
function DrawerNav() {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawer {...props} />}
            screenOptions={{
                headerShown: false,
                drawerStyle: {
                    backgroundColor: isDark ? '#02120e' : '#ffffff',
                    width: '80%',
                },
                drawerActiveBackgroundColor: '#00b87c',
                drawerActiveTintColor: '#fff',
                drawerInactiveTintColor: isDark ? '#a0aec0' : '#718096',
                drawerLabelStyle: {
                    marginLeft: -10,
                    fontSize: 16,
                },
                drawerItemStyle: {
                    paddingHorizontal: 10,
                },
            }}
        >
            <Drawer.Screen
                name="HomeTabs"
                component={MainTabs}
                options={{
                    title: 'Home',
                    drawerIcon: ({ color }) => (
                        <Ionicons name="home-outline" size={22} color={color} />
                    ),
                }}
            />
            {/* Add more drawer screens here if needed */}
            <Drawer.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    drawerIcon: ({ color }) => (
                        <Ionicons name="person-outline" size={22} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    drawerIcon: ({ color }) => (
                        <Ionicons name="settings-outline" size={22} color={color} />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
}

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SessionProvider>
                <ThemeProvider>
                    <AppNav />
                </ThemeProvider>
            </SessionProvider>
        </GestureHandlerRootView>
    );
}

function AppNav() {
    const { userToken } = React.useContext(AuthContext);
    const { theme } = useTheme();

    return (
        <NavigationContainer>
            <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {userToken !== null ? (
                    <>
                        <Stack.Screen name="DrawerRoot" component={DrawerNav} />
                        <Stack.Screen
                            name="ClockIn"
                            component={ClockInScreen}
                            options={{ presentation: 'transparentModal', animation: 'fade' }}
                        />
                    </>
                ) : (
                    <>
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Register" component={RegisterScreen} />
                    </>
                )}
                <Stack.Screen
                    name="Request"
                    component={RequestScreen}
                    options={{ presentation: 'modal' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
