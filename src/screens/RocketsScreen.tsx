import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, Dimensions, TouchableOpacity } from "react-native";

export default function RocketsScreen() {
    const [rockets, setRockets] = useState<[]>([]);
    const screenWidth = Dimensions.get("window").width;
    const cardWidth = (screenWidth - 16 * 3) / 2; // 16px padding between 2 cards + container

    useEffect(() => {
        fetch("https://api.spacexdata.com/v4/rockets")
            .then((res) => res.json())
            .then(setRockets)
            .catch((err) => console.error(err));
    }, []);

    const renderRocketCard = ({ item }: { item: any }) => (
        <TouchableOpacity className="bg-primary rounded-xl mb-4 mx-2" style={{ width: cardWidth }}>
            <Image
                source={{ uri: item.flickr_images[0] }}
                className="w-full h-48 rounded-t-xl"
                resizeMode="cover"
            />
            <View className="p-2">
                <Text className="text-white font-bold text-lg mb-1">{item.name}</Text>
                <Text className="text-sm font-semibold text-white mb-1">
                    {item.active ? "Active" : "Inactive"}
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View className="flex-1 bg-black p-4">
            <Text className="text-white text-3xl font-bold mb-4">Rockets</Text>

            <FlatList
                data={rockets}
                keyExtractor={(item) => item.id}
                renderItem={renderRocketCard}
                numColumns={2} // 2 cards per row
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 16 }}
            />
        </View>
    );
}
