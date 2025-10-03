import {View, Text, FlatList } from "react-native";
import { useEffect, useState } from "react";
import LaunchInfo from "@/components/LaunchInfo";
import { getLaunches } from "@/services/space-x-api";
import SelectCard from "@/components/SelectCard";

export default function LaunchScreen() {
    const [launches, setLaunches] = useState<any[]>([]);
    const [selectedFilter, setSelectedFilter] = useState("All");

    const selectCards = [
        { title: "All" },
        { title: "Upcoming" },
        { title: "Past" }
    ];

    useEffect(() => {
        getLaunches().then(setLaunches).catch(console.error);
    }, []);

    return (
        <View className="flex-1 bg-black p-4">
            <Text className="text-white text-3xl font-bold mb-4">Launches</Text>
            <View className="flex-row justify-between">
                {selectCards.map((card, index) => (
                    <SelectCard
                        key={index}
                        title={card.title}
                        selected={selectedFilter === card.title}
                        onPress={() => setSelectedFilter(card.title)}
                    />
                ))}
            </View>

            <FlatList
                data={launches.slice(0, 10)}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View className="flex mt-4">
                        <LaunchInfo launch={item} />
                    </View>
                )}
            />
        </View>
    );
}

