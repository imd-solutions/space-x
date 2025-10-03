import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Launch, Rocket } from "@/types";

function getTimeLeft(targetISO: string) {
    const now = new Date().getTime();
    const t = new Date(targetISO).getTime();
    const diff = Math.max(0, t - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    return { diff, days, hours, minutes };
}

export default function NextLaunchCard() {
    const [launch, setLaunch] = useState<Launch | null>(null);
    const [rocket, setRocket] = useState<Rocket | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [, forceTick] = useState(0);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        let cancelled = false;

        (async () => {
            try {
                setError(null);
                const res = await fetch("https://api.spacexdata.com/v4/launches/query", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        query: { upcoming: true },
                        options: { limit: 1, sort: { date_utc: "asc" } },
                    }),
                });



                if (!res.ok) throw new Error("Failed to load next launch");

                const { docs } = await res.json();
                const data: Launch | null = docs.length > 0 ? docs[0] : null;

                console.log('Data', data)

                if (cancelled) return;
                setLaunch(data);

                // Fetch rocket name
                if (data?.rocket) {
                    const r = await fetch(`https://api.spacexdata.com/v4/rockets/${data.rocket}`);
                    if (!r.ok) throw new Error("Failed to load rocket");
                    const rocketData: Rocket = await r.json();
                    if (!cancelled) setRocket(rocketData);
                }
            } catch (e: any) {
                if (!cancelled) setError(e?.message ?? "Something went wrong");
            }
        })();

        return () => {
            cancelled = true;
        };
    }, []);

    // Live tick every 1s for the countdown
    useEffect(() => {
        intervalRef.current && clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => forceTick((x) => x + 1), 1000);
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    const countdown = useMemo(() => {
        if (!launch?.date_utc) return null;
        return getTimeLeft(launch.date_utc);
    }, [launch]);

    const done = countdown && countdown.diff === 0;

    return (
        <View className="bg-primary rounded-2xl p-4 w-full">
            {/* Header */}
            <View className="flex-row items-center mb-3">
                <Text className="text-white font-semibold text-base">
                    NEXT LAUNCH
                </Text>
            </View>

            {/* Content */}
            {!launch && !error && (
                <View className="py-4 flex-row items-center">
                    <ActivityIndicator />
                    <Text className="text-neutral-300 ml-3">Loading…</Text>
                </View>
            )}

            {error && (
                <Text className="text-red-400">
                    {error}
                </Text>
            )}

            {launch && (
                <>
                    <Text className="text-white text-4xl font-bold" numberOfLines={1}>
                        {rocket?.name ?? "—"}
                    </Text>
                    <Text className="text-neutral-400 mt-1" numberOfLines={1}>
                        {launch.name}
                    </Text>

                    <View className="mt-4 flex-row items-baseline">
                        {done ? (
                            <Text className="text-white text-lg font-semibold">
                                Launch window now / passed
                            </Text>
                        ) : countdown ? (
                            <View className="flex-row items-center">
                                <TimePill label="D" value={countdown.days} />
                                <Separator />
                                <TimePill label="H" value={countdown.hours} />
                                <Separator />
                                <TimePill label="M" value={countdown.minutes} />
                            </View>
                        ) : null}
                    </View>
                </>
            )}
        </View>
    );
}

function TimePill({ value, label }: { value: number; label: string }) {
    return (
        <View className="items-center">
            <View className="px-3 py-2 rounded-xl bg-black/40">
                <Text className="text-white text-2xl font-bold tabular-nums">
                    {String(value).padStart(2, "0")}
                </Text>
            </View>
            <Text className="text-neutral-400 text-xs mt-1">{label}</Text>
        </View>
    );
}

function Separator() {
    return <View className="w-3" />;
}
