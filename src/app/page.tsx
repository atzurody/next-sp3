"use client";

import { useState, useEffect } from "react";

// 型定義
interface VsStage {
    name: string;
    id: string;
    image?: {
        url: string;
    };
    vsStageId?: number;
}

interface StageSchedule {
    startTime: string;
    endTime: string;
    rule: {
        name: string;
        id: string;
    };
    vsStages: VsStage[];
}

interface BankaraSchedules {
    open: StageSchedule[];
    challenge: StageSchedule[];
}

interface SalmonRunSchedule {
    startTime: string;
    endTime: string;
    stage: {
        name: string;
        id: string;
        image?: {
            url: string;
        };
        thumbnailImage?: {
            url: string;
        };
    };
    weapons: Array<{
        name: string;
        id: string;
        image?: {
            url: string;
        };
    }>;
}

interface Stage {
    name: string;
    id: string;
    vsStageId?: number;
    image?: {
        url: string;
    };
    thumbnailImage?: {
        url: string;
    };
}

export default function SplatoonSchedulePage() {
    const [activeTab, setActiveTab] = useState("regular");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentTime, setCurrentTime] = useState(new Date());

    // データ状態
    const [regularSchedules, setRegularSchedules] = useState<StageSchedule[]>([]);
    const [bankaraSchedules, setBankaraSchedules] = useState<BankaraSchedules | null>(null);
    const [xSchedules, setXSchedules] = useState<StageSchedule[]>([]);
    const [salmonRunSchedules, setSalmonRunSchedules] = useState<SalmonRunSchedule[]>([]);
    const [eventSchedules, setEventSchedules] = useState<any[]>([]);
    const [festSchedules, setFestSchedules] = useState<any[]>([]);
    const [stages, setStages] = useState<Stage[]>([]);

    // 現在時刻の更新
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);
        return () => clearInterval(timer);
    }, []);

    // API呼び出し関数
    const fetchData = async () => {
        setLoading(true);
        setError(null);

        try {
            const [regularRes, bankaraRes, xRes, salmonRunRes, eventRes, festRes, stagesRes] = await Promise.all([
                fetch("/api/schedules/regular"),
                fetch("/api/schedules/bankara"),
                fetch("/api/schedules/x"),
                fetch("/api/schedules/salmonRun"),
                fetch("/api/schedules/event"),
                fetch("/api/schedules/fest"),
                fetch("/api/stages"),
            ]);

            if (
                !regularRes.ok ||
                !bankaraRes.ok ||
                !xRes.ok ||
                !salmonRunRes.ok ||
                !eventRes.ok ||
                !festRes.ok ||
                !stagesRes.ok
            ) {
                throw new Error("Failed to fetch data");
            }

            const [regular, bankara, x, salmonRun, event, fest, stagesData] = await Promise.all([
                regularRes.json(),
                bankaraRes.json(),
                xRes.json(),
                salmonRunRes.json(),
                eventRes.json(),
                festRes.json(),
                stagesRes.json(),
            ]);

            console.log("Regular schedules:", regular);
            console.log("Stages data:", stagesData);

            setRegularSchedules(regular);
            setBankaraSchedules(bankara);
            setXSchedules(x);
            setSalmonRunSchedules(salmonRun);
            setEventSchedules(event);
            setFestSchedules(fest);
            setStages(stagesData);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 30 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    // 現在のスケジュールかどうかをチェック
    const isCurrentSchedule = (startTime: string, endTime: string) => {
        const start = new Date(startTime);
        const end = new Date(endTime);
        return currentTime >= start && currentTime < end;
    };

    // 時間フォーマット関数
    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString("ja-JP", {
            month: "numeric",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // 残り時間の計算
    const getTimeRemaining = (endTime: string) => {
        const end = new Date(endTime);
        const diff = end.getTime() - currentTime.getTime();
        if (diff <= 0) return "終了";

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        if (hours > 0) {
            return `あと ${hours}時間${minutes}分`;
        }
        return `あと ${minutes}分`;
    };

    // ルールのアイコン/色を取得（Splatoonカラー）
    const getRuleStyle = (ruleName: string) => {
        const rules: { [key: string]: { gradient: string; icon: string; shadow: string } } = {
            ガチエリア: {
                gradient: "from-orange-400 to-orange-600",
                icon: "◼️",
                shadow: "shadow-orange-300",
            },
            ガチヤグラ: {
                gradient: "from-purple-400 to-purple-600",
                icon: "🏗️",
                shadow: "shadow-purple-300",
            },
            ガチホコバトル: {
                gradient: "from-yellow-400 to-amber-600",
                icon: "🏆",
                shadow: "shadow-yellow-300",
            },
            ガチホコ: {
                gradient: "from-yellow-400 to-amber-600",
                icon: "🏆",
                shadow: "shadow-yellow-300",
            },
            ガチアサリ: {
                gradient: "from-pink-400 to-pink-600",
                icon: "🐚",
                shadow: "shadow-pink-300",
            },
            ナワバリバトル: {
                gradient: "from-lime-400 to-green-500",
                icon: "🎨",
                shadow: "shadow-lime-300",
            },
            "Turf War": {
                gradient: "from-lime-400 to-green-500",
                icon: "🎨",
                shadow: "shadow-lime-300",
            },
            "Splat Zones": {
                gradient: "from-orange-400 to-orange-600",
                icon: "◼️",
                shadow: "shadow-orange-300",
            },
            "Tower Control": {
                gradient: "from-purple-400 to-purple-600",
                icon: "🏗️",
                shadow: "shadow-purple-300",
            },
            Rainmaker: {
                gradient: "from-yellow-400 to-amber-600",
                icon: "🏆",
                shadow: "shadow-yellow-300",
            },
            "Clam Blitz": {
                gradient: "from-pink-400 to-pink-600",
                icon: "🐚",
                shadow: "shadow-pink-300",
            },
        };
        return (
            rules[ruleName] || {
                gradient: "from-gray-400 to-gray-600",
                icon: "🎯",
                shadow: "shadow-gray-300",
            }
        );
    };

    // スケジュールカードコンポーネント（任天堂スタイル）
    const ScheduleCard = ({ schedule, mode = "" }: { schedule: StageSchedule; mode?: string }) => {
        const isCurrent = isCurrentSchedule(schedule.startTime, schedule.endTime);
        const ruleStyle = getRuleStyle(schedule.rule?.name || "");

        return (
            <div
                className={`
                relative overflow-hidden rounded-3xl transition-all duration-300 transform hover:scale-[1.02]
                ${
                    isCurrent
                        ? "bg-gradient-to-br from-yellow-50 via-white to-lime-50 shadow-2xl ring-4 ring-yellow-400 ring-opacity-50"
                        : "bg-white shadow-lg hover:shadow-2xl"
                }
                border-2 border-gray-100
            `}
            >
                {/* インクスプラッシュ装飾 */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-pink-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-cyan-200/30 to-blue-200/30 rounded-full blur-3xl"></div>

                {isCurrent && (
                    <div className="absolute top-3 right-3 z-10">
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-full text-sm font-black shadow-lg animate-pulse">
                            NOW!
                        </div>
                    </div>
                )}

                <div className="p-6 relative z-0">
                    {/* ヘッダー部分 */}
                    <div className="flex justify-between items-start mb-5">
                        <div className="flex items-center space-x-3">
                            <div
                                className={`
                                w-14 h-14 bg-gradient-to-br ${ruleStyle.gradient} 
                                rounded-2xl flex items-center justify-center text-2xl
                                shadow-lg ${ruleStyle.shadow} transform rotate-3 hover:rotate-0 transition-transform
                            `}
                            >
                                {ruleStyle.icon}
                            </div>
                            <div>
                                <h3 className="font-black text-xl text-gray-900">
                                    {schedule.rule?.name || "Unknown Rule"}
                                </h3>
                                {mode && (
                                    <span
                                        className={`
                                        inline-block px-3 py-1 rounded-full text-xs font-bold mt-1
                                        ${
                                            mode === "オープン"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-purple-100 text-purple-700"
                                        }
                                    `}
                                    >
                                        {mode}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="bg-gray-100 rounded-xl px-3 py-2">
                                <div className="text-xs text-gray-500 font-bold">開始</div>
                                <div className="text-sm font-black text-gray-700">{formatTime(schedule.startTime)}</div>
                                <div className="text-xs text-gray-500 font-bold mt-1">終了</div>
                                <div className="text-sm font-black text-gray-700">{formatTime(schedule.endTime)}</div>
                            </div>
                            {isCurrent && (
                                <div className="mt-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs font-black px-3 py-1 rounded-full">
                                    {getTimeRemaining(schedule.endTime)}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ステージ表示 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {schedule.vsStages?.map((stage, index) => (
                            <div key={index} className="group relative">
                                <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-md hover:shadow-xl transition-all duration-300">
                                    {stage.image?.url || stage.image?.url ? (
                                        <div className="relative h-36">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={stage.image?.url || stage.image?.url || ""}
                                                alt={stage.name}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                            <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                                                <div className="bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2">
                                                    <p className="font-black text-gray-800 text-sm">{stage.name}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="h-36 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                                            <div className="text-center p-4">
                                                <div className="text-4xl mb-2">🏟️</div>
                                                <p className="font-black text-gray-700">{stage.name}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    // サーモンランカードコンポーネント（任天堂スタイル）
    const SalmonRunCard = ({ schedule }: { schedule: SalmonRunSchedule }) => {
        const isCurrent = isCurrentSchedule(schedule.startTime, schedule.endTime);

        return (
            <div
                className={`
                relative overflow-hidden rounded-3xl transition-all duration-300 transform hover:scale-[1.02]
                ${
                    isCurrent
                        ? "bg-gradient-to-br from-orange-50 via-white to-red-50 shadow-2xl ring-4 ring-orange-400 ring-opacity-50"
                        : "bg-white shadow-lg hover:shadow-2xl"
                }
                border-2 border-orange-100
            `}
            >
                {/* インクスプラッシュ装飾 */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-orange-200/30 to-red-200/30 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-yellow-200/30 to-orange-200/30 rounded-full blur-3xl"></div>

                {isCurrent && (
                    <div className="absolute top-3 right-3 z-10">
                        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-black shadow-lg animate-pulse">
                            開催中!
                        </div>
                    </div>
                )}

                <div className="p-6 relative z-0">
                    {/* ヘッダー部分 */}
                    <div className="flex justify-between items-start mb-5">
                        <div className="flex items-center space-x-3">
                            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-orange-300 transform -rotate-3 hover:rotate-0 transition-transform">
                                🦑
                            </div>
                            <div>
                                <h3 className="font-black text-2xl text-gray-900">SALMON RUN</h3>
                                <p className="text-xs font-bold text-orange-600">サーモンラン</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="bg-orange-50 rounded-xl px-3 py-2 border-2 border-orange-200">
                                <div className="text-xs text-orange-600 font-bold">開始</div>
                                <div className="text-sm font-black text-gray-700">{formatTime(schedule.startTime)}</div>
                                <div className="text-xs text-orange-600 font-bold mt-1">終了</div>
                                <div className="text-sm font-black text-gray-700">{formatTime(schedule.endTime)}</div>
                            </div>
                            {isCurrent && (
                                <div className="mt-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-black px-3 py-1 rounded-full">
                                    {getTimeRemaining(schedule.endTime)}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ステージ表示 */}
                    <div className="mb-5">
                        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-orange-100 to-red-100 shadow-md">
                            {schedule.stage?.image?.url || schedule.stage?.thumbnailImage?.url ? (
                                <div className="relative h-48">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={schedule.stage.image?.url || schedule.stage.thumbnailImage?.url || ""}
                                        alt={schedule.stage.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                                        <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3">
                                            <p className="font-black text-xl text-gray-800">{schedule.stage?.name}</p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="h-48 flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="text-5xl mb-3">🏝️</div>
                                        <p className="font-black text-xl text-gray-700">{schedule.stage?.name}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ブキ表示 */}
                    {schedule.weapons && (
                        <div>
                            <h4 className="font-black text-gray-700 mb-3 flex items-center text-sm">
                                <span className="bg-orange-500 text-white rounded-lg px-2 py-1 mr-2">支給ブキ</span>
                            </h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {schedule.weapons.map((weapon, index) => (
                                    <div key={index} className="group">
                                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 border-2 border-gray-200">
                                            <div className="flex flex-col items-center space-y-2">
                                                {weapon.image?.url ? (
                                                    /* eslint-disable-next-line @next/next/no-img-element */
                                                    <img
                                                        src={weapon.image.url}
                                                        alt={weapon.name}
                                                        className="w-16 h-16 object-contain"
                                                    />
                                                ) : (
                                                    <div className="w-16 h-16 flex items-center justify-center text-3xl">
                                                        🔫
                                                    </div>
                                                )}
                                                <span className="text-xs font-bold text-gray-700 text-center line-clamp-2">
                                                    {weapon.name}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    // タブの設定（任天堂カラー）
    const tabs = [
        { id: "regular", label: "レギュラー", icon: "🎮", gradient: "from-lime-400 to-green-500" },
        { id: "bankara", label: "バンカラ", icon: "⚔️", gradient: "from-purple-400 to-pink-500" },
        { id: "x", label: "Xマッチ", icon: "❌", gradient: "from-red-500 to-pink-500" },
        { id: "salmonrun", label: "サーモンラン", icon: "🦑", gradient: "from-orange-400 to-red-500" },
        { id: "stages", label: "ステージ", icon: "🗺️", gradient: "from-cyan-400 to-blue-500" },
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-50 to-cyan-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="relative">
                        {/* インクローディングアニメーション */}
                        <div className="w-24 h-24 mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-ping opacity-75"></div>
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full animate-ping animation-delay-200 opacity-75"></div>
                            <div className="relative bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full w-24 h-24 animate-pulse flex items-center justify-center">
                                <span className="text-4xl">🦑</span>
                            </div>
                        </div>
                    </div>
                    <p className="text-gray-700 mt-6 font-black text-xl">Loading...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-50 to-cyan-100 flex items-center justify-center">
                <div className="text-center bg-white rounded-3xl shadow-2xl p-10 max-w-md mx-4 border-4 border-red-200">
                    <div className="text-6xl mb-4">😭</div>
                    <p className="text-red-600 mb-2 font-black text-xl">エラーが発生しました</p>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <button
                        onClick={fetchData}
                        className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full hover:from-pink-600 hover:to-purple-600 transition-all duration-200 font-black shadow-lg transform hover:scale-105"
                    >
                        もう一度試す
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-50 to-cyan-100">
            {/* ヘッダー（任天堂スタイル） */}
            <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 shadow-2xl relative overflow-hidden">
                {/* インクパターン装飾 */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full transform -translate-x-32 -translate-y-32"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full transform translate-x-48 translate-y-48"></div>
                </div>

                <div className="container mx-auto px-4 py-8 relative">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="bg-white rounded-2xl p-3 shadow-lg transform rotate-3 hover:rotate-0 transition-transform">
                                <span className="text-5xl">🦑</span>
                            </div>
                            <div>
                                <h1 className="text-4xl font-black text-white drop-shadow-lg">Splatoon 3</h1>
                                <p className="text-white/90 font-bold">ステージスケジュール</p>
                            </div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md rounded-2xl px-5 py-3 border-2 border-white/30">
                            <p className="text-white font-black text-lg">
                                {currentTime.toLocaleString("ja-JP", {
                                    month: "numeric",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {/* タブナビゲーション（任天堂スタイル） */}
                <div className="flex flex-wrap justify-center mb-10">
                    <div className="bg-white rounded-full shadow-2xl p-2 inline-flex flex-wrap justify-center">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`
                                    relative flex items-center space-x-2 px-5 py-3 m-1 rounded-full
                                    transition-all duration-300 font-black transform hover:scale-105
                                    ${
                                        activeTab === tab.id
                                            ? `bg-gradient-to-r ${tab.gradient} text-white shadow-lg`
                                            : "text-gray-600 hover:bg-gray-100"
                                    }
                                `}
                            >
                                <span className="text-xl">{tab.icon}</span>
                                <span>{tab.label}</span>
                                {activeTab === tab.id && (
                                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"></div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* コンテンツ */}
                <div className="max-w-7xl mx-auto">
                    {activeTab === "regular" && (
                        <div className="animate-fadeIn">
                            <div className="text-center mb-8">
                                <h2 className="inline-block bg-gradient-to-r from-lime-500 to-green-500 text-white text-3xl font-black px-8 py-3 rounded-full shadow-lg">
                                    🎮 レギュラーマッチ
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {regularSchedules.map((schedule, index) => (
                                    <ScheduleCard key={index} schedule={schedule} />
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "bankara" && bankaraSchedules && (
                        <div className="animate-fadeIn">
                            <div className="text-center mb-8">
                                <h2 className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white text-3xl font-black px-8 py-3 rounded-full shadow-lg">
                                    ⚔️ バンカラマッチ
                                </h2>
                            </div>

                            <div className="mb-10">
                                <div className="flex items-center justify-center mb-6">
                                    <div className="bg-green-500 text-white font-black px-6 py-2 rounded-full shadow-lg">
                                        🟢 オープン
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {bankaraSchedules.open?.map((schedule, index) => (
                                        <ScheduleCard key={`open-${index}`} schedule={schedule} mode="オープン" />
                                    ))}
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-center mb-6">
                                    <div className="bg-purple-500 text-white font-black px-6 py-2 rounded-full shadow-lg">
                                        🟣 チャレンジ
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {bankaraSchedules.challenge?.map((schedule, index) => (
                                        <ScheduleCard
                                            key={`challenge-${index}`}
                                            schedule={schedule}
                                            mode="チャレンジ"
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "x" && (
                        <div className="animate-fadeIn">
                            <div className="text-center mb-8">
                                <h2 className="inline-block bg-gradient-to-r from-red-500 to-pink-500 text-white text-3xl font-black px-8 py-3 rounded-full shadow-lg">
                                    ❌ Xマッチ
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {xSchedules.map((schedule, index) => (
                                    <ScheduleCard key={index} schedule={schedule} />
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "salmonrun" && (
                        <div className="animate-fadeIn">
                            <div className="text-center mb-8">
                                <h2 className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white text-3xl font-black px-8 py-3 rounded-full shadow-lg">
                                    🦑 サーモンラン
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
                                {salmonRunSchedules.map((schedule, index) => (
                                    <SalmonRunCard key={index} schedule={schedule} />
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "stages" && (
                        <div className="animate-fadeIn">
                            <div className="text-center mb-8">
                                <h2 className="inline-block bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-3xl font-black px-8 py-3 rounded-full shadow-lg">
                                    🗺️ ステージ一覧
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                                {stages.map((stage, index) => (
                                    <div key={index} className="group">
                                        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:scale-105 hover:rotate-1 border-2 border-gray-100">
                                            {stage.image?.url || stage.thumbnailImage?.url ? (
                                                <div className="relative h-44">
                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                    <img
                                                        src={stage.image?.url || stage.thumbnailImage?.url || ""}
                                                        alt={stage.name}
                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                                        <div className="bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2">
                                                            <h3 className="font-black text-gray-800">{stage.name}</h3>
                                                        </div>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="h-44 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                                    <div className="text-center p-4">
                                                        <div className="text-4xl mb-2">🏟️</div>
                                                        <h3 className="font-black text-gray-700">{stage.name}</h3>
                                                    </div>
                                                </div>
                                            )}
                                            <div className="p-4 bg-gradient-to-br from-gray-50 to-white">
                                                <h3 className="font-black text-gray-800 text-center">{stage.name}</h3>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* リフレッシュボタン（任天堂スタイル） */}
                <div className="text-center mt-12">
                    <button
                        onClick={fetchData}
                        disabled={loading}
                        className="
                            relative bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 
                            text-white px-10 py-5 rounded-full
                            hover:from-yellow-500 hover:via-pink-600 hover:to-purple-600 
                            disabled:opacity-50 disabled:cursor-not-allowed
                            transition-all duration-300 font-black text-lg shadow-2xl 
                            transform hover:scale-110 hover:rotate-2
                            flex items-center mx-auto space-x-3
                            border-4 border-white
                        "
                    >
                        <span className="text-2xl">{loading ? "🔄" : "🔃"}</span>
                        <span>{loading ? "更新中..." : "データを更新"}</span>
                    </button>
                </div>
            </div>

            {/* フッター装飾 */}
            <div className="mt-20 relative h-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-pink-200/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 flex justify-around">
                    <div className="w-32 h-32 bg-yellow-300/30 rounded-full blur-2xl"></div>
                    <div className="w-48 h-48 bg-cyan-300/30 rounded-full blur-2xl"></div>
                    <div className="w-40 h-40 bg-pink-300/30 rounded-full blur-2xl"></div>
                </div>
            </div>
        </div>
    );
}
