import { NavigationContainer, DefaultTheme, Theme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./src/screens/HomeScreen";
import LaunchScreen from "./src/screens/LaunchScreen";
import RocketsScreen from "./src/screens/RocketsScreen";
import CompanyScreen from "./src/screens/CompanyScreen";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import "./global.css"

const Tab = createBottomTabNavigator();

const MyTheme: Theme = {
    ...DefaultTheme,
    dark: true,
    colors: {
        ...DefaultTheme.colors,
        primary: "white",
        background: "black",
        card: "black",
        text: "white",
        border: "gray",
        notification: "red",
    },
};

export default function App() {
    return (
        <NavigationContainer theme={MyTheme}>
            <StatusBar style="light" />
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerTitle: "SPACEX EXPLORER",
                    headerStyle: {
                        backgroundColor: "black",
                        shadowColor: "transparent", // iOS: remove shadow
                        elevation: 0,               // Android: remove shadow
                    },
                    headerShadowVisible: false,
                    headerTintColor: "white",
                    headerTitleAlign: "center",
                    tabBarStyle: {
                        backgroundColor: "#0e0e0e",
                        borderTopColor: "white",   // thickness of the line
                        paddingTop: 8,             // pushes content down, makes line appear higher
                        height: 100,                // adjust tab bar height so spacing feels natural
                    },
                    tabBarActiveTintColor: "white",
                    tabBarInactiveTintColor: "gray",
                    tabBarIcon: ({ color, size }) => {
                        let iconName: keyof typeof Ionicons.glyphMap;

                        switch (route.name) {
                            case "Home": iconName = "home"; break;
                            case "Launches": iconName = "time"; break;
                            case "Rockets": iconName = "rocket"; break;
                            case "Company": iconName = "business"; break;
                            default: iconName = "ellipse";
                        }

                        return <Ionicons name={iconName} size={size} color={color} />;
                    },
                })}
            >
                <Tab.Screen name="Home" component={HomeScreen} />
                <Tab.Screen name="Launches" component={LaunchScreen} />
                <Tab.Screen name="Rockets" component={RocketsScreen} />
                <Tab.Screen name="Company" component={CompanyScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}
