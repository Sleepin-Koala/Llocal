

type ajustingType = "squared"

export function ajustSound(pseudoVolume : number, ajustType : ajustingType) {
    switch(ajustType) {
        case "squared": return Math.pow(pseudoVolume,2);
        // TODO: implements direct decibel driven reduction
    }

}