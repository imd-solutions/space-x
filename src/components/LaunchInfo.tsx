import React, {useEffect, useState} from "react";
import { View, Text, Image } from "react-native";

export default function LaunchInfo({ launch }: any) {
    const isSuccess = launch.success;

    const [rocketName, setRocketName] = useState<string>("");

    useEffect(() => {
        const fetchRocket = async () => {
            if (!launch.rocket) return;
            try {
                const res = await fetch(`https://api.spacexdata.com/v4/rockets/${launch.rocket}`);
                const data = await res.json();
                setRocketName(data.name); // full rocket name
            } catch (error) {
                console.error("Error fetching rocket:", error);
            }
        };

        fetchRocket();
    }, [launch.rocket]);

    return (
        <View className="flex-row bg-primary rounded-xl p-4 items-center">
            {/* Left: Image */}
            <Image
                source={{
                    uri: launch.links?.patch?.small || "https://via.placeholder.com/80",
                }}
                className="w-20 h-20 rounded-lg mr-4"
                resizeMode="contain"
            />

            {/* Right: Info */}
            <View className="flex-1">
                {/* Launch name */}
                <Text className="text-xl font-bold text-white mb-1">
                    {launch.name}
                </Text>

                {/* Badge */}
                <View
                    className={`self-start px-2 rounded-full mb-2 ${
                        isSuccess ? "bg-green-700" : "bg-red-700"
                    }`}
                >
                    <Text className="text-white text-xs font-semibold">
                        {isSuccess ? "SUCCESS" : "FAILURE"}
                    </Text>
                </View>

                {/* Rocket name */}
                <Text className="text-white">
                    <Text className="font-bold">{rocketName || launch.rocket}</Text>

                </Text>
            </View>
        </View>
    );
}
