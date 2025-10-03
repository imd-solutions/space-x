import {View, Text} from 'react-native'
import NextLaunchCard from "@/components/NextLaunchCard";
import { Rocket, Calendar, Clock, Map } from "lucide-react-native";
import SuccessfulLaunch from "@/components/SuccessfulLaunch";
import MiniCard from "@/components/MiniCard";

export default function HomeScreen() {

    const miniCards = [
        { icon: <Rocket size={20} color="white" />, title: "Launch" },
        { icon: <Clock size={20} color="white" />, title: "Review" },
        { icon: <Map size={20} color="white" />, title: "Location" },
        { icon: <Calendar size={20} color="white" />, title: "Stats" },
    ];

    return (
            <View className="flex-1 bg-black p-4">

                <Text className="text-white text-3xl font-bold mb-4">Home</Text>

                <NextLaunchCard />

                <View className="flex-row justify-between mt-4">
                    {miniCards.map((card, index) => (
                        <MiniCard key={index} icon={card.icon} title={card.title} />
                    ))}
                </View>

                <SuccessfulLaunch />

            </View>
        )
}
