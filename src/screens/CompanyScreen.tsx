import { View, Text } from "react-native";
import { useEffect, useState } from "react";
import { getCompany } from "@/services/space-x-api";

export default function CompanyScreen() {
    const [company, setCompany] = useState<any>(null);

    useEffect(() => {
        getCompany().then(setCompany).catch(console.error);
    }, []);

    if (!company) {
        return (
            <View className="flex-1 bg-black p-4 items-center justify-center">
                <Text className="text-white text-lg">No company information available.</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-black p-4">

            <Text className="text-white text-3xl font-bold mb-4">Company Info</Text>
            <View className="p-4 bg-primary rounded-xl mt-4 space-y-4">
                <Text className="text-white text-xl mb-4">{company.name}</Text>

                <View className="flex-row justify-between py-1">
                    <Text className="text-gray-300 font-semibold">FOUNDER</Text>
                    <Text className="text-white">{company.founder}</Text>
                </View>

                <View className="flex-row justify-between py-1">
                    <Text className="text-gray-300 font-semibold">FOUNDED</Text>
                    <Text className="text-white">{company.founded}</Text>
                </View>

                <View className="flex-row justify-between py-1">
                    <Text className="text-gray-300 font-semibold">EMPLOYEES</Text>
                    <Text className="text-white">{company.employees}</Text>
                </View>

                <View className="flex-row justify-between py-1">
                    <Text className="text-gray-300 font-semibold">HQ</Text>
                    <Text className="text-white">
                        {company.headquarters.city}, {company.headquarters.state}
                    </Text>
                </View>

                <View className="flex-row justify-between py-1">
                    <Text className="text-gray-300 font-semibold">VALUATION</Text>
                    <Text className="text-white">${company.valuation.toLocaleString()}</Text>
                </View>

            </View>
            {company.milestones && company.milestones.length > 0 && (
                <View className="p-4 bg-primary rounded-xl mt-4 space-y-4">
                    <Text className="text-white text-xl mb-4">Milestones</Text>

                    {company.milestones.map((m: any, index: number) => (
                        <View
                            key={index}
                            className="bg-gray-800 rounded-xl p-3"
                        >
                            <Text className="text-white font-semibold">{m.title}</Text>
                            <Text className="text-gray-300">{m.info}</Text>
                        </View>
                    ))}
                </View>
            )}
        </View>
    )
}
