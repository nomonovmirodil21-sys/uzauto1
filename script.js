/* ==========================================================================
   UZ AUTO MARKET — FULL E-COMMERCE APPLICATION LOGIC
   20 Cars Catalog, Live Search, Filters, Modals, Cart (LocalStorage), Demo Checkout
   ========================================================================== */

'use strict';

// -------------------- 1. VEHICLE CATALOG DATA (20 MODELS) --------------------
const CARS_DATA = [
  {
    id: 1,
    name: 'Chevrolet Cobalt',
    year: 2025,
    engine: '1.5L DOHC',
    horsepower: '106 ot kuchi',
    fuel: 'Benzin (AI-92)',
    transmission: 'Avtomat',
    mileage: '0 km (Yangi)',
    price: 147916000,
    oldPrice: 156000000,
    rating: 4.9,
    reviews: 412,
    category: 'Sedan',
    bodyType: '4 eshikli sedan',
    seats: '5 o‘rindiq',
    maxSpeed: '170 km/soat',
    fuelConsumption: '6.7 L / 100 km',
    sections: ['bestseller', 'deal', 'popular'],
    badge: 'XIT SAVDO',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Chevrolet_Cobalt%2C_Toshkent.jpg/960px-Chevrolet_Cobalt%2C_Toshkent.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/2019_Chevrolet_Cobalt_1.8_LTZ_facelift_%28rear%29.jpg/960px-2019_Chevrolet_Cobalt_1.8_LTZ_facelift_%28rear%29.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Chevrolet_Cobalt_LTZ%2C_Mo%CA%BBynoq.jpg/960px-Chevrolet_Cobalt_LTZ%2C_Mo%CA%BBynoq.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Interior_of_the_2013_Chevrolet_Spin.jpg/960px-Interior_of_the_2013_Chevrolet_Spin.jpg'
    },
    advantages: [
      'O‘zbekiston yo‘llariga moslashtirilgan mustahkam osma tizimi',
      '563 litrli juda keng yukxona',
      '6 pog‘onali silliq avtomatik uzatmalar qutisi',
      'Ehtiyot qismlarining arzonligi va barcha hududlarda mavjudligi'
    ],
    description: 'Chevrolet Cobalt — O‘zbekistondagi eng xaridorgir va ishonchli sedanlardan biri. Keng salon, tejamkor 1.5L dvigatel va baland klirens oilaviy hamda shahar sayohatlari uchun ideal tanlovdir.'
  },
  {
    id: 2,
    name: 'Daewoo Tico',
    year: 2001,
    engine: '0.8L SOHC',
    horsepower: '41 ot kuchi',
    fuel: 'Benzin (AI-80/92)',
    transmission: 'Mexanika',
    mileage: '165 000 km',
    price: 38500000,
    oldPrice: null,
    rating: 4.5,
    reviews: 198,
    category: 'Hatchback',
    bodyType: '5 eshikli kompakt xetchbek',
    seats: '5 o‘rindiq',
    maxSpeed: '143 km/soat',
    fuelConsumption: '4.5 L / 100 km',
    sections: ['popular'],
    badge: 'TEJAMKOR',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Daewoo_Tico._Amir_Temur_avenue%2C_Tashkent%2C_Uzbekistan.jpg/960px-Daewoo_Tico._Amir_Temur_avenue%2C_Tashkent%2C_Uzbekistan.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/1991_Daewoo_Tico_2.jpg/960px-1991_Daewoo_Tico_2.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/1991_Daewoo_Tico_1.jpg/960px-1991_Daewoo_Tico_1.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Daewoo_Tico_interior.png/960px-Daewoo_Tico_interior.png'
    },
    advantages: [
      '100 km masofaga atigi 4.5 litr yoqilg‘i sarfi',
      'Tor ko‘chalarda va tirbandlikda o‘ta chaqqon boshqaruv',
      'Xizmat ko‘rsatish va ta’mirlash xarajatlarining minimal darajasi',
      'Kundalik shahar qatnovi uchun eng hamyonbop avtomobil'
    ],
    description: 'Daewoo Tico — O‘zbekiston avtomobil tarixining afsonaviy ixcham xetchbeki. Kam yoqilg‘i sarfi, yengil vazni va oddiy mexanik tuzilishi bilan haligacha shahar ichidagi eng tejamkor tanlovlardan biri.'
  },
  {
    id: 3,
    name: 'Chevrolet Damas',
    year: 2025,
    engine: '0.8L SOHC',
    horsepower: '38 ot kuchi',
    fuel: 'Benzin',
    transmission: 'Mexanika',
    mileage: '0 km (Yangi)',
    price: 96932000,
    oldPrice: 102000000,
    rating: 4.8,
    reviews: 345,
    category: 'Miniven',
    bodyType: 'Tijorat va yo‘lovchi miniveni',
    seats: '7 o‘rindiq',
    maxSpeed: '115 km/soat',
    fuelConsumption: '7.4 L / 100 km',
    sections: ['bestseller', 'deal'],
    badge: 'BIZNES UCHUN',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Daewoo_Damas_%281-st_generation%29_in_russian_winter_%28front_view%29.jpg/960px-Daewoo_Damas_%281-st_generation%29_in_russian_winter_%28front_view%29.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/2009-2012_Suzuki_Carry_DA63T_rear.jpg/960px-2009-2012_Suzuki_Carry_DA63T_rear.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B%2C_Daewoo_Damas_%D0%BD%D0%B0_%D0%A2%D0%BE%D0%BB%D0%B5_%D0%B1%D0%B8-%D0%91%D0%B0%D0%B9%D0%B7%D0%B0%D0%BA%D0%BE%D0%B2%D0%B0.jpg/960px-%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B%2C_Daewoo_Damas_%D0%BD%D0%B0_%D0%A2%D0%BE%D0%BB%D0%B5_%D0%B1%D0%B8-%D0%91%D0%B0%D0%B9%D0%B7%D0%B0%D0%BA%D0%BE%D0%B2%D0%B0.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Daewoo_Damas_interior.png/960px-Daewoo_Damas_interior.png'
    },
    advantages: [
      '7 kishilik keng sig‘im yoki katta yuk tashish imkoniyati',
      '560 kg gacha yuk ko‘tarish quvvati',
      'Kichik biznes va yetkazib berish xizmatlari uchun eng tez o‘zini oqlaydigan model',
      'Ikki yon tomondan qulay suriluvchi eshiklar'
    ],
    description: 'Chevrolet Damas — tadbirkorlar va katta oilalarning eng yaqin ko‘makchisi. Ixcham tashqi o‘lchamlarga qaramay, ichki hajmi hayratlanarli darajada keng va tejamkor.'
  },
  {
    id: 4,
    name: 'Chevrolet Matiz',
    year: 2018,
    engine: '0.8L / 1.0L',
    horsepower: '52 ot kuchi',
    fuel: 'Benzin',
    transmission: 'Mexanika',
    mileage: '78 000 km',
    price: 68000000,
    oldPrice: null,
    rating: 4.6,
    reviews: 230,
    category: 'Hatchback',
    bodyType: '5 eshikli shahar xetchbeki',
    seats: '5 o‘rindiq',
    maxSpeed: '144 km/soat',
    fuelConsumption: '5.2 L / 100 km',
    sections: ['recommended'],
    badge: 'SHAHAR UCHUN',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/00_Daewoo_Matiz_%28M100%29.jpg/960px-00_Daewoo_Matiz_%28M100%29.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/01_Daewoo_Matiz_%28M100%29.jpg/960px-01_Daewoo_Matiz_%28M100%29.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/DAEWOO_Matiz_%28Saratov%29.jpg/960px-DAEWOO_Matiz_%28Saratov%29.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/DAEWOO_Matiz_Automatic.jpg/960px-DAEWOO_Matiz_Automatic.jpg'
    },
    advantages: [
      'Shahardagi istalgan tor joyga oson parkovka qilish',
      'Italdesign tomonidan yaratilgan yoqimli va keng ko‘rish burchakli dizayn',
      'Past yoqilg‘i sarfi va qulay boshqaruv',
      'Yangi haydovchilar uchun ideal tanlov'
    ],
    description: 'Chevrolet Matiz — ixchamlik, qulaylik va iqtisodiy samaradorlik uyg‘unligi. Kundalik ishga qatnov, o‘qish va shahar ichida erkin harakatlanish uchun ajoyib yechim.'
  },
  {
    id: 5,
    name: 'Chevrolet Gentra',
    year: 2024,
    engine: '1.5L DOHC',
    horsepower: '107 ot kuchi',
    fuel: 'Benzin (AI-92)',
    transmission: 'Avtomat',
    mileage: '12 500 km',
    price: 169000000,
    oldPrice: 176500000,
    rating: 4.9,
    reviews: 389,
    category: 'Sedan',
    bodyType: 'Komfort klass sedan',
    seats: '5 o‘rindiq',
    maxSpeed: '180 km/soat',
    fuelConsumption: '7.5 L / 100 km',
    sections: ['bestseller', 'deal', 'popular'],
    badge: 'MASHHUR',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/2014_Daewoo_Gentra_white_front.jpg/960px-2014_Daewoo_Gentra_white_front.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Daewoo_Gentra_J200_blue_rear.jpg/960px-Daewoo_Gentra_J200_blue_rear.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/2014_Daewoo_Gentra_CDX_red_front.jpg/960px-2014_Daewoo_Gentra_CDX_red_front.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Daewoo_Lacetti_interior.png/960px-Daewoo_Lacetti_interior.png'
    },
    advantages: [
      'Mustaqil orqa osma tizimi tufayli yuqori yumshoqlik',
      'Lyuk, ABS, iqlim nazorati va o‘rindiq isitgichi (Elegant Plus)',
      'Sifatli ovoz izolyatsiyasi va keng orqa qator',
      'Ikkilamchi bozorda qiymatini eng yaxshi saqlaydigan sedan'
    ],
    description: 'Chevrolet Gentra — O‘zbekiston avtobozorining haqiqiy qiroli. Yumshoq yurishi, klassik nafis saloni va ishonchli dvigateli bilan uzoq yillar davomida eng sevimli sedan bo‘lib kelmoqda.'
  },
  {
    id: 6,
    name: 'Chevrolet Malibu',
    year: 2016,
    engine: '2.4L Ecotec',
    horsepower: '167 ot kuchi',
    fuel: 'Benzin (AI-92/95)',
    transmission: 'Avtomat',
    mileage: '94 000 km',
    price: 198000000,
    oldPrice: null,
    rating: 4.7,
    reviews: 154,
    category: 'Sedan',
    bodyType: 'Biznes klass sedan',
    seats: '5 o‘rindiq',
    maxSpeed: '206 km/soat',
    fuelConsumption: '8.4 L / 100 km',
    sections: ['recommended'],
    badge: 'BIZNES KLASS',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/2015_Chevrolet_Malibu_LT%2C_front_right%2C_09-10-2023.jpg/960px-2015_Chevrolet_Malibu_LT%2C_front_right%2C_09-10-2023.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/2015_Chevrolet_Malibu_LT%2C_rear_right%2C_09-10-2023.jpg/960px-2015_Chevrolet_Malibu_LT%2C_rear_right%2C_09-10-2023.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/2015_Chevrolet_Malibu_%28Chinese_facelift%29.jpg/960px-2015_Chevrolet_Malibu_%28Chinese_facelift%29.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/2015_Chevrolet_Malibu_%28Chinese_facelift%29_interior.jpg/960px-2015_Chevrolet_Malibu_%28Chinese_facelift%29_interior.jpg'
    },
    advantages: [
      'Kuchli 2.4L atmosfera dvigateli va barqaror shassi',
      'Charm qoplamali biznes darajadagi hashamatli salon',
      '6 ta xavfsizlik yostiqchasi va barqarorlik nazorati (ESC)',
      'Uzoq masofali safarlarda charchatmaydigan ergonomik o‘rindiqlar'
    ],
    description: 'Chevrolet Malibu (1-avlod) — nufuz, quvvat va qulaylikni qadrlovchilar uchun mo‘ljallangan biznes-klass sedani. Katta gabariti va salobatli ko‘rinishi yo‘lda alohida hurmat uyg‘otadi.'
  },
  {
    id: 7,
    name: 'Chevrolet Malibu 2',
    year: 2025,
    engine: '2.0L Turbo',
    horsepower: '253 ot kuchi',
    fuel: 'Benzin (AI-95)',
    transmission: 'Avtomat',
    mileage: '0 km (Yangi)',
    price: 419000000,
    oldPrice: 435000000,
    rating: 5.0,
    reviews: 276,
    category: 'Premium avtomobillar',
    bodyType: 'Sport-biznes sedan',
    seats: '5 o‘rindiq',
    maxSpeed: '240 km/soat',
    fuelConsumption: '7.8 L / 100 km',
    sections: ['newCar', 'recommended', 'deal', 'popular'],
    badge: 'PREMIUM',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/2020_Chevrolet_Malibu_au_SIAM_2020.jpg/960px-2020_Chevrolet_Malibu_au_SIAM_2020.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Chevrolet_Malibu_rear.jpg/960px-Chevrolet_Malibu_rear.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Chevrolet_Malibu_XL_facelift.jpg/960px-Chevrolet_Malibu_XL_facelift.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Chevrolet_Malibu_2017_Interior.jpg/960px-Chevrolet_Malibu_2017_Interior.jpg'
    },
    advantages: [
      '253 ot kuchiga ega 2.0L Turbo dvigatel — 6.5 soniyada 100 km/soat tezlanish',
      '9 pog‘onali avtomatik transmissiya va panoramali tom',
      'Bose premium audio tizimi va simsiz quvvatlagich',
      'LED Matrix chiroqlar, ko‘rinmas hudud nazorati va avtomatik tormoz'
    ],
    description: 'Chevrolet Malibu 2 (XL) — O‘zbekistondagi eng zamonaviy va tezkor biznes-sedan. Dinamik dizayn, 2.0 Turbo quvvati hamda eng ilg‘or xavfsizlik texnologiyalarini o‘zida mujassam etgan.'
  },
  {
    id: 8,
    name: 'Chevrolet Tracker',
    year: 2026,
    engine: '1.2L Turbo',
    horsepower: '132 ot kuchi',
    fuel: 'Benzin (AI-92/95)',
    transmission: 'Avtomat',
    mileage: '0 km (Yangi)',
    price: 235000000,
    oldPrice: 249000000,
    rating: 4.9,
    reviews: 318,
    category: 'SUV',
    bodyType: 'Kompakt krossover (SUV)',
    seats: '5 o‘rindiq',
    maxSpeed: '190 km/soat',
    fuelConsumption: '6.2 L / 100 km',
    sections: ['bestseller', 'newCar', 'deal'],
    badge: 'YANGI 2026',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/2023_Chevrolet_Tracker_1.2_Premier.jpg/960px-2023_Chevrolet_Tracker_1.2_Premier.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Chevrolet_Tracker_2021_%28rear%29.png/960px-Chevrolet_Tracker_2021_%28rear%29.png',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Chevrolet_Tracker_1.2_Turbo_2023.jpg/960px-Chevrolet_Tracker_1.2_Turbo_2023.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/S%C3%A3o_Jos%C3%A9_do_Almeida_%28December_2024%29_031.jpg/960px-S%C3%A3o_Jos%C3%A9_do_Almeida_%28December_2024%29_031.jpg'
    },
    advantages: [
      'Zamonaviy 1.2L Turbo dvigatel — ham kuchli, ham tejamkor',
      'Panoramali lyuk, Apple CarPlay va Android Auto qo‘llab-quvvatlashi',
      'Avtomatik favqulodda tormozlash va orqa kamera tizimi',
      'Baland yo‘l bo‘shlig‘i va Redline / Premier sport ko‘rinishi'
    ],
    description: 'Chevrolet Tracker — shahar va tabiat qo‘yniga sayohatlar uchun yaratilgan zamonaviy krossover. Yuqori texnologik salon va tejamkor turbo dvigatel bilan jihozlangan.'
  },
  {
    id: 9,
    name: 'Chevrolet Onix',
    year: 2025,
    engine: '1.2L Turbo',
    horsepower: '132 ot kuchi',
    fuel: 'Benzin (AI-92)',
    transmission: 'Avtomat',
    mileage: '0 km (Yangi)',
    price: 185800000,
    oldPrice: null,
    rating: 4.8,
    reviews: 264,
    category: 'Sedan',
    bodyType: 'Zamonaviy shahar sedani',
    seats: '5 o‘rindiq',
    maxSpeed: '185 km/soat',
    fuelConsumption: '5.9 L / 100 km',
    sections: ['bestseller', 'newCar', 'recommended'],
    badge: 'YANGI AVLOD',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Chevrolet_Onix_007.jpg/960px-Chevrolet_Onix_007.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Chevrolet_Onix_011.jpg/960px-Chevrolet_Onix_011.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Chevrolet_Onix_013.jpg/960px-Chevrolet_Onix_013.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/2017_Chevrolet_Cruze_%28interior%29.jpg/960px-2017_Chevrolet_Cruze_%28interior%29.jpg'
    },
    advantages: [
      'Latin NCAP 5 yulduzli yuqori xavfsizlik reytingi',
      'Yarim avtomatik parkovka tizimi va ko‘rinmas hudud datchiklari',
      '8 dyuymli sensorli ekran va kalitsiz kirish (Start/Stop)',
      '100 km ga atigi 5.9 litr yonilg‘i sarfi'
    ],
    description: 'Chevrolet Onix — zamonaviy platformada ishlab chiqilgan, xavfsizligi va dinamikasi bilan ajralib turuvchi yangi avlod sedani. Yoshlar va zamonaviy oilalar uchun mukammal tanlov.'
  },
  {
    id: 10,
    name: 'Chevrolet Monza',
    year: 2025,
    engine: '1.5L / 1.3T Hybrid',
    horsepower: '113 ot kuchi',
    fuel: 'Benzin (AI-92)',
    transmission: 'Avtomat',
    mileage: '0 km (Yangi)',
    price: 215000000,
    oldPrice: 229000000,
    rating: 4.9,
    reviews: 215,
    category: 'Sedan',
    bodyType: 'Sportiv sedan',
    seats: '5 o‘rindiq',
    maxSpeed: '195 km/soat',
    fuelConsumption: '5.8 L / 100 km',
    sections: ['newCar', 'deal', 'popular'],
    badge: 'CHEGIRMA',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Chevrolet_Monza_IMG001.jpg/960px-Chevrolet_Monza_IMG001.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Chevrolet_Monza_IMG002.jpg/960px-Chevrolet_Monza_IMG002.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Chevrolet_Monza_facelift_003.jpg/960px-Chevrolet_Monza_facelift_003.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Chevrolet_Cruze_-_Interior.jpg/960px-Chevrolet_Cruze_-_Interior.jpg'
    },
    advantages: [
      'Ikkitalik raqamli 10.25 dyuymli zamonaviy displey paneli',
      'Sport uslubidagi agressiv tashqi dizayn va LED optika',
      'Mustaqil orqa osma va simsiz telefon quvvatlash',
      'Juda kam yoqilg‘i sarfi va tezkor DCT uzatmalar qutisi'
    ],
    description: 'Chevrolet Monza — yuqori texnologiyali raqamli salon va sportiv tashqi ko‘rinishga ega zamonaviy sedan. O‘zbekiston bozorida qisqa vaqt ichida ommalashgan bestsellerlardan.'
  },
  {
    id: 11,
    name: 'Chevrolet Spark',
    year: 2022,
    engine: '1.25L DOHC',
    horsepower: '85 ot kuchi',
    fuel: 'Benzin (AI-92)',
    transmission: 'Avtomat',
    mileage: '34 000 km',
    price: 114000000,
    oldPrice: null,
    rating: 4.8,
    reviews: 290,
    category: 'Hatchback',
    bodyType: '5 eshikli xetchbek',
    seats: '5 o‘rindiq',
    maxSpeed: '161 km/soat',
    fuelConsumption: '5.6 L / 100 km',
    sections: ['popular', 'recommended'],
    badge: 'XETChBEK',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Chevrolet_Spark._Bukhara%2C_Uzbekistan.jpg/960px-Chevrolet_Spark._Bukhara%2C_Uzbekistan.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/2019_Chevrolet_Spark_1LT%2C_rear_left%2C_12-10-2022.jpg/960px-2019_Chevrolet_Spark_1LT%2C_rear_left%2C_12-10-2022.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Chevrolet_Spark_%28M400%29_Facelift_IMG_9084.jpg/960px-Chevrolet_Spark_%28M400%29_Facelift_IMG_9084.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Chevrolet_Cruze_interior_-_PSM_2009.jpg/960px-Chevrolet_Cruze_interior_-_PSM_2009.jpg'
    },
    advantages: [
      '4 pog‘onali ishonchli avtomatik transmissiya',
      'Shahar tirbandliklarida qulay va oson boshqaruv',
      'ABS tormoz tizimi va haydovchi hamda yo‘lovchi xavfsizlik yostiqchalari',
      'Sovutish tizimi kuchli konditsioner va shinam salon'
    ],
    description: 'Chevrolet Spark — shahar hayoti uchun yaratilgan zamonaviy, chaqqon va yoqimli xetchbek. Tejamkor dvigateli va chiroyli interyeri bilan kundalik safarlarni maroqli qiladi.'
  },
  {
    id: 12,
    name: 'Chevrolet Nexia 2',
    year: 2016,
    engine: '1.6L DOHC',
    horsepower: '109 ot kuchi',
    fuel: 'Benzin / Metan',
    transmission: 'Mexanika',
    mileage: '112 000 km',
    price: 89000000,
    oldPrice: null,
    rating: 4.7,
    reviews: 310,
    category: 'Sedan',
    bodyType: '4 eshikli sedan',
    seats: '5 o‘rindiq',
    maxSpeed: '185 km/soat',
    fuelConsumption: '7.2 L / 100 km',
    sections: ['popular'],
    badge: 'ISHONCHLI',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/2012_Daewoo_Nexia_grey_front.jpg/960px-2012_Daewoo_Nexia_grey_front.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/2010_Daewoo_Nexia_red_rear.jpg/960px-2010_Daewoo_Nexia_red_rear.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Daewoo_Nexia_red_front.jpg/960px-Daewoo_Nexia_red_front.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/2010_Chevy_Cobalt_Interior_%285006083793%29.jpg/960px-2010_Chevy_Cobalt_Interior_%285006083793%29.jpg'
    },
    advantages: [
      'Afsonaviy mustahkam kuzov va 1.6L kuchli DOHC dvigatel',
      '530 litrlik keng yukxona sig‘imi',
      'Har qanday ustaxonada oson va arzon ta’mirlanadi',
      'Yo‘lda chidamliligi yillar davomida isbotlangan'
    ],
    description: 'Chevrolet / Daewoo Nexia 2 — xalqimizning eng qadrdon va chidamli sedanlaridan biri. Oddiy tuzilishi, baquvvat dvigateli va arzon xizmat ko‘rsatishi bilan mashhur.'
  },
  {
    id: 13,
    name: 'Chevrolet Nexia 3',
    year: 2023,
    engine: '1.5L DOHC',
    horsepower: '106 ot kuchi',
    fuel: 'Benzin (AI-92)',
    transmission: 'Avtomat',
    mileage: '24 000 km',
    price: 136000000,
    oldPrice: 142000000,
    rating: 4.8,
    reviews: 247,
    category: 'Sedan',
    bodyType: '4 eshikli sedan',
    seats: '5 o‘rindiq',
    maxSpeed: '179 km/soat',
    fuelConsumption: '6.8 L / 100 km',
    sections: ['bestseller', 'deal'],
    badge: 'OMMABOP',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/2017_Ravon_Nexia_R3_white_front.jpg/960px-2017_Ravon_Nexia_R3_white_front.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/2017_Ravon_Nexia_R3_rear.jpg/960px-2017_Ravon_Nexia_R3_rear.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/2018_Ravon_Nexia_R3_black.jpg/960px-2018_Ravon_Nexia_R3_black.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Interior_of_the_2013_Chevrolet_Spin.jpg/960px-Interior_of_the_2013_Chevrolet_Spin.jpg'
    },
    advantages: [
      '6 pog‘onali avtomat quti va barqarorlik nazorati (ESC)',
      'Shinam zamonaviy asboblar paneli va Bluetooth audiotizim',
      'Shinalar bosimini nazorat qilish tizimi (TPMS)',
      'Oilaviy va kundalik foydalanish uchun qulay narx-sifat nisbati'
    ],
    description: 'Chevrolet Nexia 3 (Ravon R3) — yangilangan dizayn, zamonaviy xavfsizlik tizimlari va ishonchli 1.5L dvigatelni hamyonbop narxda taqdim etadigan sedan.'
  },
  {
    id: 14,
    name: 'Chevrolet Lacetti',
    year: 2021,
    engine: '1.5L DOHC',
    horsepower: '107 ot kuchi',
    fuel: 'Benzin / Metan',
    transmission: 'Mexanika',
    mileage: '48 000 km',
    price: 149000000,
    oldPrice: null,
    rating: 4.8,
    reviews: 279,
    category: 'Oilaviy avtomobillar',
    bodyType: 'C-klass sedan',
    seats: '5 o‘rindiq',
    maxSpeed: '180 km/soat',
    fuelConsumption: '7.1 L / 100 km',
    sections: ['recommended', 'popular'],
    badge: 'OILAVIY',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/20100731_daewoo_lacetti_premiere_01.jpg/960px-20100731_daewoo_lacetti_premiere_01.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/20101010_daewoo_lacetti_premiere_001.jpg/960px-20101010_daewoo_lacetti_premiere_001.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Daewoo_Lacetti_CDX.JPG/960px-Daewoo_Lacetti_CDX.JPG',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Daewoo_Lacetti_interior.png/960px-Daewoo_Lacetti_interior.png'
    },
    advantages: [
      'Pininfarina studiyasi tomonidan ishlangan klassik kuzov dizayni',
      'Keng orqa o‘rindiqlar va yumshoq amortizatsiya',
      'Ishonchli 5 pog‘onali mexanik uzatmalar qutisi',
      'Uzoq masofalarga oilaviy safarlar uchun juda qulay'
    ],
    description: 'Chevrolet Lacetti — qulaylik va klassik uslubni sevuvchilar uchun sinovdan o‘tgan oilaviy sedan. Yo‘lda barqarorligi va keng saloni bilan ajralib turadi.'
  },
  {
    id: 15,
    name: 'Chevrolet Captiva',
    year: 2024,
    engine: '1.5L Turbo',
    horsepower: '149 ot kuchi',
    fuel: 'Benzin (AI-92/95)',
    transmission: 'Avtomat',
    mileage: '8 000 km',
    price: 315000000,
    oldPrice: 329000000,
    rating: 4.9,
    reviews: 192,
    category: 'Oilaviy avtomobillar',
    bodyType: '7 o‘rindiqli SUV',
    seats: '7 o‘rindiq',
    maxSpeed: '185 km/soat',
    fuelConsumption: '7.5 L / 100 km',
    sections: ['newCar', 'deal', 'recommended'],
    badge: '7 O‘RINDIQ',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/CHEVROLET_CAPTIVA_China.jpg/960px-CHEVROLET_CAPTIVA_China.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/CHEVROLET_CAPTIVA_China_%2813%29.jpg/960px-CHEVROLET_CAPTIVA_China_%2813%29.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/CHEVROLET_CAPTIVA_China_%285%29.jpg/960px-CHEVROLET_CAPTIVA_China_%285%29.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/2015_Chevrolet_Equinox_interior.jpg/960px-2015_Chevrolet_Equinox_interior.jpg'
    },
    advantages: [
      '7 nafar yo‘lovchi uchun uch qatorli keng salon',
      '10.4 dyuymli vertikal multimedia ekrani va 360° kamera',
      'Panoramali lyuk va charm o‘rindiqlar',
      'Katta oilalar uchun zamonaviy va tejamkor turbo krossover'
    ],
    description: 'Chevrolet Captiva 5 — zamonaviy tashqi ko‘rinish va 7 o‘rindiqli keng salonni birlashtirgan oilaviy krossover. Shahar ichida ham, tog‘ sayohatlarida ham o‘ta qulay.'
  },
  {
    id: 16,
    name: 'Chevrolet Equinox',
    year: 2025,
    engine: '2.0L Turbo',
    horsepower: '236 ot kuchi',
    fuel: 'Benzin (AI-95)',
    transmission: 'Avtomat',
    mileage: '0 km (Yangi)',
    price: 441000000,
    oldPrice: null,
    rating: 4.9,
    reviews: 168,
    category: 'SUV',
    bodyType: 'To‘liq uzatmali (AWD) krossover',
    seats: '5 o‘rindiq',
    maxSpeed: '215 km/soat',
    fuelConsumption: '8.2 L / 100 km',
    sections: ['newCar', 'popular'],
    badge: '4x4 AWD',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Chevrolet_Equinox_LT_%28III%2C_Facelift%29_%E2%80%93_f_05102022.jpg/960px-Chevrolet_Equinox_LT_%28III%2C_Facelift%29_%E2%80%93_f_05102022.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Chevrolet_Equinox_facelift_002.jpg/960px-Chevrolet_Equinox_facelift_002.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Chevrolet_Equinox_%28third_generation%29_1X7A6226.jpg/960px-Chevrolet_Equinox_%28third_generation%29_1X7A6226.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/2023_Chevrolet_Equinox_interior.jpg/960px-2023_Chevrolet_Equinox_interior.jpg'
    },
    advantages: [
      '236 ot kuchiga ega 2.0L Turbo va Mild-Hybrid tejamkor tizimi',
      '9 pog‘onali avtomat va to‘liq g‘ildirakdan tortish (AWD)',
      'Adaptiv kruiz-nazorat va yo‘l chizig‘ida ushlab turish tizimi',
      'RS sport komplektatsiyasi va elektrik yukxona eshigi'
    ],
    description: 'Chevrolet Equinox — dinamik haydashni va qulaylikni qadrlovchilar uchun mo‘ljallangan to‘liq uzatmali zamonaviy SUV. Qishki va tog‘li yo‘llarda yuqori ishonchlilik beradi.'
  },
  {
    id: 17,
    name: 'Chevrolet Traverse',
    year: 2024,
    engine: '3.6L V6',
    horsepower: '318 ot kuchi',
    fuel: 'Benzin (AI-95)',
    transmission: 'Avtomat',
    mileage: '5 200 km',
    price: 695000000,
    oldPrice: 720000000,
    rating: 5.0,
    reviews: 121,
    category: 'Premium avtomobillar',
    bodyType: 'To‘liq o‘lchamli SUV',
    seats: '7 o‘rindiq',
    maxSpeed: '210 km/soat',
    fuelConsumption: '10.6 L / 100 km',
    sections: ['newCar', 'deal'],
    badge: 'V6 QUUVVAT',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Chevrolet_Traverse_%28C1XX%29_Washington_DC_Metro_Area%2C_USA_%282%29.jpg/960px-Chevrolet_Traverse_%28C1XX%29_Washington_DC_Metro_Area%2C_USA_%282%29.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Chevrolet_Traverse_%28C1XX%29_Washington_DC_Metro_Area%2C_USA_%284%29.jpg/960px-Chevrolet_Traverse_%28C1XX%29_Washington_DC_Metro_Area%2C_USA_%284%29.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Chevrolet_Traverse_%28C1XX%29_Washington_DC_Metro_Area%2C_USA_%286%29.jpg/960px-Chevrolet_Traverse_%28C1XX%29_Washington_DC_Metro_Area%2C_USA_%286%29.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/2025_Chevrolet_Equinox_interior.jpg/960px-2025_Chevrolet_Equinox_interior.jpg'
    },
    advantages: [
      '318 ot kuchiga ega qudratli 3.6L V6 atmosfera dvigateli',
      'Kapitan o‘rindiqli 7 kishilik ultra-keng premium salon',
      '2780 litrgacha kengayadigan ulkan yukxona hajmi',
      '360° HD kameralar, 3 zonali iqlim nazorati va Bose audiotizim'
    ],
    description: 'Chevrolet Traverse — katta oilalar va VIP safarlar uchun yaratilgan ulkan premium krossover. Salonning har uchala qatorida ham kattalar uchun maksimal qulaylik ta’minlangan.'
  },
  {
    id: 18,
    name: 'Chevrolet Tahoe',
    year: 2025,
    engine: '5.3L V8 EcoTec3',
    horsepower: '355 ot kuchi',
    fuel: 'Benzin (AI-95)',
    transmission: 'Avtomat',
    mileage: '0 km (Yangi)',
    price: 1109000000,
    oldPrice: null,
    rating: 5.0,
    reviews: 145,
    category: 'Premium avtomobillar',
    bodyType: 'Flagman ramali SUV',
    seats: '7 o‘rindiq',
    maxSpeed: '200 km/soat',
    fuelConsumption: '12.6 L / 100 km',
    sections: ['newCar', 'recommended', 'popular'],
    badge: 'FLAGMAN',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Chevrolet_Tahoe_%28GMTT1XX%29_Washington_DC_Metro_Area%2C_USA.jpg/960px-Chevrolet_Tahoe_%28GMTT1XX%29_Washington_DC_Metro_Area%2C_USA.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Chevrolet_Tahoe_%28GMTK2XX%29_Washington_DC_Metro_Area%2C_USA_%282%29.jpg/960px-Chevrolet_Tahoe_%28GMTK2XX%29_Washington_DC_Metro_Area%2C_USA_%282%29.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Chevrolet_Tahoe_2.jpg/960px-Chevrolet_Tahoe_2.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/2022_Chevrolet_Tahoe_interior.jpg/960px-2022_Chevrolet_Tahoe_interior.jpg'
    },
    advantages: [
      'Afsonaviy 5.3L V8 dvigatel va 10 pog‘onali avtomat transmissiya',
      'Pnevmatik adaptiv osma (Air Ride) va Magnetic Ride Control',
      'Orqa yo‘lovchilar uchun ikkita 12.6 dyuymli multimedia monitorlari',
      'Yuqori maqom, mislsiz xavfsizlik va har qanday yo‘ldan o‘tish qobiliyati'
    ],
    description: 'Chevrolet Tahoe — Chevrolet brendining mutlaq flagmani. Ulug‘vor ko‘rinish, V8 quvvati va eng yuqori darajadagi hashamatli salonni xohlovchilar uchun eng nufuzli yo‘ltanlamas.'
  },
  {
    id: 19,
    name: 'Chevrolet Orlando',
    year: 2022,
    engine: '1.35L Turbo',
    horsepower: '163 ot kuchi',
    fuel: 'Benzin (AI-92/95)',
    transmission: 'Avtomat',
    mileage: '31 000 km',
    price: 238000000,
    oldPrice: null,
    rating: 4.7,
    reviews: 134,
    category: 'Miniven',
    bodyType: '7 o‘rindiqli oilaviy miniven',
    seats: '7 o‘rindiq',
    maxSpeed: '190 km/soat',
    fuelConsumption: '6.9 L / 100 km',
    sections: ['recommended'],
    badge: '7 O‘RINDIQ MINIVEN',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/CHEVROLET_ORLANDO_SECOND_GENERATION_China_%282%29.jpg/960px-CHEVROLET_ORLANDO_SECOND_GENERATION_China_%282%29.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/CHEVROLET_ORLANDO_SECOND_GENERATION_China_%283%29.jpg/960px-CHEVROLET_ORLANDO_SECOND_GENERATION_China_%283%29.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Chevrolet_Orlando_II_005.jpg/960px-Chevrolet_Orlando_II_005.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Chevrolet_Cruze_-_Interior_01.jpg/960px-Chevrolet_Cruze_-_Interior_01.jpg'
    },
    advantages: [
      'Amaliy 7 o‘rindiqli transformatsiyalanuvchi salon',
      'O‘rindiqlar yig‘ilganda tekis pol va ulkan yuk maydoni',
      'Krossover uslubidagi yuqori o‘tirish holati va a’lo ko‘rinish',
      'Uzoq oilaviy sayohatlar uchun tejamkor va qulay tanlov'
    ],
    description: 'Chevrolet Orlando — oilaviy miniven va krossover xususiyatlarini o‘zida birlashtirgan amaliy avtomobil. Katta oila bilan sayohat qilish va kundalik yumushlar uchun juda qulay.'
  },
  {
    id: 20,
    name: 'Chevrolet Epica',
    year: 2012,
    engine: '2.0L R6 (6 silindr)',
    horsepower: '143 ot kuchi',
    fuel: 'Benzin',
    transmission: 'Avtomat',
    mileage: '128 000 km',
    price: 118000000,
    oldPrice: null,
    rating: 4.6,
    reviews: 112,
    category: 'Oilaviy avtomobillar',
    bodyType: 'D-klass keng sedan',
    seats: '5 o‘rindiq',
    maxSpeed: '200 km/soat',
    fuelConsumption: '8.9 L / 100 km',
    sections: ['popular'],
    badge: 'YUMSHOQ SEDAN',
    images: {
      front: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/CHEVROLET_EPICA_SECOND_GENERATION_China_%281%29.jpg/960px-CHEVROLET_EPICA_SECOND_GENERATION_China_%281%29.jpg',
      rear: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/CHEVROLET_EPICA_SECOND_GENERATION_China_%282%29.jpg/960px-CHEVROLET_EPICA_SECOND_GENERATION_China_%282%29.jpg',
      side: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/CHEVROLET_EPICA_SECOND_GENERATION_China_%284%29.jpg/960px-CHEVROLET_EPICA_SECOND_GENERATION_China_%284%29.jpg',
      interior: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/2013_Chevrolet_Malibu_interior.jpg/960px-2013_Chevrolet_Malibu_interior.jpg'
    },
    advantages: [
      '6 silindrli qatorli dvigatel — o‘ta shovqinsiz va ravon ishlash',
      'Keng D-klass saloni va yumshoq ko‘p richagli osma',
      'Kruiz-nazorat, iqlim nazorati va sifatli salon materiallari',
      'Hamyonbop narxda biznes darajadagi qulaylik'
    ],
    description: 'Chevrolet Epica — 6 silindrli ravon dvigateli va keng saloni bilan mashhur D-klass sedani. Sokin, yumshoq va nufuzli yurishni yoqtiradigan haydovchilar uchun ajoyib variant.'
  }
];

const CATEGORIES_META = [
  { name: 'Sedan', icon: 'fa-solid fa-car' },
  { name: 'Hatchback', icon: 'fa-solid fa-car-rear' },
  { name: 'SUV', icon: 'fa-solid fa-truck-monster' },
  { name: 'Miniven', icon: 'fa-solid fa-van-shuttle' },
  { name: 'Oilaviy avtomobillar', icon: 'fa-solid fa-people-roof' },
  { name: 'Premium avtomobillar', icon: 'fa-solid fa-crown' }
];

// -------------------- 2. STORAGE KEYS & APPLICATION STATE --------------------
const STORAGE_KEYS = {
  CART: 'uzauto_cart_v1',
  FAVORITES: 'uzauto_favorites_v1',
  USER: 'uzauto_user_v1',
  ORDERS: 'uzauto_orders_v1'
};

const state = {
  cart: loadFromStorage(STORAGE_KEYS.CART, []),
  favorites: loadFromStorage(STORAGE_KEYS.FAVORITES, []),
  user: loadFromStorage(STORAGE_KEYS.USER, null),
  orders: loadFromStorage(STORAGE_KEYS.ORDERS, []),
  filters: {
    search: '',
    category: 'all',
    sort: 'default',
    transmission: 'all'
  },
  checkoutContext: null // { mode: 'single'|'cart', title: string, totalPrice: number, items: [] }
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('LocalStorage saqlashda xatolik:', e);
  }
}

// -------------------- 3. UTILITIES & FALLBACK IMAGE --------------------
function formatPrice(amount) {
  return Number(amount).toLocaleString('ru-RU').replace(/,/g, ' ') + ' so‘m';
}

function createFallbackSvg(title, subtitle = 'UZ AUTO MARKET') {
  const safeTitle = String(title).replace(/[<>&"']/g, '');
  const safeSub = String(subtitle).replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#22094d"/>
        <stop offset="100%" stop-color="#7000ff"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#bg)"/>
    <circle cx="650" cy="100" r="140" fill="#ffdf00" opacity="0.14"/>
    <path d="M190 310 L235 235 C250 212 278 200 315 200 L485 200 C525 200 555 215 580 245 L625 268 C642 276 650 292 650 310 L650 335 L170 335 L170 315 Z" fill="#ffffff" opacity="0.92"/>
    <circle cx="270" cy="340" r="36" fill="#13111c" stroke="#ffdf00" stroke-width="8"/>
    <circle cx="545" cy="340" r="36" fill="#13111c" stroke="#ffdf00" stroke-width="8"/>
    <text x="400" y="105" text-anchor="middle" fill="#ffdf00" font-family="Arial,sans-serif" font-size="22" font-weight="bold">${safeSub}</text>
    <text x="400" y="148" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="34" font-weight="bold">${safeTitle}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

window.handleCarImgError = function (imgEl, carName, angleLabel) {
  if (imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = 'true';
  imgEl.src = createFallbackSvg(carName, angleLabel || 'UZ AUTO MARKET');
};

function showToast(message, type = 'default') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'toast-success' : type === 'danger' ? 'toast-danger' : ''}`;
  const icon =
    type === 'success'
      ? 'fa-circle-check'
      : type === 'danger'
        ? 'fa-circle-exclamation'
        : 'fa-bell';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3200);
}

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const headerOffset = 92;
  const top = el.getBoundingClientRect().top + window.pageYOffset - headerOffset;
  window.scrollTo({ top, behavior: 'smooth' });
}

// -------------------- 4. RENDERING CARDS & SECTIONS --------------------
function createCarCardHTML(car) {
  const isFav = state.favorites.includes(car.id);
  const discountPct = car.oldPrice
    ? Math.round(((car.oldPrice - car.price) / car.oldPrice) * 100)
    : 0;

  return `
    <article class="car-card" data-car-id="${car.id}">
      <div class="car-card-media" data-open-detail="${car.id}">
        <img
          src="${car.images.front}"
          alt="${car.name}"
          class="car-card-img"
          loading="lazy"
          onerror="handleCarImgError(this, '${car.name.replace(/'/g, '')}', '${car.category}')"
        />
        <div class="car-badges">
          ${discountPct > 0 ? `<span class="car-badge badge-discount">-${discountPct}%</span>` : ''}
          ${car.badge ? `<span class="car-badge ${car.year >= 2025 ? 'badge-new' : 'badge-hit'}">${car.badge}</span>` : ''}
        </div>
        <button
          type="button"
          class="fav-toggle-btn ${isFav ? 'active' : ''}"
          data-toggle-fav="${car.id}"
          aria-label="${car.name} sevimlilarga qo‘shish"
          title="Sevimlilarga qo‘shish"
        >
          <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>
        <span class="car-year-chip"><i class="fa-regular fa-calendar"></i> ${car.year}-yil</span>
      </div>

      <div class="car-card-body">
        <div class="car-card-top">
          <span class="car-category-label">${car.category}</span>
          <span class="car-rating" title="${car.reviews} ta sharh">
            <i class="fa-solid fa-star"></i> ${car.rating.toFixed(1)}
          </span>
        </div>

        <h3 class="car-title" data-open-detail="${car.id}">${car.name}</h3>

        <div class="car-specs-mini">
          <div class="car-spec-item" title="Dvigatel hajmi">
            <i class="fa-solid fa-gauge-high"></i><span>${car.engine}</span>
          </div>
          <div class="car-spec-item" title="Yoqilg‘i turi">
            <i class="fa-solid fa-gas-pump"></i><span>${car.fuel}</span>
          </div>
          <div class="car-spec-item" title="Uzatmalar qutisi">
            <i class="fa-solid fa-gears"></i><span>${car.transmission}</span>
          </div>
          <div class="car-spec-item" title="Yurgan masofasi">
            <i class="fa-solid fa-road"></i><span>${car.mileage}</span>
          </div>
        </div>

        <div class="car-price-block">
          ${car.oldPrice ? `<span class="car-old-price">${formatPrice(car.oldPrice)}</span>` : ''}
          <div class="car-price">${formatPrice(car.price)}</div>
        </div>

        <div class="car-card-actions">
          <button type="button" class="btn-card-details" data-open-detail="${car.id}">
            Batafsil ma'lumot
          </button>
          <button type="button" class="btn-card-cart" data-add-cart="${car.id}" title="Savatchaga qo‘shish">
            <i class="fa-solid fa-cart-plus"></i>
            <span>Savatchaga</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;

  grid.innerHTML = CATEGORIES_META.map((cat) => {
    const count = CARS_DATA.filter((c) => c.category === cat.name).length;
    const isActive = state.filters.category === cat.name;
    // Update navbar dropdown counts too
    const navCountEl = document.querySelector(`[data-cat-count="${cat.name}"]`);
    if (navCountEl) navCountEl.textContent = count;

    return `
      <button type="button" class="category-card ${isActive ? 'active' : ''}" data-filter-category="${cat.name}">
        <span class="category-icon"><i class="${cat.icon}"></i></span>
        <span class="category-name">${cat.name}</span>
        <span class="category-count">${count} ta avtomobil</span>
      </button>
    `;
  }).join('');
}

function renderHomeSections() {
  const sectionMap = [
    { id: 'dealsGrid', key: 'deal', limit: 4 },
    { id: 'bestsellersGrid', key: 'bestseller', limit: 4 },
    { id: 'newCarsGrid', key: 'newCar', limit: 4 },
    { id: 'recommendedGrid', key: 'recommended', limit: 4 },
    { id: 'popularGrid', key: 'popular', limit: 4 }
  ];

  sectionMap.forEach(({ id, key, limit }) => {
    const container = document.getElementById(id);
    if (!container) return;
    const cars = CARS_DATA.filter((c) => c.sections.includes(key)).slice(0, limit);
    container.innerHTML = cars.map(createCarCardHTML).join('');
  });
}

function getFilteredCars() {
  const { search, category, sort, transmission } = state.filters;
  const query = search.trim().toLowerCase();

  let list = CARS_DATA.filter((car) => {
    const matchesCategory = category === 'all' || car.category === category;
    const matchesTrans = transmission === 'all' || car.transmission === transmission;
    const matchesSearch =
      !query ||
      car.name.toLowerCase().includes(query) ||
      car.category.toLowerCase().includes(query) ||
      String(car.year).includes(query) ||
      car.fuel.toLowerCase().includes(query);
    return matchesCategory && matchesTrans && matchesSearch;
  });

  switch (sort) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'year-desc':
      list.sort((a, b) => b.year - a.year || b.price - a.price);
      break;
    case 'year-asc':
      list.sort((a, b) => a.year - b.year);
      break;
    case 'rating-desc':
      list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    default:
      list.sort((a, b) => a.id - b.id);
  }

  return list;
}

function renderMainCatalog() {
  const grid = document.getElementById('mainCatalogGrid');
  const emptyState = document.getElementById('catalogEmptyState');
  const counter = document.getElementById('catalogCounter');
  const activeBar = document.getElementById('activeFiltersBar');
  if (!grid) return;

  const filtered = getFilteredCars();

  if (counter) {
    counter.innerHTML = `Jami: <strong>${filtered.length} ta</strong> avtomobil ko‘rsatilmoqda`;
  }

  // Render active filter chips
  const chips = [];
  if (state.filters.search.trim()) {
    chips.push({
      label: `Qidiruv: "${state.filters.search.trim()}"`,
      type: 'search'
    });
  }
  if (state.filters.category !== 'all') {
    chips.push({
      label: `Kategoriya: ${state.filters.category}`,
      type: 'category'
    });
  }
  if (state.filters.transmission !== 'all') {
    chips.push({
      label: `Transmissiya: ${state.filters.transmission}`,
      type: 'transmission'
    });
  }
  if (state.filters.sort !== 'default') {
    const sortText = document.querySelector(`#sortSelect option[value="${state.filters.sort}"]`)?.textContent || state.filters.sort;
    chips.push({
      label: `Saralash: ${sortText}`,
      type: 'sort'
    });
  }

  if (activeBar) {
    if (chips.length > 0) {
      activeBar.classList.remove('hidden');
      activeBar.innerHTML =
        `<span style="font-size:0.84rem;color:var(--text-muted);font-weight:600;">Faol filtrlar:</span>` +
        chips
          .map(
            (ch) => `
          <span class="active-chip">
            ${ch.label}
            <button type="button" data-clear-filter="${ch.type}" aria-label="Filtrni olib tashlash">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </span>`
          )
          .join('');
    } else {
      activeBar.classList.add('hidden');
      activeBar.innerHTML = '';
    }
  }

  // Sync pill states & selects
  document.querySelectorAll('.cat-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.cat === state.filters.category);
  });
  const sortEl = document.getElementById('sortSelect');
  if (sortEl) sortEl.value = state.filters.sort;
  const transEl = document.getElementById('transmissionFilter');
  if (transEl) transEl.value = state.filters.transmission;

  renderCategories();

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState?.classList.remove('hidden');
  } else {
    emptyState?.classList.add('hidden');
    grid.innerHTML = filtered.map(createCarCardHTML).join('');
  }
}

function refreshAllViews() {
  renderHomeSections();
  renderMainCatalog();
  updateBadges();
}

// -------------------- 5. BADGES, FAVORITES & CART (LOCALSTORAGE) --------------------
function updateBadges() {
  const cartCountEl = document.getElementById('cartCount');
  const favCountEl = document.getElementById('favoritesCount');

  const totalCartItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartCountEl) {
    cartCountEl.textContent = totalCartItems;
    cartCountEl.classList.add('bump');
    setTimeout(() => cartCountEl.classList.remove('bump'), 220);
  }

  if (favCountEl) {
    favCountEl.textContent = state.favorites.length;
    favCountEl.classList.toggle('hidden', state.favorites.length === 0);
  }

  const profileLabel = document.getElementById('profileLabel');
  if (profileLabel) {
    profileLabel.textContent = state.user ? state.user.name.split(' ')[0] : 'Kirish';
  }
}

function toggleFavorite(carId) {
  const car = CARS_DATA.find((c) => c.id === carId);
  if (!car) return;

  const idx = state.favorites.indexOf(carId);
  if (idx === -1) {
    state.favorites.push(carId);
    showToast(`${car.name} sevimlilarga qo‘shildi`, 'success');
  } else {
    state.favorites.splice(idx, 1);
    showToast(`${car.name} sevimlilardan olib tashlandi`);
  }

  saveToStorage(STORAGE_KEYS.FAVORITES, state.favorites);
  refreshAllViews();

  // If favorites modal is open, re-render it
  if (document.getElementById('favoritesModal')?.classList.contains('open')) {
    renderFavoritesModal();
  }
}

function addToCart(carId) {
  const car = CARS_DATA.find((c) => c.id === carId);
  if (!car) return;

  const existing = state.cart.find((item) => item.id === carId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: carId, qty: 1 });
  }

  saveToStorage(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  showToast(`${car.name} savatchaga qo‘shildi!`, 'success');
}

function updateCartQty(carId, delta) {
  const idx = state.cart.findIndex((item) => item.id === carId);
  if (idx === -1) return;

  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }

  saveToStorage(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartModal();
}

function removeFromCart(carId) {
  const car = CARS_DATA.find((c) => c.id === carId);
  state.cart = state.cart.filter((item) => item.id !== carId);
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartModal();
  if (car) showToast(`${car.name} savatchadan o‘chirildi`);
}

function clearCart() {
  state.cart = [];
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  renderCartModal();
}

// -------------------- 6. MODAL MANAGEMENT --------------------
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('open');
  const anyOpen = document.querySelector('.modal-overlay.open');
  if (!anyOpen) {
    document.body.style.overflow = '';
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay.open').forEach((m) => m.classList.remove('open'));
  document.body.style.overflow = '';
}

// -------------------- 7. CAR DETAIL MODAL --------------------
function openCarDetailModal(carId) {
  const car = CARS_DATA.find((c) => c.id === carId);
  if (!car) return;

  const isFav = state.favorites.includes(car.id);
  const gallery = [
    { key: 'front', label: 'Old ko‘rinishi', url: car.images.front },
    { key: 'rear', label: 'Orqa ko‘rinishi', url: car.images.rear },
    { key: 'side', label: 'Yon ko‘rinishi', url: car.images.side },
    { key: 'interior', label: 'Salon', url: car.images.interior }
  ];

  const monthlyEstimate = Math.round(car.price / 36);
  const container = document.getElementById('carDetailContent');

  container.innerHTML = `
    <div class="detail-layout">
      <div>
        <div class="detail-gallery-main">
          <img
            id="detailMainImg"
            src="${gallery[0].url}"
            alt="${car.name} — ${gallery[0].label}"
            onerror="handleCarImgError(this, '${car.name.replace(/'/g, '')}', '${gallery[0].label}')"
          />
          <span class="detail-angle-badge" id="detailAngleBadge">${gallery[0].label}</span>
        </div>
        <div class="detail-thumbs">
          ${gallery
            .map(
              (item, idx) => `
            <button
              type="button"
              class="detail-thumb-btn ${idx === 0 ? 'active' : ''}"
              data-gallery-url="${item.url}"
              data-gallery-label="${item.label}"
            >
              <img
                src="${item.url}"
                alt="${car.name} ${item.label}"
                onerror="handleCarImgError(this, '${car.name.replace(/'/g, '')}', '${item.label}')"
              />
              <span>${item.label}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>

      <div>
        <div class="detail-header-meta">
          <span class="detail-cat-badge">${car.category}</span>
          <span class="car-rating"><i class="fa-solid fa-star"></i> ${car.rating.toFixed(1)} (${car.reviews} sharh)</span>
          <button type="button" class="btn btn-outline" style="margin-left:auto;padding:6px 12px;font-size:0.82rem;" id="detailFavBtn" data-detail-fav="${car.id}">
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart" style="color:${isFav ? 'var(--danger)' : 'inherit'}"></i>
            ${isFav ? 'Sevimlilarda' : 'Sevimlilarga'}
          </button>
        </div>

        <h2 class="detail-title" id="detailCarName">${car.name} (${car.year})</h2>

        <div class="detail-price-box">
          ${car.oldPrice ? `<span class="car-old-price">${formatPrice(car.oldPrice)}</span>` : ''}
          <div class="detail-price">${formatPrice(car.price)}</div>
          <div class="detail-subprice">Taxminiy demo muddatli to‘lov: oyiga ~${formatPrice(monthlyEstimate)} (36 oy)</div>
        </div>

        <div class="detail-specs-grid">
          <div class="detail-spec-card">
            <span class="detail-spec-label">Ishlab chiqarilgan yili</span>
            <span class="detail-spec-value">${car.year}-yil</span>
          </div>
          <div class="detail-spec-card">
            <span class="detail-spec-label">Dvigatel hajmi</span>
            <span class="detail-spec-value">${car.engine}</span>
          </div>
          <div class="detail-spec-card">
            <span class="detail-spec-label">Ot kuchi</span>
            <span class="detail-spec-value">${car.horsepower}</span>
          </div>
          <div class="detail-spec-card">
            <span class="detail-spec-label">Yoqilg‘i turi</span>
            <span class="detail-spec-value">${car.fuel}</span>
          </div>
          <div class="detail-spec-card">
            <span class="detail-spec-label">Transmissiya</span>
            <span class="detail-spec-value">${car.transmission}</span>
          </div>
          <div class="detail-spec-card">
            <span class="detail-spec-label">Kuzov turi</span>
            <span class="detail-spec-value">${car.bodyType}</span>
          </div>
          <div class="detail-spec-card">
            <span class="detail-spec-label">O‘rindiqlar soni</span>
            <span class="detail-spec-value">${car.seats}</span>
          </div>
          <div class="detail-spec-card">
            <span class="detail-spec-label">Maksimal tezligi</span>
            <span class="detail-spec-value">${car.maxSpeed}</span>
          </div>
          <div class="detail-spec-card">
            <span class="detail-spec-label">Yoqilg‘i sarfi</span>
            <span class="detail-spec-value">${car.fuelConsumption}</span>
          </div>
          <div class="detail-spec-card">
            <span class="detail-spec-label">Yurgan masofasi</span>
            <span class="detail-spec-value">${car.mileage}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="detail-lower-sections">
      <div class="detail-block">
        <h4><i class="fa-solid fa-circle-check"></i> Afzalliklari</h4>
        <ul class="advantages-list">
          ${car.advantages.map((adv) => `<li><i class="fa-solid fa-check"></i><span>${adv}</span></li>`).join('')}
        </ul>
      </div>

      <div class="detail-block">
        <h4><i class="fa-solid fa-sliders"></i> Texnik xususiyatlari</h4>
        <table class="tech-table">
          <tr><td>Model nomi</td><td>${car.name}</td></tr>
          <tr><td>Kategoriya</td><td>${car.category}</td></tr>
          <tr><td>Dvigatel va quvvat</td><td>${car.engine} / ${car.horsepower}</td></tr>
          <tr><td>Transmissiya</td><td>${car.transmission}</td></tr>
          <tr><td>Maksimal tezlik</td><td>${car.maxSpeed}</td></tr>
          <tr><td>Yoqilg‘i sarfi (o‘rtacha)</td><td>${car.fuelConsumption}</td></tr>
        </table>
      </div>
    </div>

    <div class="detail-description-box">
      <h4>Batafsil tavsifi</h4>
      <p>${car.description}</p>
    </div>

    <div class="detail-cta-bar">
      <button type="button" class="btn btn-outline btn-lg" id="detailAddToCartBtn" data-id="${car.id}">
        <i class="fa-solid fa-cart-plus"></i>
        <span>SAVATCHAGA QO‘SHISH</span>
      </button>
      <button type="button" class="btn btn-primary btn-lg" id="detailBuyNowBtn" data-id="${car.id}">
        <i class="fa-solid fa-bag-shopping"></i>
        <span>SOTIB OLISH</span>
      </button>
    </div>
  `;

  // Bind gallery thumbs
  container.querySelectorAll('.detail-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.detail-thumb-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mainImg = document.getElementById('detailMainImg');
      const badge = document.getElementById('detailAngleBadge');
      if (mainImg) {
        delete mainImg.dataset.fallbackApplied;
        mainImg.src = btn.dataset.galleryUrl;
        mainImg.alt = `${car.name} — ${btn.dataset.galleryLabel}`;
        mainImg.onerror = () => handleCarImgError(mainImg, car.name, btn.dataset.galleryLabel);
      }
      if (badge) badge.textContent = btn.dataset.galleryLabel;
    });
  });

  // Bind Favorite button inside detail modal
  document.getElementById('detailFavBtn')?.addEventListener('click', () => {
    toggleFavorite(car.id);
    const nowFav = state.favorites.includes(car.id);
    const btn = document.getElementById('detailFavBtn');
    if (btn) {
      btn.innerHTML = `<i class="${nowFav ? 'fa-solid' : 'fa-regular'} fa-heart" style="color:${nowFav ? 'var(--danger)' : 'inherit'}"></i> ${nowFav ? 'Sevimlilarda' : 'Sevimlilarga'}`;
    }
  });

  // Bind bottom CTA buttons
  document.getElementById('detailAddToCartBtn')?.addEventListener('click', () => {
    addToCart(car.id);
  });

  document.getElementById('detailBuyNowBtn')?.addEventListener('click', () => {
    closeModal('carDetailModal');
    openCheckoutModal({
      mode: 'single',
      title: `${car.name} (${car.year})`,
      totalPrice: car.price,
      items: [{ id: car.id, name: car.name, price: car.price, qty: 1 }]
    });
  });

  openModal('carDetailModal');
}

// -------------------- 8. CART MODAL --------------------
function renderCartModal() {
  const body = document.getElementById('cartModalBody');
  const footer = document.getElementById('cartModalFooter');
  if (!body || !footer) return;

  if (state.cart.length === 0) {
    body.innerHTML = `
      <div class="empty-state" style="margin:8px auto;border:none;">
        <div class="empty-state-icon"><i class="fa-solid fa-cart-shopping"></i></div>
        <h3>Savatchangiz hozircha bo‘sh</h3>
        <p>Katalogdan yoqqan avtomobilingizni tanlab savatchaga qo‘shing.</p>
        <button type="button" class="btn btn-primary" id="cartGoCatalogBtn">Avtomobillarni ko‘rish</button>
      </div>
    `;
    footer.innerHTML = '';
    document.getElementById('cartGoCatalogBtn')?.addEventListener('click', () => {
      closeModal('cartModal');
      scrollToSection('catalog');
    });
    return;
  }

  let totalSum = 0;
  let totalCount = 0;

  const rowsHtml = state.cart
    .map((entry) => {
      const car = CARS_DATA.find((c) => c.id === entry.id);
      if (!car) return '';
      const lineTotal = car.price * entry.qty;
      totalSum += lineTotal;
      totalCount += entry.qty;
      return `
      <div class="cart-item-row">
        <img
          src="${car.images.front}"
          alt="${car.name}"
          class="cart-item-img"
          onerror="handleCarImgError(this, '${car.name.replace(/'/g, '')}')"
        />
        <div>
          <div class="cart-item-title">${car.name} (${car.year})</div>
          <div class="cart-item-meta">${car.engine} • ${car.transmission} • ${car.fuel}</div>
          <div class="cart-item-price">${formatPrice(lineTotal)}</div>
        </div>
        <div class="cart-item-controls">
          <div class="qty-control">
            <button type="button" class="qty-btn" data-cart-dec="${car.id}" aria-label="Kamaytirish">-</button>
            <span class="qty-value">${entry.qty}</span>
            <button type="button" class="qty-btn" data-cart-inc="${car.id}" aria-label="Ko‘paytirish">+</button>
          </div>
          <button type="button" class="remove-item-btn" data-cart-del="${car.id}" aria-label="O‘chirish" title="O‘chirish">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
    })
    .join('');

  body.innerHTML = `<div class="cart-items-list">${rowsHtml}</div>`;
  footer.innerHTML = `
    <div class="cart-summary-row">
      <span>Jami (${totalCount} ta avtomobil):</span>
      <span class="cart-total-amount">${formatPrice(totalSum)}</span>
    </div>
    <div class="cart-footer-actions">
      <button type="button" class="btn btn-outline" id="clearCartBtn">
        <i class="fa-solid fa-broom"></i> Savatchani tozalash
      </button>
      <button type="button" class="btn btn-primary" style="flex:1;" id="cartCheckoutBtn">
        <i class="fa-solid fa-bag-shopping"></i> Sotib olishga o‘tish
      </button>
    </div>
  `;

  body.querySelectorAll('[data-cart-dec]').forEach((b) =>
    b.addEventListener('click', () => updateCartQty(Number(b.dataset.cartDec), -1))
  );
  body.querySelectorAll('[data-cart-inc]').forEach((b) =>
    b.addEventListener('click', () => updateCartQty(Number(b.dataset.cartInc), 1))
  );
  body.querySelectorAll('[data-cart-del]').forEach((b) =>
    b.addEventListener('click', () => removeFromCart(Number(b.dataset.cartDel)))
  );

  document.getElementById('clearCartBtn')?.addEventListener('click', () => {
    clearCart();
    showToast('Savatcha tozalandi');
  });

  document.getElementById('cartCheckoutBtn')?.addEventListener('click', () => {
    const items = state.cart
      .map((entry) => {
        const car = CARS_DATA.find((c) => c.id === entry.id);
        return car ? { id: car.id, name: car.name, price: car.price, qty: entry.qty } : null;
      })
      .filter(Boolean);

    const summaryTitle = items.map((i) => `${i.name}${i.qty > 1 ? ' ×' + i.qty : ''}`).join(', ');
    closeModal('cartModal');
    openCheckoutModal({
      mode: 'cart',
      title: summaryTitle,
      totalPrice: totalSum,
      items
    });
  });
}

// -------------------- 9. FAVORITES MODAL --------------------
function renderFavoritesModal() {
  const body = document.getElementById('favoritesModalBody');
  if (!body) return;

  if (state.favorites.length === 0) {
    body.innerHTML = `
      <div class="empty-state" style="margin:8px auto;border:none;">
        <div class="empty-state-icon"><i class="fa-regular fa-heart"></i></div>
        <h3>Sevimli avtomobillar yo‘q</h3>
        <p>Avtomobil kartasidagi yurakcha belgisini bosib sevimlilar ro‘yxatini yarating.</p>
      </div>
    `;
    return;
  }

  const favCars = state.favorites.map((id) => CARS_DATA.find((c) => c.id === id)).filter(Boolean);

  body.innerHTML = `
    <div class="favorites-list">
      ${favCars
        .map(
          (car) => `
        <div class="cart-item-row">
          <img
            src="${car.images.front}"
            alt="${car.name}"
            class="cart-item-img"
            onerror="handleCarImgError(this, '${car.name.replace(/'/g, '')}')"
          />
          <div>
            <div class="cart-item-title">${car.name} (${car.year})</div>
            <div class="cart-item-meta">${car.category} • ${car.engine} • ${car.transmission}</div>
            <div class="cart-item-price">${formatPrice(car.price)}</div>
          </div>
          <div class="cart-item-controls">
            <button type="button" class="btn btn-outline" style="padding:8px 12px;font-size:0.82rem;" data-fav-detail="${car.id}">
              Batafsil
            </button>
            <button type="button" class="btn btn-primary" style="padding:8px 12px;font-size:0.82rem;" data-fav-cart="${car.id}">
              <i class="fa-solid fa-cart-plus"></i>
            </button>
            <button type="button" class="remove-item-btn" data-fav-remove="${car.id}" title="Olib tashlash">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  body.querySelectorAll('[data-fav-detail]').forEach((b) =>
    b.addEventListener('click', () => {
      closeModal('favoritesModal');
      openCarDetailModal(Number(b.dataset.favDetail));
    })
  );
  body.querySelectorAll('[data-fav-cart]').forEach((b) =>
    b.addEventListener('click', () => addToCart(Number(b.dataset.favCart)))
  );
  body.querySelectorAll('[data-fav-remove]').forEach((b) =>
    b.addEventListener('click', () => toggleFavorite(Number(b.dataset.favRemove)))
  );
}

// -------------------- 10. CHECKOUT / DEMO PURCHASE MODAL --------------------
function openCheckoutModal(context) {
  state.checkoutContext = context;

  const form = document.getElementById('checkoutForm');
  const successBox = document.getElementById('orderSuccessBox');
  const carNameInput = document.getElementById('orderCarName');
  const carPriceInput = document.getElementById('orderCarPrice');
  const custNameInput = document.getElementById('customerName');
  const custPhoneInput = document.getElementById('customerPhone');
  const paymentSelect = document.getElementById('paymentType');
  const notesInput = document.getElementById('orderNotes');

  if (form) form.classList.remove('hidden');
  if (successBox) {
    successBox.classList.add('hidden');
    successBox.innerHTML = '';
  }

  // Clear previous errors
  document.querySelectorAll('.form-group.has-error').forEach((g) => g.classList.remove('has-error'));
  document.querySelectorAll('.field-error').forEach((e) => (e.textContent = ''));

  if (carNameInput) carNameInput.value = context.title;
  if (carPriceInput) carPriceInput.value = formatPrice(context.totalPrice);
  if (custNameInput) custNameInput.value = state.user ? state.user.name : '';
  if (custPhoneInput) custPhoneInput.value = state.user ? state.user.phone : '';
  if (paymentSelect) paymentSelect.value = '';
  if (notesInput) notesInput.value = '';

  openModal('checkoutModal');
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errorId);
  if (input && input.closest('.form-group')) {
    input.closest('.form-group').classList.toggle('has-error', Boolean(message));
  }
  if (errEl) errEl.textContent = message || '';
}

function validateUzPhone(raw) {
  const digits = raw.replace(/\D/g, '');
  // Valid if 9 digits (901234567) or 12 digits starting with 998
  return digits.length === 9 || (digits.length === 12 && digits.startsWith('998'));
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const nameVal = document.getElementById('customerName').value.trim();
  const phoneVal = document.getElementById('customerPhone').value.trim();
  const paymentVal = document.getElementById('paymentType').value;
  const notesVal = document.getElementById('orderNotes').value.trim();

  let valid = true;

  if (nameVal.length < 3 || !/^[a-zA-Z\u0400-\u04FF\s'‘’`-]+$/.test(nameVal)) {
    setFieldError('customerName', 'errCustomerName', 'Iltimos, to‘liq ism va familiyangizni kiriting (kamida 3 ta harf).');
    valid = false;
  } else {
    setFieldError('customerName', 'errCustomerName', '');
  }

  if (!validateUzPhone(phoneVal)) {
    setFieldError('customerPhone', 'errCustomerPhone', 'To‘g‘ri O‘zbekiston telefon raqamini kiriting (masalan: +998 90 123 45 67).');
    valid = false;
  } else {
    setFieldError('customerPhone', 'errCustomerPhone', '');
  }

  if (!paymentVal) {
    setFieldError('paymentType', 'errPaymentType', 'Iltimos, to‘lov turini tanlang.');
    valid = false;
  } else {
    setFieldError('paymentType', 'errPaymentType', '');
  }

  if (!valid) {
    showToast('Iltimos, formadagi xatoliklarni tuzating!', 'danger');
    return;
  }

  const orderId = 'UAM-' + Math.floor(100000 + Math.random() * 900000);
  const ctx = state.checkoutContext || {
    mode: 'single',
    title: document.getElementById('orderCarName').value,
    totalPrice: 0,
    items: []
  };

  const newOrder = {
    orderId,
    date: new Date().toLocaleString('uz-UZ'),
    customerName: nameVal,
    customerPhone: phoneVal,
    carTitle: ctx.title,
    totalPrice: ctx.totalPrice,
    paymentType: paymentVal,
    notes: notesVal || 'Izoh qoldirilmadi',
    isDemo: true
  };

  state.orders.unshift(newOrder);
  saveToStorage(STORAGE_KEYS.ORDERS, state.orders);

  if (ctx.mode === 'cart') {
    state.cart = [];
    saveToStorage(STORAGE_KEYS.CART, state.cart);
    updateBadges();
  }

  const form = document.getElementById('checkoutForm');
  const successBox = document.getElementById('orderSuccessBox');
  form.classList.add('hidden');
  successBox.classList.remove('hidden');
  successBox.innerHTML = `
    <div class="success-icon-circle"><i class="fa-solid fa-check"></i></div>
    <h3>Demo buyurtmangiz qabul qilindi!</h3>
    <p style="color:var(--text-secondary);font-size:0.9rem;margin-top:6px;">
      Bu faqat <strong>demo buyurtma</strong> bo‘lib, hech qanday haqiqiy to‘lov amalga oshirilmadi.
    </p>
    <div class="order-receipt-card">
      <div><strong>Buyurtma raqami:</strong> ${newOrder.orderId}</div>
      <div><strong>Mijoz:</strong> ${newOrder.customerName} (${newOrder.customerPhone})</div>
      <div><strong>Avtomobil:</strong> ${newOrder.carTitle}</div>
      <div><strong>Narxi:</strong> <span style="color:var(--primary);font-weight:800;">${formatPrice(newOrder.totalPrice)}</span></div>
      <div><strong>To‘lov turi:</strong> ${newOrder.paymentType}</div>
      <div><strong>Sana:</strong> ${newOrder.date}</div>
    </div>
    <button type="button" class="btn btn-primary btn-block" id="closeSuccessModalBtn">Yopish</button>
  `;

  document.getElementById('closeSuccessModalBtn')?.addEventListener('click', () => closeModal('checkoutModal'));
  showToast(`Demo buyurtma (${orderId}) muvaffaqiyatli yaratildi!`, 'success');
}

// -------------------- 11. PROFILE & AUTH MODAL --------------------
function renderProfileModal() {
  const body = document.getElementById('profileModalBody');
  if (!body) return;

  if (!state.user) {
    body.innerHTML = `
      <div class="demo-warning-box">
        <i class="fa-solid fa-circle-info"></i>
        <div>Bu demo kabinet tizimi. Ma'lumotlaringiz faqat brauzeringizdagi LocalStorage'da saqlanadi.</div>
      </div>
      <div class="profile-tabs">
        <button type="button" class="profile-tab-btn active" id="tabRegisterBtn">Ro‘yxatdan o‘tish</button>
        <button type="button" class="profile-tab-btn" id="tabOrdersBtn">Demo buyurtmalar (${state.orders.length})</button>
      </div>
      <div id="profileTabContent">
        <form id="authForm" class="checkout-form">
          <div class="form-group">
            <label for="authName">Ism va familiya</label>
            <input type="text" id="authName" placeholder="Masalan: Jasur Alimov" required />
          </div>
          <div class="form-group">
            <label for="authPhone">Telefon raqami</label>
            <input type="tel" id="authPhone" placeholder="+998 90 123 45 67" required />
          </div>
          <div class="form-group">
            <label for="authCity">Shahar / Viloyat</label>
            <select id="authCity">
              <option value="Toshkent">Toshkent shahri</option>
              <option value="Samarqand">Samarqand</option>
              <option value="Buxoro">Buxoro</option>
              <option value="Andijon">Andijon</option>
              <option value="Farg‘ona">Farg‘ona</option>
              <option value="Namangan">Namangan</option>
              <option value="Xorazm">Xorazm</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Saqlash va kirish</button>
        </form>
      </div>
    `;

    document.getElementById('tabRegisterBtn')?.addEventListener('click', () => renderProfileModal());
    document.getElementById('tabOrdersBtn')?.addEventListener('click', () => {
      document.getElementById('tabRegisterBtn')?.classList.remove('active');
      document.getElementById('tabOrdersBtn')?.classList.add('active');
      document.getElementById('profileTabContent').innerHTML = renderOrdersListHTML();
    });

    document.getElementById('authForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('authName').value.trim();
      const phone = document.getElementById('authPhone').value.trim();
      const city = document.getElementById('authCity').value;

      if (name.length < 3 || !validateUzPhone(phone)) {
        showToast('Iltimos, to‘g‘ri ism va O‘zbekiston telefon raqamini kiriting!', 'danger');
        return;
      }

      state.user = { name, phone, city };
      saveToStorage(STORAGE_KEYS.USER, state.user);
      updateBadges();
      renderProfileModal();
      showToast(`Xush kelibsiz, ${name}!`, 'success');
    });
  } else {
    body.innerHTML = `
      <div style="display:flex;align-items:center;gap:14px;padding:14px;background:var(--primary-soft);border-radius:var(--radius-md);margin-bottom:16px;">
        <div style="width:52px;height:52px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.3rem;font-weight:800;">
          ${state.user.name.charAt(0).toUpperCase()}
        </div>
        <div style="flex:1;">
          <h4 style="font-size:1.05rem;">${state.user.name}</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary);">${state.user.phone} • ${state.user.city}</p>
        </div>
        <button type="button" class="btn btn-outline" id="logoutBtn" style="padding:7px 12px;font-size:0.82rem;">Chiqish</button>
      </div>
      <h4 style="margin-bottom:8px;"><i class="fa-solid fa-receipt" style="color:var(--primary);"></i> Demo buyurtmalar tarixi (${state.orders.length})</h4>
      ${renderOrdersListHTML()}
    `;

    document.getElementById('logoutBtn')?.addEventListener('click', () => {
      state.user = null;
      saveToStorage(STORAGE_KEYS.USER, null);
      updateBadges();
      renderProfileModal();
      showToast('Profildan chiqildi');
    });
  }
}

function renderOrdersListHTML() {
  if (state.orders.length === 0) {
    return `<p style="color:var(--text-muted);font-size:0.88rem;padding:12px 0;">Hozircha demo buyurtmalar mavjud emas.</p>`;
  }
  return `
    <div class="orders-history-list">
      ${state.orders
        .map(
          (o) => `
        <div class="order-history-item">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <strong>${o.orderId} (Demo)</strong>
            <span style="color:var(--primary);font-weight:700;">${formatPrice(o.totalPrice)}</span>
          </div>
          <div>${o.carTitle}</div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:3px;">${o.paymentType} • ${o.date}</div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

// -------------------- 12. INFO / POLICY / FOOTER MODALS --------------------
const INFO_CONTENT = {
  terms: {
    title: 'Foydalanish shartlari',
    html: `<p style="margin-bottom:10px;"><strong>UZ AUTO MARKET</strong> platformasidan foydalanish qoidalari:</p>
      <ul class="advantages-list">
        <li><i class="fa-solid fa-check"></i><span>Ushbu veb-sayt avtomobillar katalogini ko‘rish, taqqoslash va demo buyurtma berish uchun mo‘ljallangan.</span></li>
        <li><i class="fa-solid fa-check"></i><span>Saytdagi barcha narxlar so‘mda ko‘rsatilgan bo‘lib, ma'lumot xarakteriga ega.</span></li>
        <li><i class="fa-solid fa-check"></i><span>Buyurtma oynasi faqat demo rejimda ishlaydi va real to‘lovlarni amalga oshirmaydi.</span></li>
      </ul>`
  },
  privacy: {
    title: 'Maxfiylik siyosati',
    html: `<p style="margin-bottom:10px;">Mijozlarimizning shaxsiy ma'lumotlari xavfsizligi biz uchun ustuvor:</p>
      <ul class="advantages-list">
        <li><i class="fa-solid fa-check"></i><span>Savatcha, sevimlilar, profil va demo buyurtma ma'lumotlari faqat sizning qurilmangizdagi <code>localStorage</code> xotirasida saqlanadi.</span></li>
        <li><i class="fa-solid fa-check"></i><span>Hech qanday shaxsiy yoki bank ma'lumoti tashqi serverlarga yuborilmaydi.</span></li>
      </ul>`
  },
  diagnostics: {
    title: 'Texnik diagnostika xizmati',
    html: `<p>Har bir avtomobil katalogga joylashtirilishidan oldin 120 nuqtalik kompyuter va mexanik tekshiruvdan o‘tkaziladi: dvigatel kompressiyasi, uzatmalar qutisi, bo‘yoq qalinligi va yurish qismi nazorat qilinadi.</p>`
  },
  installment: {
    title: 'Muddatli to‘lov (Demo kalkulyator)',
    html: `<p>UZ AUTO MARKET hamkor banklari orqali 12 oydan 36 oygacha qulay oylik to‘lov dasturlarini taqdim etadi. Har bir avtomobilning batafsil oynasida taxminiy 36 oylik demo to‘lov miqdori ko‘rsatilgan.</p>`
  },
  delivery: {
    title: 'Viloyatlarga yetkazib berish',
    html: `<p>Toshkent shahridan O‘zbekistonning barcha 12 viloyati va Qoraqalpog‘iston Respublikasiga maxsus avtovozlar orqali 1–3 ish kuni ichida xavfsiz yetkazib berish yo‘lga qo‘yilgan.</p>`
  },
  tradein: {
    title: 'Trade-In xizmati',
    html: `<p>Eski avtomobilingizni adolatli bozor narxida baholatib, yangi Chevrolet modeliga almashtirishingiz mumkin. Batafsil ma'lumot uchun Aloqa bo‘limi orqali murojaat qiling.</p>`
  },
  telegram: {
    title: 'Telegram kanalimiz',
    html: `<p>Eng so‘nggi chegirmalar va yangi avtomobil kelishlarini kuzatib borish uchun rasmiy sahifamiz: <strong>@uzautomarket_official</strong></p>`
  },
  instagram: {
    title: 'Instagram sahifamiz',
    html: `<p>Avtomobillar video-sharhlari va salon obzorlari: <strong>@uzautomarket.uz</strong></p>`
  },
  facebook: {
    title: 'Facebook sahifamiz',
    html: `<p>Yangiliklar va mijozlar fikrlari: <strong>facebook.com/uzautomarket</strong></p>`
  }
};

function openInfoModal(key) {
  const data = INFO_CONTENT[key];
  if (!data) return;
  document.getElementById('infoModalTitle').innerHTML = `<i class="fa-solid fa-circle-info"></i> ${data.title}`;
  document.getElementById('infoModalBody').innerHTML = data.html;
  openModal('infoModal');
}

// -------------------- 13. SEARCH AUTOCOMPLETE & FILTERS --------------------
function updateSearchSuggestions(query) {
  const box = document.getElementById('searchSuggestions');
  const clearBtn = document.getElementById('searchClearBtn');
  if (!box) return;

  const q = query.trim().toLowerCase();
  clearBtn?.classList.toggle('hidden', q.length === 0);

  if (q.length < 1) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }

  const matches = CARS_DATA.filter(
    (c) => c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || String(c.year).includes(q)
  ).slice(0, 6);

  if (matches.length === 0) {
    box.innerHTML = `<div style="padding:12px;font-size:0.88rem;color:var(--text-muted);text-align:center;">"${query}" bo‘yicha natija topilmadi</div>`;
    box.classList.remove('hidden');
    return;
  }

  box.innerHTML = matches
    .map(
      (car) => `
    <button type="button" class="suggestion-item" data-suggest-id="${car.id}">
      <img src="${car.images.front}" alt="${car.name}" class="suggestion-thumb" onerror="handleCarImgError(this, '${car.name.replace(/'/g, '')}')" />
      <div class="suggestion-info">
        <div class="suggestion-name">${car.name}</div>
        <div class="suggestion-meta">${car.year}-yil • ${car.category} • ${car.transmission}</div>
      </div>
      <div class="suggestion-price">${formatPrice(car.price)}</div>
    </button>
  `
    )
    .join('');

  box.classList.remove('hidden');
  box.querySelectorAll('[data-suggest-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      box.classList.add('hidden');
      openCarDetailModal(Number(btn.dataset.suggestId));
    });
  });
}

function applyCategoryFilter(catName, shouldScroll = true) {
  state.filters.category = catName;
  renderMainCatalog();
  if (shouldScroll) scrollToSection('catalog');
}

function resetAllFilters() {
  state.filters = { search: '', category: 'all', sort: 'default', transmission: 'all' };
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';
  document.getElementById('searchClearBtn')?.classList.add('hidden');
  document.getElementById('searchSuggestions')?.classList.add('hidden');
  renderMainCatalog();
}

// -------------------- 14. DEALS COUNTDOWN TIMER --------------------
function startDealsTimer() {
  let secondsLeft = 11 * 3600 + 45 * 60 + 30;
  const hEl = document.getElementById('dealHours');
  const mEl = document.getElementById('dealMinutes');
  const sEl = document.getElementById('dealSeconds');
  if (!hEl || !mEl || !sEl) return;

  setInterval(() => {
    secondsLeft = secondsLeft > 0 ? secondsLeft - 1 : 12 * 3600;
    const h = Math.floor(secondsLeft / 3600);
    const m = Math.floor((secondsLeft % 3600) / 60);
    const s = secondsLeft % 60;
    hEl.textContent = String(h).padStart(2, '0');
    mEl.textContent = String(m).padStart(2, '0');
    sEl.textContent = String(s).padStart(2, '0');
  }, 1000);
}

// -------------------- 15. INITIALIZATION & GLOBAL EVENT DELEGATION --------------------
document.addEventListener('DOMContentLoaded', () => {
  refreshAllViews();
  startDealsTimer();

  // Global click delegation for dynamic car cards & filters
  document.body.addEventListener('click', (e) => {
    const detailTrigger = e.target.closest('[data-open-detail]');
    if (detailTrigger && !e.target.closest('[data-toggle-fav]')) {
      openCarDetailModal(Number(detailTrigger.dataset.openDetail));
      return;
    }

    const favBtn = e.target.closest('[data-toggle-fav]');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(Number(favBtn.dataset.toggleFav));
      return;
    }

    const addCartBtn = e.target.closest('[data-add-cart]');
    if (addCartBtn) {
      addToCart(Number(addCartBtn.dataset.addCart));
      return;
    }

    const catTrigger = e.target.closest('[data-filter-category]');
    if (catTrigger) {
      applyCategoryFilter(catTrigger.dataset.filterCategory, true);
      document.querySelector('.catalog-btn-wrap')?.classList.remove('open');
      document.getElementById('headerCatalogBtn')?.classList.remove('open');
      closeMobileDrawer();
      return;
    }

    const scrollTrigger = e.target.closest('[data-scroll-target]');
    if (scrollTrigger) {
      scrollToSection(scrollTrigger.dataset.scrollTarget);
      return;
    }

    const quickSection = e.target.closest('[data-quick-section]');
    if (quickSection) {
      if (quickSection.dataset.sort) {
        state.filters.sort = quickSection.dataset.sort;
        renderMainCatalog();
      }
      scrollToSection(quickSection.dataset.quickSection);
      return;
    }

    const clearChip = e.target.closest('[data-clear-filter]');
    if (clearChip) {
      const type = clearChip.dataset.clearFilter;
      if (type === 'search') {
        state.filters.search = '';
        const input = document.getElementById('searchInput');
        if (input) input.value = '';
      } else if (type === 'category') {
        state.filters.category = 'all';
      } else if (type === 'transmission') {
        state.filters.transmission = 'all';
      } else if (type === 'sort') {
        state.filters.sort = 'default';
      }
      renderMainCatalog();
      return;
    }

    const infoTrigger = e.target.closest('[data-info-modal]');
    if (infoTrigger) {
      e.preventDefault();
      openInfoModal(infoTrigger.dataset.infoModal);
      return;
    }

    const closeModalBtn = e.target.closest('[data-close-modal]');
    if (closeModalBtn) {
      closeModal(closeModalBtn.dataset.closeModal);
      return;
    }

    // Close modal when clicking backdrop
    if (e.target.classList.contains('modal-overlay')) {
      closeModal(e.target.id);
    }
  });

  // Catalog dropdown toggle
  const headerCatalogBtn = document.getElementById('headerCatalogBtn');
  const catalogWrap = document.querySelector('.catalog-btn-wrap');
  headerCatalogBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = catalogWrap.classList.toggle('open');
    headerCatalogBtn.classList.toggle('open', isOpen);
    headerCatalogBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.catalog-btn-wrap')) {
      catalogWrap?.classList.remove('open');
      headerCatalogBtn?.classList.remove('open');
    }
    if (!e.target.closest('#searchWrap')) {
      document.getElementById('searchSuggestions')?.classList.add('hidden');
    }
  });

  // Search form & input
  const searchInput = document.getElementById('searchInput');
  const searchForm = document.getElementById('searchForm');
  const searchClearBtn = document.getElementById('searchClearBtn');

  searchInput?.addEventListener('input', (e) => {
    state.filters.search = e.target.value;
    updateSearchSuggestions(e.target.value);
    renderMainCatalog();
  });

  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('searchSuggestions')?.classList.add('hidden');
    scrollToSection('catalog');
  });

  searchClearBtn?.addEventListener('click', () => {
    searchInput.value = '';
    state.filters.search = '';
    updateSearchSuggestions('');
    renderMainCatalog();
  });

  // Catalog toolbar pills & selects
  document.querySelectorAll('.cat-pill').forEach((pill) => {
    pill.addEventListener('click', () => applyCategoryFilter(pill.dataset.cat, false));
  });

  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    renderMainCatalog();
  });

  document.getElementById('transmissionFilter')?.addEventListener('change', (e) => {
    state.filters.transmission = e.target.value;
    renderMainCatalog();
  });

  document.getElementById('resetFiltersBtn')?.addEventListener('click', resetAllFilters);
  document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllFilters);

  document.getElementById('sortNewestQuickBtn')?.addEventListener('click', () => {
    state.filters.sort = 'year-desc';
    renderMainCatalog();
    scrollToSection('catalog');
  });

  // Hero buttons
  document.getElementById('heroBrowseBtn')?.addEventListener('click', () => scrollToSection('catalog'));
  document.getElementById('heroDealsBtn')?.addEventListener('click', () => scrollToSection('deals'));

  // Header action buttons (Cart, Favorites, Profile)
  document.getElementById('cartBtn')?.addEventListener('click', () => {
    renderCartModal();
    openModal('cartModal');
  });
  document.getElementById('favoritesBtn')?.addEventListener('click', () => {
    renderFavoritesModal();
    openModal('favoritesModal');
  });
  document.getElementById('profileBtn')?.addEventListener('click', () => {
    renderProfileModal();
    openModal('profileModal');
  });

  // Mobile drawer logic
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileOverlay = document.getElementById('mobileDrawerOverlay');
  const openMenuBtn = document.getElementById('mobileMenuOpenBtn');

  function openMobileDrawer() {
    mobileDrawer?.classList.add('open');
    mobileOverlay?.classList.add('open');
    openMenuBtn?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDrawer() {
    mobileDrawer?.classList.remove('open');
    mobileOverlay?.classList.remove('open');
    openMenuBtn?.setAttribute('aria-expanded', 'false');
    if (!document.querySelector('.modal-overlay.open')) {
      document.body.style.overflow = '';
    }
  }

  openMenuBtn?.addEventListener('click', openMobileDrawer);
  document.getElementById('mobileMenuCloseBtn')?.addEventListener('click', closeMobileDrawer);
  mobileOverlay?.addEventListener('click', closeMobileDrawer);

  document.querySelectorAll('[data-mobile-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileDrawer();
      scrollToSection(btn.dataset.mobileScroll);
    });
  });

  document.getElementById('mobileProfileBtn')?.addEventListener('click', () => {
    closeMobileDrawer();
    renderProfileModal();
    openModal('profileModal');
  });
  document.getElementById('mobileFavoritesBtn')?.addEventListener('click', () => {
    closeMobileDrawer();
    renderFavoritesModal();
    openModal('favoritesModal');
  });
  document.getElementById('mobileCartBtn')?.addEventListener('click', () => {
    closeMobileDrawer();
    renderCartModal();
    openModal('cartModal');
  });

  // Checkout submit
  document.getElementById('checkoutForm')?.addEventListener('submit', handleCheckoutSubmit);

  // Quick contact form
  document.getElementById('quickContactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const cName = document.getElementById('contactName').value.trim();
    const cPhone = document.getElementById('contactPhone').value.trim();
    if (cName.length < 2 || !validateUzPhone(cPhone)) {
      showToast('Iltimos, ismingiz va to‘g‘ri telefon raqamingizni kiriting!', 'danger');
      return;
    }
    e.target.reset();
    showToast(`Rahmat, ${cName}! Operatorimiz tez orada bog‘lanadi (Demo).`, 'success');
  });

  // Navbar active link highlighting & scroll-to-top button
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    scrollTopBtn?.classList.toggle('visible', window.scrollY > 450);
  });
  scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Escape key closes open modals or drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileDrawer();
    }
  });
});
