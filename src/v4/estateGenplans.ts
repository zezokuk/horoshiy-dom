import dinData from '@/v4/dinskaya-plan.json'

export type GenplanStatus = 'free' | 'reserved' | 'sold' | 'pending'

export type EstateGenplanPlot = {
  id: number
  n: number | null
  pinLabel: string
  type: string
  street: string
  area: number
  poly: number[][]
  house?: number[][]
  defaultStatus: GenplanStatus
  houseCode?: string
  fallbackHouseCode?: string
  crossed?: boolean
}

export type EstateGenplanConfig = {
  slug: string
  name: string
  placePrefix: string
  image: string
  width: number
  height: number
  hideHomeCount?: boolean
  mobileMinWidth: number
  plots: EstateGenplanPlot[]
}

type RawDinPlot = {
  n: number
  type: string
  street: string
  area: number
  poly: number[][]
  house?: number[][]
  crossed?: boolean
}

const dinRaw = dinData as { width: number; height: number; plots: RawDinPlot[] }

export const ESTATE_GENPLANS: Record<string, EstateGenplanConfig> = {
  dinskaya: {
    slug: 'dinskaya',
    name: 'Динская',
    placePrefix: 'ст. Динская',
    image: '/v4/estates/v6/genplan-dinskaya.webp',
    width: dinRaw.width,
    height: dinRaw.height,
    mobileMinWidth: 780,
    plots: dinRaw.plots.map((p) => ({
      id: p.n,
      n: p.n,
      pinLabel: String(p.n),
      type: p.type,
      street: p.street,
      area: p.area,
      poly: p.poly,
      house: p.house,
      crossed: p.crossed,
      defaultStatus: p.crossed ? 'sold' : 'pending',
    })),
  },
  'krasnaya-39': {
    slug: 'krasnaya-39',
    name: 'Красная 39',
    placePrefix: 'Новая Адыгея',
    image: '/v4/estates/v6/genplan-krasnaya-39.webp',
    width: 1600,
    height: 900,
    mobileMinWidth: 640,
    plots: [
    {
        "id": 5,
        "n": 5,
        "pinLabel": "5",
        "type": "Тип 5",
        "street": "ул. Красная, 39",
        "area": 400,
        "poly": [
            [
                275,
                272
            ],
            [
                375,
                272
            ],
            [
                375,
                648
            ],
            [
                45,
                688
            ]
        ],
        "house": [
            [
                271.4,
                367.0
            ],
            [
                323.4,
                367.0
            ],
            [
                323.4,
                562.6
            ],
            [
                151.8,
                583.4
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "kr-tip3"
    },
    {
        "id": 4,
        "n": 4,
        "pinLabel": "4",
        "type": "Тип 5 (В2)",
        "street": "ул. Красная, 39",
        "area": 490,
        "poly": [
            [
                375,
                272
            ],
            [
                625,
                272
            ],
            [
                625,
                608
            ],
            [
                375,
                622
            ]
        ],
        "house": [
            [
                435.0,
                354.3
            ],
            [
                565.0,
                354.3
            ],
            [
                565.0,
                529.0
            ],
            [
                435.0,
                536.3
            ]
        ],
        "defaultStatus": "reserved",
        "houseCode": "kr-tip5-v2"
    },
    {
        "id": 3,
        "n": 3,
        "pinLabel": "3",
        "type": "Тип 5",
        "street": "ул. Красная, 39",
        "area": 400,
        "poly": [
            [
                625,
                272
            ],
            [
                905,
                272
            ],
            [
                905,
                588
            ],
            [
                625,
                608
            ]
        ],
        "house": [
            [
                692.2,
                350.2
            ],
            [
                837.8,
                350.2
            ],
            [
                837.8,
                514.6
            ],
            [
                692.2,
                525.0
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "kr-tip3"
    },
    {
        "id": 2,
        "n": 2,
        "pinLabel": "2",
        "type": "Тип 3",
        "street": "ул. Красная, 39",
        "area": 400,
        "poly": [
            [
                905,
                272
            ],
            [
                1205,
                272
            ],
            [
                1205,
                558
            ],
            [
                905,
                588
            ]
        ],
        "house": [
            [
                977.0,
                344.2
            ],
            [
                1133.0,
                344.2
            ],
            [
                1133.0,
                493.0
            ],
            [
                977.0,
                508.6
            ]
        ],
        "defaultStatus": "free",
        "houseCode": "kr-tip3"
    },
    {
        "id": 1,
        "n": 1,
        "pinLabel": "1",
        "type": "Тип 5",
        "street": "ул. Красная, 39",
        "area": 400,
        "poly": [
            [
                1205,
                272
            ],
            [
                1520,
                272
            ],
            [
                1520,
                555
            ],
            [
                1205,
                558
            ]
        ],
        "house": [
            [
                1280.6,
                340.3
            ],
            [
                1444.4,
                340.3
            ],
            [
                1444.4,
                487.4
            ],
            [
                1280.6,
                489.0
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "kr-tip3"
    }
],
  },
  'druzhby-43': {
    slug: 'druzhby-43',
    name: 'Дружбы 43',
    placePrefix: 'Новая Адыгея',
    image: '/v4/estates/v6/genplan-druzhby-43.webp',
    width: 1600,
    height: 1200,
    mobileMinWidth: 620,
    plots: [
    {
        "id": 2,
        "n": 2,
        "pinLabel": "2",
        "type": "Тип 10",
        "street": "ул. Дружбы, 43",
        "area": 400,
        "poly": [
            [
                230,
                148
            ],
            [
                505,
                148
            ],
            [
                505,
                575
            ],
            [
                230,
                575
            ]
        ],
        "house": [
            [
                298.8,
                254.8
            ],
            [
                436.2,
                254.8
            ],
            [
                436.2,
                468.2
            ],
            [
                298.8,
                468.2
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "dr-tip10"
    },
    {
        "id": 3,
        "n": 3,
        "pinLabel": "3",
        "type": "Тип 10",
        "street": "ул. Дружбы, 43",
        "area": 400,
        "poly": [
            [
                505,
                148
            ],
            [
                800,
                148
            ],
            [
                800,
                575
            ],
            [
                505,
                575
            ]
        ],
        "house": [
            [
                578.8,
                254.8
            ],
            [
                726.2,
                254.8
            ],
            [
                726.2,
                468.2
            ],
            [
                578.8,
                468.2
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "dr-tip10"
    },
    {
        "id": 6,
        "n": 6,
        "pinLabel": "6",
        "type": "Тип 10",
        "street": "ул. Дружбы, 43",
        "area": 400,
        "poly": [
            [
                800,
                148
            ],
            [
                1075,
                148
            ],
            [
                1075,
                575
            ],
            [
                800,
                575
            ]
        ],
        "house": [
            [
                868.8,
                254.8
            ],
            [
                1006.2,
                254.8
            ],
            [
                1006.2,
                468.2
            ],
            [
                868.8,
                468.2
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "dr-tip10"
    },
    {
        "id": 7,
        "n": 7,
        "pinLabel": "7",
        "type": "Тип 10",
        "street": "ул. Дружбы, 43",
        "area": 400,
        "poly": [
            [
                1075,
                148
            ],
            [
                1375,
                148
            ],
            [
                1375,
                575
            ],
            [
                1075,
                575
            ]
        ],
        "house": [
            [
                1150.0,
                254.8
            ],
            [
                1300.0,
                254.8
            ],
            [
                1300.0,
                468.2
            ],
            [
                1150.0,
                468.2
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "dr-tip10"
    },
    {
        "id": 1,
        "n": 1,
        "pinLabel": "1",
        "type": "Тип 10",
        "street": "ул. Дружбы, 43",
        "area": 400,
        "poly": [
            [
                230,
                575
            ],
            [
                420,
                575
            ],
            [
                480,
                700
            ],
            [
                480,
                1052
            ],
            [
                230,
                1052
            ]
        ],
        "house": [
            [
                299.0,
                682.9
            ],
            [
                394.0,
                682.9
            ],
            [
                424.0,
                745.4
            ],
            [
                424.0,
                921.4
            ],
            [
                299.0,
                921.4
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "dr-tip10"
    },
    {
        "id": 4,
        "n": 4,
        "pinLabel": "4",
        "type": "Тип 10",
        "street": "ул. Дружбы, 43",
        "area": 400,
        "poly": [
            [
                580,
                575
            ],
            [
                800,
                575
            ],
            [
                800,
                1052
            ],
            [
                530,
                1052
            ],
            [
                530,
                700
            ]
        ],
        "house": [
            [
                614.0,
                682.9
            ],
            [
                724.0,
                682.9
            ],
            [
                724.0,
                921.4
            ],
            [
                589.0,
                921.4
            ],
            [
                589.0,
                745.4
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "dr-tip10"
    },
    {
        "id": 5,
        "n": 5,
        "pinLabel": "5",
        "type": "Тип 10",
        "street": "ул. Дружбы, 43",
        "area": 400,
        "poly": [
            [
                800,
                575
            ],
            [
                995,
                575
            ],
            [
                1055,
                700
            ],
            [
                1055,
                1052
            ],
            [
                800,
                1052
            ]
        ],
        "house": [
            [
                870.5,
                682.9
            ],
            [
                968.0,
                682.9
            ],
            [
                998.0,
                745.4
            ],
            [
                998.0,
                921.4
            ],
            [
                870.5,
                921.4
            ]
        ],
        "defaultStatus": "free",
        "houseCode": "dr-tip10"
    },
    {
        "id": 8,
        "n": 8,
        "pinLabel": "8",
        "type": "Тип 10",
        "street": "ул. Дружбы, 43",
        "area": 400,
        "poly": [
            [
                1160,
                575
            ],
            [
                1375,
                575
            ],
            [
                1375,
                1052
            ],
            [
                1100,
                1052
            ],
            [
                1100,
                700
            ]
        ],
        "house": [
            [
                1191.0,
                682.9
            ],
            [
                1298.5,
                682.9
            ],
            [
                1298.5,
                921.4
            ],
            [
                1161.0,
                921.4
            ],
            [
                1161.0,
                745.4
            ]
        ],
        "defaultStatus": "sold",
        "fallbackHouseCode": "dr-tip10"
    }
],
  },
  'yuzhnyy-veter': {
    slug: 'yuzhnyy-veter',
    name: 'КП «Южный ветер» (Козет)',
    placePrefix: 'аул Козет',
    image: '/v4/estates/v6/genplan-kozet.webp',
    width: 1920,
    height: 1689,
    hideHomeCount: true,
    mobileMinWidth: 660,
    plots: [
    {
        "id": 1,
        "n": null,
        "pinLabel": "Т1",
        "type": "Тип 1",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                95,
                480
            ],
            [
                428,
                480
            ],
            [
                428,
                622
            ],
            [
                95,
                622
            ]
        ],
        "house": [
            [
                171.6,
                512.7
            ],
            [
                351.4,
                512.7
            ],
            [
                351.4,
                589.3
            ],
            [
                171.6,
                589.3
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip1"
    },
    {
        "id": 2,
        "n": null,
        "pinLabel": "Т4",
        "type": "Тип 4",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                95,
                622
            ],
            [
                428,
                622
            ],
            [
                428,
                758
            ],
            [
                95,
                758
            ]
        ],
        "house": [
            [
                171.6,
                653.3
            ],
            [
                351.4,
                653.3
            ],
            [
                351.4,
                726.7
            ],
            [
                171.6,
                726.7
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip4"
    },
    {
        "id": 3,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                565,
                32
            ],
            [
                765,
                32
            ],
            [
                765,
                205
            ],
            [
                565,
                205
            ]
        ],
        "house": [
            [
                611.0,
                71.8
            ],
            [
                719.0,
                71.8
            ],
            [
                719.0,
                165.2
            ],
            [
                611.0,
                165.2
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip5"
    },
    {
        "id": 4,
        "n": null,
        "pinLabel": "Т2",
        "type": "Тип 2 (В3)",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                565,
                205
            ],
            [
                765,
                205
            ],
            [
                765,
                395
            ],
            [
                565,
                395
            ]
        ],
        "house": [
            [
                611.0,
                248.7
            ],
            [
                719.0,
                248.7
            ],
            [
                719.0,
                351.3
            ],
            [
                611.0,
                351.3
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip2-v3"
    },
    {
        "id": 5,
        "n": null,
        "pinLabel": "Т9",
        "type": "Тип 9",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 420,
        "poly": [
            [
                565,
                395
            ],
            [
                765,
                395
            ],
            [
                765,
                582
            ],
            [
                565,
                582
            ]
        ],
        "house": [
            [
                611.0,
                438.0
            ],
            [
                719.0,
                438.0
            ],
            [
                719.0,
                539.0
            ],
            [
                611.0,
                539.0
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip9"
    },
    {
        "id": 6,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5 (В2)",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                565,
                582
            ],
            [
                765,
                582
            ],
            [
                765,
                768
            ],
            [
                565,
                768
            ]
        ],
        "house": [
            [
                611.0,
                624.8
            ],
            [
                719.0,
                624.8
            ],
            [
                719.0,
                725.2
            ],
            [
                611.0,
                725.2
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip5-v2"
    },
    {
        "id": 7,
        "n": null,
        "pinLabel": "Т1",
        "type": "Тип 1",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                565,
                768
            ],
            [
                765,
                768
            ],
            [
                765,
                1015
            ],
            [
                565,
                1015
            ]
        ],
        "house": [
            [
                611.0,
                824.8
            ],
            [
                719.0,
                824.8
            ],
            [
                719.0,
                958.2
            ],
            [
                611.0,
                958.2
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip1"
    },
    {
        "id": 8,
        "n": null,
        "pinLabel": "Т4",
        "type": "Тип 4",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                565,
                1015
            ],
            [
                765,
                1015
            ],
            [
                765,
                1225
            ],
            [
                565,
                1225
            ]
        ],
        "house": [
            [
                611.0,
                1063.3
            ],
            [
                719.0,
                1063.3
            ],
            [
                719.0,
                1176.7
            ],
            [
                611.0,
                1176.7
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip4"
    },
    {
        "id": 9,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                782,
                35
            ],
            [
                995,
                35
            ],
            [
                995,
                245
            ],
            [
                782,
                245
            ]
        ],
        "house": [
            [
                831.0,
                83.3
            ],
            [
                946.0,
                83.3
            ],
            [
                946.0,
                196.7
            ],
            [
                831.0,
                196.7
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip5"
    },
    {
        "id": 10,
        "n": null,
        "pinLabel": "Т2",
        "type": "Тип 2 (В3)",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                782,
                245
            ],
            [
                995,
                245
            ],
            [
                995,
                472
            ],
            [
                782,
                472
            ]
        ],
        "house": [
            [
                831.0,
                297.2
            ],
            [
                946.0,
                297.2
            ],
            [
                946.0,
                419.8
            ],
            [
                831.0,
                419.8
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip2-v3"
    },
    {
        "id": 11,
        "n": null,
        "pinLabel": "Т9",
        "type": "Тип 9",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 420,
        "poly": [
            [
                782,
                472
            ],
            [
                995,
                472
            ],
            [
                995,
                705
            ],
            [
                782,
                705
            ]
        ],
        "house": [
            [
                831.0,
                525.6
            ],
            [
                946.0,
                525.6
            ],
            [
                946.0,
                651.4
            ],
            [
                831.0,
                651.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip9"
    },
    {
        "id": 12,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5 (В2)",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                782,
                705
            ],
            [
                995,
                705
            ],
            [
                995,
                960
            ],
            [
                782,
                960
            ]
        ],
        "house": [
            [
                831.0,
                763.6
            ],
            [
                946.0,
                763.6
            ],
            [
                946.0,
                901.4
            ],
            [
                831.0,
                901.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip5-v2"
    },
    {
        "id": 13,
        "n": null,
        "pinLabel": "Т1",
        "type": "Тип 1",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                782,
                960
            ],
            [
                995,
                960
            ],
            [
                995,
                1225
            ],
            [
                782,
                1225
            ]
        ],
        "house": [
            [
                831.0,
                1021.0
            ],
            [
                946.0,
                1021.0
            ],
            [
                946.0,
                1164.0
            ],
            [
                831.0,
                1164.0
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip1"
    },
    {
        "id": 14,
        "n": null,
        "pinLabel": "Т4",
        "type": "Тип 4",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                1118,
                35
            ],
            [
                1328,
                35
            ],
            [
                1328,
                245
            ],
            [
                1118,
                245
            ]
        ],
        "house": [
            [
                1166.3,
                83.3
            ],
            [
                1279.7,
                83.3
            ],
            [
                1279.7,
                196.7
            ],
            [
                1166.3,
                196.7
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip4"
    },
    {
        "id": 15,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                1118,
                245
            ],
            [
                1328,
                245
            ],
            [
                1328,
                472
            ],
            [
                1118,
                472
            ]
        ],
        "house": [
            [
                1166.3,
                297.2
            ],
            [
                1279.7,
                297.2
            ],
            [
                1279.7,
                419.8
            ],
            [
                1166.3,
                419.8
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip5"
    },
    {
        "id": 16,
        "n": null,
        "pinLabel": "Т2",
        "type": "Тип 2 (В3)",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                1118,
                472
            ],
            [
                1328,
                472
            ],
            [
                1328,
                705
            ],
            [
                1118,
                705
            ]
        ],
        "house": [
            [
                1166.3,
                525.6
            ],
            [
                1279.7,
                525.6
            ],
            [
                1279.7,
                651.4
            ],
            [
                1166.3,
                651.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip2-v3"
    },
    {
        "id": 17,
        "n": null,
        "pinLabel": "Т9",
        "type": "Тип 9",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 420,
        "poly": [
            [
                1118,
                705
            ],
            [
                1328,
                705
            ],
            [
                1328,
                960
            ],
            [
                1118,
                960
            ]
        ],
        "house": [
            [
                1166.3,
                763.6
            ],
            [
                1279.7,
                763.6
            ],
            [
                1279.7,
                901.4
            ],
            [
                1166.3,
                901.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip9"
    },
    {
        "id": 18,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5 (В2)",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                1118,
                960
            ],
            [
                1328,
                960
            ],
            [
                1328,
                1225
            ],
            [
                1118,
                1225
            ]
        ],
        "house": [
            [
                1166.3,
                1021.0
            ],
            [
                1279.7,
                1021.0
            ],
            [
                1279.7,
                1164.0
            ],
            [
                1166.3,
                1164.0
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip5-v2"
    },
    {
        "id": 19,
        "n": null,
        "pinLabel": "Т1",
        "type": "Тип 1",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                1335,
                35
            ],
            [
                1555,
                35
            ],
            [
                1555,
                245
            ],
            [
                1335,
                245
            ]
        ],
        "house": [
            [
                1385.6,
                83.3
            ],
            [
                1504.4,
                83.3
            ],
            [
                1504.4,
                196.7
            ],
            [
                1385.6,
                196.7
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip1"
    },
    {
        "id": 20,
        "n": null,
        "pinLabel": "Т4",
        "type": "Тип 4",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                1335,
                245
            ],
            [
                1555,
                245
            ],
            [
                1555,
                472
            ],
            [
                1335,
                472
            ]
        ],
        "house": [
            [
                1385.6,
                297.2
            ],
            [
                1504.4,
                297.2
            ],
            [
                1504.4,
                419.8
            ],
            [
                1385.6,
                419.8
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip4"
    },
    {
        "id": 21,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                1335,
                472
            ],
            [
                1555,
                472
            ],
            [
                1555,
                705
            ],
            [
                1335,
                705
            ]
        ],
        "house": [
            [
                1385.6,
                525.6
            ],
            [
                1504.4,
                525.6
            ],
            [
                1504.4,
                651.4
            ],
            [
                1385.6,
                651.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip5"
    },
    {
        "id": 22,
        "n": null,
        "pinLabel": "Т2",
        "type": "Тип 2 (В3)",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                1335,
                705
            ],
            [
                1555,
                705
            ],
            [
                1555,
                960
            ],
            [
                1335,
                960
            ]
        ],
        "house": [
            [
                1385.6,
                763.6
            ],
            [
                1504.4,
                763.6
            ],
            [
                1504.4,
                901.4
            ],
            [
                1385.6,
                901.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip2-v3"
    },
    {
        "id": 23,
        "n": null,
        "pinLabel": "Т9",
        "type": "Тип 9",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 420,
        "poly": [
            [
                1335,
                960
            ],
            [
                1555,
                960
            ],
            [
                1555,
                1225
            ],
            [
                1335,
                1225
            ]
        ],
        "house": [
            [
                1385.6,
                1021.0
            ],
            [
                1504.4,
                1021.0
            ],
            [
                1504.4,
                1164.0
            ],
            [
                1385.6,
                1164.0
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip9"
    },
    {
        "id": 24,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5 (В2)",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                1658,
                35
            ],
            [
                1872,
                35
            ],
            [
                1872,
                245
            ],
            [
                1658,
                245
            ]
        ],
        "house": [
            [
                1707.2,
                83.3
            ],
            [
                1822.8,
                83.3
            ],
            [
                1822.8,
                196.7
            ],
            [
                1707.2,
                196.7
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip5-v2"
    },
    {
        "id": 25,
        "n": null,
        "pinLabel": "Т1",
        "type": "Тип 1",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                1658,
                245
            ],
            [
                1872,
                245
            ],
            [
                1872,
                472
            ],
            [
                1658,
                472
            ]
        ],
        "house": [
            [
                1707.2,
                297.2
            ],
            [
                1822.8,
                297.2
            ],
            [
                1822.8,
                419.8
            ],
            [
                1707.2,
                419.8
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip1"
    },
    {
        "id": 26,
        "n": null,
        "pinLabel": "Т4",
        "type": "Тип 4",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                1658,
                472
            ],
            [
                1872,
                472
            ],
            [
                1872,
                705
            ],
            [
                1658,
                705
            ]
        ],
        "house": [
            [
                1707.2,
                525.6
            ],
            [
                1822.8,
                525.6
            ],
            [
                1822.8,
                651.4
            ],
            [
                1707.2,
                651.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip4"
    },
    {
        "id": 27,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 400,
        "poly": [
            [
                1658,
                705
            ],
            [
                1872,
                705
            ],
            [
                1872,
                960
            ],
            [
                1658,
                960
            ]
        ],
        "house": [
            [
                1707.2,
                763.6
            ],
            [
                1822.8,
                763.6
            ],
            [
                1822.8,
                901.4
            ],
            [
                1707.2,
                901.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip5"
    },
    {
        "id": 28,
        "n": null,
        "pinLabel": "Т2",
        "type": "Тип 2 (В3)",
        "street": "аул Козет · КП «Южный ветер»",
        "area": 380,
        "poly": [
            [
                1658,
                960
            ],
            [
                1872,
                960
            ],
            [
                1872,
                1225
            ],
            [
                1658,
                1225
            ]
        ],
        "house": [
            [
                1707.2,
                1021.0
            ],
            [
                1822.8,
                1021.0
            ],
            [
                1822.8,
                1164.0
            ],
            [
                1707.2,
                1164.0
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "yv-tip2-v3"
    }
],
  },
  kalina: {
    slug: 'kalina',
    name: 'Калина',
    placePrefix: 'аул Козет',
    image: '/v4/estates/v6/genplan-kalina.webp',
    width: 1600,
    height: 1200,
    hideHomeCount: true,
    mobileMinWidth: 620,
    plots: [
    {
        "id": 1,
        "n": null,
        "pinLabel": "Т1",
        "type": "Тип 1",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 500,
        "poly": [
            [
                465,
                270
            ],
            [
                630,
                305
            ],
            [
                535,
                425
            ],
            [
                395,
                365
            ]
        ],
        "house": [
            [
                484.8,
                304.2
            ],
            [
                570.6,
                322.4
            ],
            [
                521.2,
                384.8
            ],
            [
                448.4,
                353.6
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip1"
    },
    {
        "id": 2,
        "n": null,
        "pinLabel": "Т2",
        "type": "Тип 2",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 450,
        "poly": [
            [
                630,
                305
            ],
            [
                810,
                345
            ],
            [
                705,
                495
            ],
            [
                535,
                425
            ]
        ],
        "house": [
            [
                649.2,
                347.0
            ],
            [
                742.8,
                367.8
            ],
            [
                688.2,
                445.8
            ],
            [
                599.8,
                409.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip2"
    },
    {
        "id": 3,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5 (В2)",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 500,
        "poly": [
            [
                810,
                345
            ],
            [
                1025,
                405
            ],
            [
                915,
                585
            ],
            [
                705,
                495
            ]
        ],
        "house": [
            [
                835.8,
                399.0
            ],
            [
                947.6,
                430.2
            ],
            [
                890.4,
                523.8
            ],
            [
                781.2,
                477.0
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip5-v2-a"
    },
    {
        "id": 4,
        "n": null,
        "pinLabel": "Т6",
        "type": "Тип 6 (В2)",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 510,
        "poly": [
            [
                1025,
                405
            ],
            [
                1270,
                470
            ],
            [
                1155,
                685
            ],
            [
                915,
                585
            ]
        ],
        "house": [
            [
                1056.8,
                468.0
            ],
            [
                1184.2,
                501.8
            ],
            [
                1124.4,
                613.6
            ],
            [
                999.6,
                561.6
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip6-v2"
    },
    {
        "id": 5,
        "n": null,
        "pinLabel": "Т7",
        "type": "Тип 7",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 660,
        "poly": [
            [
                1270,
                470
            ],
            [
                1545,
                550
            ],
            [
                1425,
                795
            ],
            [
                1155,
                685
            ]
        ],
        "house": [
            [
                1307.8,
                544.4
            ],
            [
                1450.8,
                586.0
            ],
            [
                1388.4,
                713.4
            ],
            [
                1248.0,
                656.2
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip7"
    },
    {
        "id": 6,
        "n": null,
        "pinLabel": "Т1",
        "type": "Тип 1",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 500,
        "poly": [
            [
                265,
                370
            ],
            [
                425,
                445
            ],
            [
                275,
                610
            ],
            [
                115,
                520
            ]
        ],
        "house": [
            [
                267.4,
                425.8
            ],
            [
                350.6,
                464.8
            ],
            [
                272.6,
                550.6
            ],
            [
                189.4,
                503.8
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip1"
    },
    {
        "id": 7,
        "n": null,
        "pinLabel": "Т2",
        "type": "Тип 2",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 450,
        "poly": [
            [
                425,
                445
            ],
            [
                615,
                520
            ],
            [
                465,
                725
            ],
            [
                275,
                610
            ]
        ],
        "house": [
            [
                434.6,
                507.4
            ],
            [
                533.4,
                546.4
            ],
            [
                455.4,
                653.0
            ],
            [
                356.6,
                593.2
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip2"
    },
    {
        "id": 8,
        "n": null,
        "pinLabel": "Т5",
        "type": "Тип 5 (В2)",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 700,
        "poly": [
            [
                615,
                520
            ],
            [
                855,
                625
            ],
            [
                695,
                875
            ],
            [
                465,
                725
            ]
        ],
        "house": [
            [
                635.4,
                599.8
            ],
            [
                760.2,
                654.4
            ],
            [
                677.0,
                784.4
            ],
            [
                557.4,
                706.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip5-v2-b"
    },
    {
        "id": 9,
        "n": null,
        "pinLabel": "Т6",
        "type": "Тип 6 (В2)",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 510,
        "poly": [
            [
                615,
                520
            ],
            [
                855,
                625
            ],
            [
                695,
                875
            ],
            [
                465,
                725
            ]
        ],
        "house": [
            [
                635.4,
                599.8
            ],
            [
                760.2,
                654.4
            ],
            [
                677.0,
                784.4
            ],
            [
                557.4,
                706.4
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip6-v2"
    },
    {
        "id": 10,
        "n": null,
        "pinLabel": "Т7",
        "type": "Тип 7",
        "street": "аул Козет · ул. Калинина, 12",
        "area": 660,
        "poly": [
            [
                855,
                625
            ],
            [
                1135,
                745
            ],
            [
                1300,
                885
            ],
            [
                1035,
                1085
            ],
            [
                695,
                875
            ]
        ],
        "house": [
            [
                926.5,
                729.6
            ],
            [
                1072.1,
                792.0
            ],
            [
                1157.9,
                864.8
            ],
            [
                1020.1,
                968.8
            ],
            [
                843.3,
                859.6
            ]
        ],
        "defaultStatus": "sold",
        "houseCode": "ka-tip7"
    }
],
  },
}
