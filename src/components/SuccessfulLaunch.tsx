import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, Image } from "react-native";

export default function SuccessfulLaunch() {
    const [launch, setLaunch] = useState<any>(null);
    const [rocketName, setRocketName] = useState<string>("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLastSuccessfulLaunch = async () => {
            try {
                const res = await fetch("https://api.spacexdata.com/v4/launches/query", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        query: { success: true },
                        options: { limit: 1, sort: { date_utc: "desc" } },
                    }),
                });

                const data = await res.json();
                if (data.docs && data.docs.length > 0) {
                    const latestLaunch = data.docs[0];
                    setLaunch(latestLaunch);

                    // Fetch rocket name
                    if (latestLaunch.rocket) {
                        const rocketRes = await fetch(
                            `https://api.spacexdata.com/v4/rockets/${latestLaunch.rocket}`
                        );
                        const rocketData = await rocketRes.json();
                        setRocketName(rocketData.name);
                    }
                }
            } catch (error) {
                console.error("Error fetching last successful launch:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchLastSuccessfulLaunch();
    }, []);

    if (loading) {
        return (
            <View className="flex-1 items-center justify-center bg-black">
                <ActivityIndicator size="large" color="white" />
                <Text className="text-white mt-2">Loading...</Text>
            </View>
        );
    }

    if (!launch) {
        return (
            <View className="p-4 bg-primary rounded-xl mt-4">
                <Text className="text-white">No successful launch found.</Text>
            </View>
        );
    }

    return (
        <ScrollView className="p-4 bg-primary rounded-xl mt-4">
            <View className="flex-row items-center">
                <View className="flex-1 mr-3">
                    <View className="flex-row items-center mb-3">
                        <Text className="text-white font-semibold text-base">MISSION</Text>
                    </View>

                    <View className="flex space-y-2">
                        <Text className="text-2xl font-bold mb-2 text-white">{launch.name}</Text>

                        <View className="self-start px-2 rounded-full mb-2 bg-green-700">
                            <Text className="text-white text-xs font-semibold">SUCCESS</Text>
                        </View>

                        <Text className="text-white text-xl">
                            {new Date(launch.date_utc).toLocaleString()}
                        </Text>

                        <Text className="text-white text-xl">
                            <Text className="font-bold">{rocketName || launch.rocket}</Text>
                        </Text>
                    </View>
                </View>

                {launch.links?.patch?.large && (
                    <Image
                        source={{ uri: launch.links.patch.large }}
                        className="w-48 h-48"
                        resizeMode="contain"
                    />
                )}
            </View>
        </ScrollView>
    );
}
