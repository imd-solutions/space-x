import { TouchableOpacity, Text } from "react-native";

type SelectCardProps = {
    title: string;
    selected?: boolean;
    onPress?: () => void;
};

export default function SelectCard({ title, selected, onPress }: SelectCardProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.7}
            className={`flex-1 rounded-xl p-4 mx-1 items-center ${
                selected ? "bg-primary" : "bg-gray-800"
            }`}
        >
            <Text className="text-white font-semibold">{title}</Text>
        </TouchableOpacity>
    );
}
