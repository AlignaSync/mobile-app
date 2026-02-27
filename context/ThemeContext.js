import React from 'react';
import { useColorScheme } from 'nativewind';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = React.createContext();

export const ThemeProvider = ({ children }) => {
    const { colorScheme, setColorScheme } = useColorScheme();
    const [theme, setTheme] = React.useState(colorScheme);

    React.useEffect(() => {
        const loadTheme = async () => {
            try {
                const savedTheme = await AsyncStorage.getItem('userTheme');
                if (savedTheme) {
                    setColorScheme(savedTheme);
                    setTheme(savedTheme);
                }
            } catch (error) {
                console.log('Error loading theme:', error);
            }
        };
        loadTheme();
    }, []);

    const toggleTheme = async () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        setColorScheme(newTheme);
        try {
            await AsyncStorage.setItem('userTheme', newTheme);
        } catch (error) {
            console.log('Error saving theme:', error);
        }
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => React.useContext(ThemeContext);
