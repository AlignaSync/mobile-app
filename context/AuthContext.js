import React from 'react';
import * as SecureStore from 'expo-secure-store';
import api from '../api/axios';

export const AuthContext = React.createContext();

export const SessionProvider = ({ children }) => {
    const [isLoading, setIsLoading] = React.useState(false);
    const [userToken, setUserToken] = React.useState(null);
    const [userInfo, setUserInfo] = React.useState(null);

    const login = async (email, password) => {
        setIsLoading(true);
        try {
            const response = await api.post('/auth/login', {
                email,
                password
            });
            const { token, user } = response.data;

            setUserInfo(user);
            setUserToken(token);

            await SecureStore.setItemAsync('userToken', token);
            await SecureStore.setItemAsync('userInfo', JSON.stringify(user));

        } catch (error) {
            console.log(`Login error: ${error}`);
            throw error; // Let the UI handle the error display
        } finally {
            setIsLoading(false);
        }
    }

    const register = async (name, email, password, role) => {
        setIsLoading(true);
        try {
            await api.post('/auth/register', {
                name,
                email,
                password,
                role
            });
            // Automatically login or return success to redirect
        } catch (error) {
            console.log(`Register error: ${error}`);
            throw error;
        } finally {
            setIsLoading(false);
        }
    }

    const logout = async () => {
        setIsLoading(true);
        setUserToken(null);
        setUserInfo(null);
        await SecureStore.deleteItemAsync('userToken');
        await SecureStore.deleteItemAsync('userInfo');
        setIsLoading(false);
    }

    const isLoggedIn = async () => {
        try {
            setIsLoading(true);
            let userToken = await SecureStore.getItemAsync('userToken');
            let userInfo = await SecureStore.getItemAsync('userInfo');

            if (userToken) {
                setUserToken(userToken);
                setUserInfo(JSON.parse(userInfo));
            }
        } catch (error) {
            console.log(`isLoggedIn error: ${error}`);
        } finally {
            setIsLoading(false);
        }
    }

    React.useEffect(() => {
        isLoggedIn();
    }, []);

    return (
        <AuthContext.Provider value={{ login, register, logout, isLoading, userToken, userInfo }}>
            {children}
        </AuthContext.Provider>
    );
}
