import { Sp3VsStage, VsStage } from "@/types/stage";

const stageNameMapping: { [key: string]: string } = {
    "Hagglefish Market": "ヤガラ市場",
    "Eeltail Alley": "ゴンズイ地区",
    "Mahi-Mahi Resort": "マヒマヒリゾート",
    "Bluefin Depot": "ネギトロ炭鉱",
    "Hammerhead Bridge": "マサバ海峡大橋",
    "Manta Maria": "マンタマリア号",
    "Um'ami Ruins": "ナンプラー遺跡",
    "Inkblot Art Academy": "海女美術大学",
    "Brinewater Springs": "クサヤ温泉",
    "Shipshape Cargo Co.": "オヒョウ海運",
    "Urchin Underpass": "デカライン高架下",
    "Flounder Heights": "ヒラメが丘団地",
    "Humpback Pump Track": "コンブトラック",
    "Robo ROM-en": "バイガイ亭",
    "Marlin Airport": "カジキ空港",
    "Museum d'Alfonsino": "キンメダイ美術館",
    MakoMart: "ザトウマーケット",
    "Wahoo World": "スメーシーワールド",
    "Sturgeon Shipyard": "チョウザメ造船",
    "Crableg Capital": "タカアシ経済特区",
    "Lemuria Hub": "リュウグウターミナル",
    "Scorch Gorge": "ユノハナ大渓谷",
    "Barnacle & Dime": "タラポートショッピングパーク",
    "Undertow Spillway": "マテガイ放水路",
    "Mincemeat Metalworks": "ナメロウ金属",
};

export function stageMapper(sp3Stage: Sp3VsStage): VsStage {
    console.log(sp3Stage);
    return {
        sp3Id: sp3Stage.id,
        sp3VsStageId: sp3Stage.vsStageId,
        name: stageNameMapping[sp3Stage.name],
        nameEN: sp3Stage.name,
        imageUrl: sp3Stage.originalImage?.url ?? sp3Stage.image?.url ?? "",
    };
}
