import { View, Text } from "react-native";
import React from "react";

type MiniCardProps = {
    icon: React.ReactNode;
    title: string;
};

export default function MiniCard({ icon, title }: MiniCardProps) {
    return (
        <View className="flex-1 bg-primary rounded-xl p-4 mx-1 items-center flex-col justify-between">
            {icon}
            <Text className="text-white mt-2 text-xs">{title}</Text>
        </View>
    );
}
