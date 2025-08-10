import { CoopStage, Sp3CoopStage } from "@/types/salmonStage";

const coopNameMapping: { [key: string]: string } = {
    "Spawning Grounds": "シャケト場",
    "Marooner's Bay": "難破船ドン・ブラコ",
    "Gone Fission Hydroplant": "ムニ・エール海洋発電所",
    "Salmonid Smokeyard": "トキシラズいぶし工房",
    "Sockeye Station": "ポラリス",
    "Jammin' Salmon Junction": "アラマキ砦",
    "Bonerattle Arena": "ノルカソルカ",
    "Undertow Spillway": "マテガイ放水路",
    "Robo ROM-en": "バイガイ亭",
};

export function coopMapper(sp3CoopStage: Sp3CoopStage): CoopStage {
    console.log(sp3CoopStage);
    return {
        name: coopNameMapping[sp3CoopStage.name],
        nameEN: sp3CoopStage.name,
        id: sp3CoopStage.id,
    };
}
