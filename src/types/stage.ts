export interface Sp3StageImage {
    url: string;
}

export interface Sp3VsStage {
    vsStageId: number;
    name: string;
    originalImage?: Sp3StageImage;
    image?: Sp3StageImage;
    id: string;
}

export interface VsStage {
    sp3Id: string;
    sp3VsStageId: number;
    name: string;
    nameEN: string;
    imageUrl: string;
}
