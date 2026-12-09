
/* =========================================
   STARFORGE
   Global Configuration
   ========================================= */

export const GAME_CONFIG = {

    // ---------- 基本情報 ----------

    name: "STARFORGE",
    version: "0.1.0",
    developmentPhase: 1,

    language: "ja",
    developerMode: true,

    // ---------- 描画設定 ----------

    graphics: {

        renderer: "canvas2d",

        pixelArt: true,

        pixelRatio: true,

        backgroundColor: "#263c35",

        enableAntialiasing: false,

        maxFPS: 60,

        showFPS: false,

        enableParticles: true,

        enableShadows: true

    },

    // ---------- Canvas設定 ----------

    canvas: {

        id: "game-canvas",

        autoResize: true,

        width: 1280,
        height: 720,

        minWidth: 320,
        minHeight: 240

    },

    // ---------- ゲーム時間 ----------

    time: {

        tickRate: 30,

        fixedTimeStep: 1 / 30,

        timeScale: 1,

        paused: false

    },

    // ---------- カメラ設定 ----------

    camera: {

        x: 0,
        y: 0,

        zoom: 1,

        minZoom: 0.25,
        maxZoom: 4,

        zoomSpeed: 0.1,

        moveSpeed: 500,

        smoothMovement: true

    },

    // ---------- ワールド設定 ----------

    world: {

        defaultPlanet: "TERA-01",

        chunkSize: 512,

        chunkLoadDistance: 3,

        infiniteWorld: true,

        seed: 123456789

    },

    // ---------- 惑星設定 ----------

    planets: {

        "TERA-01": {

            id: "TERA-01",

            name: "TERA-01",

            displayName: "テラ",

            type: "grassland",

            description: "生命の気配が残る温暖な草原惑星。",

            environment: {

                temperature: 22,

                atmosphere: "breathable",

                gravity: 1.0,

                radiation: 0

            },

            terrain: {

                baseColor: "#507c48",

                grassColor: "#66964f",

                variation: 0.15,

                detailLevel: 3

            },

            resources: {

                ironOre: {
                    abundance: 1.0
                },

                copperOre: {
                    abundance: 0.8
                },

                coal: {
                    abundance: 0.6
                },

                stone: {
                    abundance: 1.2
                }

            },

            dangerLevel: "low"

        },

        "PYRA-02": {

            id: "PYRA-02",

            name: "PYRA-02",

            displayName: "ピュラ",

            type: "desert",

            description: "高温の砂漠と希少金属が眠る惑星。",

            environment: {

                temperature: 65,

                atmosphere: "thin",

                gravity: 0.9,

                radiation: 1

            },

            terrain: {

                baseColor: "#a77b43",

                grassColor: "#c49a5d",

                variation: 0.2,

                detailLevel: 3

            },

            resources: {

                ironOre: {
                    abundance: 0.4
                },

                copperOre: {
                    abundance: 0.7
                },

                rareMetal: {
                    abundance: 1.5
                }

            },

            dangerLevel: "medium"

        },

        "GLACIA-03": {

            id: "GLACIA-03",

            name: "GLACIA-03",

            displayName: "グラシア",

            type: "ice",

            description: "氷に覆われた極寒の惑星。",

            environment: {

                temperature: -70,

                atmosphere: "frozen",

                gravity: 0.8,

                radiation: 0

            },

            terrain: {

                baseColor: "#9dcbd9",

                grassColor: "#d2edf2",

                variation: 0.12,

                detailLevel: 3

            },

            resources: {

                ice: {
                    abundance: 1.5
                },

                specialGas: {
                    abundance: 0.8
                }

            },

            dangerLevel: "medium"

        },

        "IGNIS-04": {

            id: "IGNIS-04",

            name: "IGNIS-04",

            displayName: "イグニス",

            type: "volcanic",

            description: "火山活動が活発な高温惑星。",

            environment: {

                temperature: 110,

                atmosphere: "toxic",

                gravity: 1.2,

                radiation: 2

            },

            terrain: {

                baseColor: "#653a35",

                grassColor: "#a34b35",

                variation: 0.25,

                detailLevel: 3

            },

            resources: {

                volcanicOre: {
                    abundance: 1.4
                },

                geothermalEnergy: {
                    abundance: 1.5
                }

            },

            dangerLevel: "high"

        }

    },

    // ---------- 初期資源 ----------

    startingResources: {

        ironOre: 0,
        copperOre: 0,
        coal: 0,
        stone: 0,

        ironPlate: 0,
        copperPlate: 0,

        electronicCircuit: 0

    },

    // ---------- 建築設定 ----------

    building: {

        gridEnabled: false,

        freePlacement: true,

        rotationEnabled: true,

        collisionEnabled: true,

        defaultRotation: 0,

        placementPreviewAlpha: 0.65

    },

    // ---------- コンベア設定 ----------

    conveyor: {

        enabled: true,

        defaultSpeed: 60,

        defaultWidth: 24,

        itemSpacing: 18,

        maximumItemsPerBelt: 100,

        allowCurves: true,

        allowBranching: true

    },

    // ---------- ゲームモード ----------

    modes: {

        default: "sandbox",

        available: [

            "sandbox",
            "survival",
            "mission",
            "campaign"

        ],

        sandbox: {

            enemies: false,
            buildingCostMultiplier: 0,
            researchEnabled: true

        },

        survival: {

            enemies: true,
            buildingCostMultiplier: 1,
            researchEnabled: true

        },

        mission: {

            enemies: true,
            buildingCostMultiplier: 1,
            researchEnabled: true

        },

        campaign: {

            enemies: false,
            buildingCostMultiplier: 1,
            researchEnabled: true

        }

    },

    // ---------- セーブ設定 ----------

    save: {

        databaseName: "STARFORGE_DB",

        databaseVersion: 1,

        autoSave: true,

        autoSaveInterval: 120,

        maximumSlots: 10

    },

    // ---------- 操作設定 ----------

    controls: {

        moveUp: "KeyW",
        moveDown: "KeyS",
        moveLeft: "KeyA",
        moveRight: "KeyD",

        rotate: "KeyR",

        delete: "Delete",

        cancel: "Escape"

    }

};


// ---------- 共通ユーティリティ ----------

export const DEBUG_CONFIG = {

    showFPS: false,

    showCoordinates: false,

    showCollisionBoxes: false,

    showChunkBorders: false,

    logEvents: false

};


// ---------- 定数 ----------

export const GAME_CONSTANTS = {

    TILE_SIZE: 32,

    WORLD_SCALE: 1,

    MAX_BUILDINGS_PER_CHUNK: 500,

    MAX_PARTICLES: 1000,

    ITEM_STACK_LIMIT: 9999

};


// ---------- 惑星取得 ----------

export function getPlanetConfig(planetId) {

    return GAME_CONFIG.planets[planetId] ?? null;

}


// ---------- ゲームモード取得 ----------

export function getModeConfig(modeId) {

    return GAME_CONFIG.modes[modeId] ?? null;

}


// ---------- 開発用ログ ----------

export function debugLog(...args) {

    if (GAME_CONFIG.developerMode) {

        console.log("[STARFORGE]", ...args);

    }

}
