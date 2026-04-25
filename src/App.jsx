import { useState, useMemo } from "react";

// ── DATA ────────────────────────────────────────────────────────────────────

const IMG = (slug) => `https://gtplus.app/images/cars/${slug}.jpg`;

const GR3_CARS = [
  { id: 1,  make: "Alfa Romeo",    model: "4C Gr.3",                    drivetrain: "MR", img: IMG("alfa-romeo-4c-gr.3") },
  { id: 2,  make: "Aston Martin",  model: "V12 Vantage GT3 '12",        drivetrain: "FR", img: IMG("aston-martin-v12-vantage-gt3-12") },
  { id: 3,  make: "Audi",          model: "R8 LMS '15",                 drivetrain: "MR", img: IMG("audi-r8-lms-15") },
  { id: 4,  make: "BMW",           model: "M6 GT3 Endurance Model '16", drivetrain: "FR", img: IMG("bmw-m6-gt3-endurance-model-16") },
  { id: 5,  make: "BMW",           model: "M6 GT3 Sprint Model '16",    drivetrain: "FR", img: IMG("bmw-m6-gt3-sprint-model-16") },
  { id: 6,  make: "Bugatti",       model: "Vision Gran Turismo Gr.3",   drivetrain: "MR", img: IMG("bugatti-vgt") },
  { id: 7,  make: "Chevrolet",     model: "Corvette C7 Gr.3",           drivetrain: "FR", img: IMG("chevrolet-corvette-c7-gr.3") },
  { id: 8,  make: "Citroën",       model: "GT Race Car Gr.3",           drivetrain: "MR", img: IMG("gt-by-citroen-race-car-gr.3") },
  { id: 9,  make: "Dodge",         model: "Viper SRT GT3-R '15",        drivetrain: "FR", img: IMG("dodge-viper-srt-gt3-r-15") },
  { id: 10, make: "Ferrari",       model: "296 GT3 '23",                drivetrain: "MR", img: IMG("ferrari-296-gt3-23") },
  { id: 11, make: "Ferrari",       model: "458 Italia GT3 '13",         drivetrain: "MR", img: IMG("ferrari-458-italia-gt3-13") },
  { id: 12, make: "Ford",          model: "Mustang Gr.3",               drivetrain: "FR", img: IMG("ford-mustang-gr.3") },
  { id: 13, make: "Genesis",       model: "X Gran Berlinetta Gr.3",     drivetrain: "FR", img: IMG("genesis-x-gr3") },
  { id: 14, make: "Honda",         model: "NSX Gr.3",                   drivetrain: "MR", img: IMG("honda-nsx-gr.3") },
  { id: 15, make: "Honda",         model: "NSX GT500 '00",              drivetrain: "MR", img: IMG("honda-nsx-gt500-00") },
  { id: 16, make: "Hyundai",       model: "Genesis Gr.3",               drivetrain: "FR", img: IMG("hyundai-genesis-gr.3") },
  { id: 17, make: "Jaguar",        model: "F-Type Gr.3",                drivetrain: "FR", img: IMG("jaguar-f-type-gr.3") },
  { id: 18, make: "Lamborghini",   model: "Huracán GT3 '15",            drivetrain: "MR", img: IMG("lamborghini-huracan-gt3-15") },
  { id: 19, make: "Lexus",         model: "RC F GT3 '17",               drivetrain: "FR", img: IMG("lexus-rc-f-gt3-17") },
  { id: 20, make: "Mazda",         model: "Atenza Gr.3",                drivetrain: "FR", img: IMG("mazda-atenza-gr.3") },
  { id: 21, make: "McLaren",       model: "650S GT3 '15",               drivetrain: "MR", img: IMG("mclaren-650s-gt3-15") },
  { id: 22, make: "Mercedes-AMG",  model: "GT3 '20",                    drivetrain: "FR", img: IMG("mercedes-amg-gt3-20") },
  { id: 23, make: "Mercedes-Benz", model: "AMG GT3 (AMG-Team HTP) '16", drivetrain: "FR", img: IMG("mercedes-amg-gt3-16") },
  { id: 24, make: "Mitsubishi",    model: "Lancer Evolution Final Gr.3", drivetrain: "FR", img: IMG("mitsubishi-lancer-evolution-final-gr.3") },
  { id: 25, make: "Nissan",        model: "GT-R Nismo GT3 '18",         drivetrain: "FR", img: IMG("nissan-gt-r-nismo-gt3-18") },
  { id: 26, make: "Nissan",        model: "GT-R GT500 '99",             drivetrain: "FR", img: IMG("nissan-gt-r-gt500-99") },
  { id: 27, make: "Porsche",       model: "911 RSR (991) '17",          drivetrain: "RR", img: IMG("porsche-911-rsr-(991)-17") },
  { id: 28, make: "Porsche",       model: "911 GT3 R (992) '22",        drivetrain: "RR", img: IMG("porsche-911-gt3-r-(992)-22") },
  { id: 29, make: "Subaru",        model: "WRX Gr.3",                   drivetrain: "FR", img: IMG("subaru-wrx-gr.3") },
  { id: 30, make: "Toyota",        model: "GR Supra Racing Concept '18", drivetrain: "FR", img: IMG("toyota-gr-supra-racing-concept-18") },
  { id: 31, make: "Toyota",        model: "Supra GT500 '97",            drivetrain: "FR", img: IMG("toyota-supra-gt500-97") },
  { id: 32, make: "Volkswagen",    model: "Beetle Gr.3",                drivetrain: "FR", img: IMG("volkswagen-beetle-gr.3") },
];

const TRACKS = [
  // Americas
  { id: "autodromo_interlagos", name: "Autodromo Interlagos", region: "Americas", country: "Brazil", type: "Real", layouts: ["Full Course"] },
  { id: "blue_moon_bay", name: "Blue Moon Bay Speedway", region: "Americas", country: "USA", type: "Original", layouts: ["Infield A", "Infield B", "Oval"] },
  { id: "colorado_springs", name: "Colorado Springs", region: "Americas", country: "USA", type: "Original", layouts: ["Lake"] },
  { id: "daytona", name: "Daytona International Speedway", region: "Americas", country: "USA", type: "Real", layouts: ["Tri-Oval", "Road Course"] },
  { id: "fishermans_ranch", name: "Fishermans Ranch", region: "Americas", country: "USA", type: "Original", layouts: ["Full Course"] },
  { id: "laguna_seca", name: "Weathertech Raceway Laguna Seca", region: "Americas", country: "USA", type: "Real", layouts: ["Full Course"] },
  { id: "northern_isle", name: "Northern Isle Speedway", region: "Americas", country: "USA", type: "Original", layouts: ["Oval"] },
  { id: "road_atlanta", name: "Road Atlanta", region: "Americas", country: "USA", type: "Real", layouts: ["Full Course"] },
  { id: "willow_springs", name: "Willow Springs International Raceway", region: "Americas", country: "USA", type: "Real", layouts: ["Big Willow", "Streets of Willow Springs", "Horse Thief Mile"] },
  // Europe
  { id: "alsace", name: "Alsace", region: "Europe", country: "France", type: "Original", layouts: ["Village", "Village Reverse"] },
  { id: "brands_hatch", name: "Brands Hatch", region: "Europe", country: "UK", type: "Real", layouts: ["Grand Prix Circuit", "Indy Circuit"] },
  { id: "circuit_barcelona", name: "Circuit de Barcelona-Catalunya", region: "Europe", country: "Spain", type: "Real", layouts: ["Grand Prix Layout", "Grand Prix Layout No Chicane", "National Layout"] },
  { id: "circuit_gilles_villeneuve", name: "Circuit Gilles Villeneuve", region: "Europe", country: "Canada", type: "Real", layouts: ["Full Course"] },
  { id: "circuit_sainte_croix", name: "Circuit de Sainte-Croix", region: "Europe", country: "France", type: "Original", layouts: ["Layout A", "Layout B", "Layout C"] },
  { id: "deep_forest", name: "Deep Forest Raceway", region: "Europe", country: "Switzerland", type: "Original", layouts: ["Full Course", "Full Course Reverse"] },
  { id: "dragon_trail", name: "Dragon Trail", region: "Europe", country: "Croatia", type: "Original", layouts: ["Seaside", "Gardens", "Seaside Reverse", "Gardens Reverse"] },
  { id: "eiger_nordwand", name: "Eiger Nordwand", region: "Europe", country: "Switzerland", type: "Original", layouts: ["Short Course"] },
  { id: "goodwood", name: "Goodwood Motor Circuit", region: "Europe", country: "UK", type: "Real", layouts: ["Full Course"] },
  { id: "le_mans", name: "24 Heures du Mans", region: "Europe", country: "France", type: "Real", layouts: ["Full Course", "No Chicane"] },
  { id: "monza", name: "Autodromo Nazionale Monza", region: "Europe", country: "Italy", type: "Real", layouts: ["Full Course", "No Chicane"] },
  { id: "nurburgring_nordschleife", name: "Nürburgring Nordschleife", region: "Europe", country: "Germany", type: "Real", layouts: ["Nordschleife", "Nordschleife 24h", "24h Nürburgring Layout"] },
  { id: "nurburgring_gp", name: "Nürburgring Grand Prix Circuit", region: "Europe", country: "Germany", type: "Real", layouts: ["Grand Prix Layout", "GP Layout Short"] },
  { id: "red_bull_ring", name: "Red Bull Ring", region: "Europe", country: "Austria", type: "Real", layouts: ["Grand Prix Layout", "National Layout"] },
  { id: "spa_francorchamps", name: "Circuit de Spa-Francorchamps", region: "Europe", country: "Belgium", type: "Real", layouts: ["Full Course"] },
  { id: "sardegna_windmill", name: "Sardegna – Windmill", region: "Europe", country: "Italy", type: "Original", layouts: ["Road Track A", "Road Track B", "Road Track C"] },
  // Asia / Oceania
  { id: "autopolis", name: "Autopolis International Racing Course", region: "Asia / Oceania", country: "Japan", type: "Real", layouts: ["Full Course", "Shortcut Course"] },
  { id: "fuji", name: "Fuji International Speedway", region: "Asia / Oceania", country: "Japan", type: "Real", layouts: ["Full Course", "Short Course"] },
  { id: "gr_yaris_challenge", name: "Grand Valley", region: "Asia / Oceania", country: "Japan", type: "Original", layouts: ["Full Course", "Full Course Reverse", "East Section"] },
  { id: "high_speed_ring", name: "High Speed Ring", region: "Asia / Oceania", country: "Japan", type: "Original", layouts: ["Full Course", "Full Course Reverse", "Short Course"] },
  { id: "kyoto_driving", name: "Kyoto Driving Park", region: "Asia / Oceania", country: "Japan", type: "Original", layouts: ["Yamagiwa", "Miyabi", "Yamagiwa+Miyabi"] },
  { id: "lake_louise", name: "Lake Louise", region: "Asia / Oceania", country: "Canada", type: "Original", layouts: ["Lakeside", "Forest", "Forest Reverse"] },
  { id: "maggiore", name: "Autodrome Lago Maggiore", region: "Asia / Oceania", country: "Italy", type: "Original", layouts: ["Full Course", "Centre", "East End", "West End", "East", "West"] },
  { id: "mount_panorama", name: "Mount Panorama Motor Racing Circuit", region: "Asia / Oceania", country: "Australia", type: "Real", layouts: ["Full Course"] },
  { id: "suzuka", name: "Suzuka Circuit", region: "Asia / Oceania", country: "Japan", type: "Real", layouts: ["Full Course", "East Course"] },
  { id: "tokyo_expressway", name: "Tokyo Expressway", region: "Asia / Oceania", country: "Japan", type: "Original", layouts: ["South Inner Loop", "South Outer Loop", "Central Inner Loop", "Central Outer Loop", "East Inner Loop", "East Outer Loop"] },
  { id: "trial_mountain", name: "Trial Mountain Circuit", region: "Asia / Oceania", country: "Japan", type: "Original", layouts: ["Full Course", "Full Course Reverse"] },
  { id: "tsukuba", name: "Tsukuba Circuit", region: "Asia / Oceania", country: "Japan", type: "Real", layouts: ["Full Course"] },
  { id: "yas_marina", name: "Yas Marina Circuit", region: "Asia / Oceania", country: "UAE", type: "Real", layouts: ["Full Course", "North Course", "West Course"] },
];

const SESSION_TYPES = ["Qualifying", "Sprint Race", "Endurance Race", "Time Trial", "Daily Race", "Championship"];

// ── PLACEHOLDER SETTINGS ─────────────────────────────────────────────────────
// In a real deployment these would be populated with real tuning data.
// For now we generate plausible placeholder settings based on car drivetrain
// and track/session characteristics so the UI is fully functional.

// ── TRACK PROFILES ──────────────────────────────────────────────────────────
// Each track has a "character" that drives setup decisions across all parameters.
// speed:    0=slow/twisty  10=high-speed/low-drag
// bumpy:    0=smooth       10=rough/bumpy
// corners:  0=open/fast    10=tight/technical
// braking:  0=light/short  10=heavy/long
// topSpeed: km/h target for transmission tuning

const TRACK_PROFILES = {
  // Americas
  autodromo_interlagos:    { speed: 6, bumpy: 5, corners: 6, braking: 7, topSpeed: 295 },
  blue_moon_bay:           { speed: 9, bumpy: 2, corners: 2, braking: 3, topSpeed: 330 },
  colorado_springs:        { speed: 4, bumpy: 7, corners: 7, braking: 5, topSpeed: 250 },
  daytona:                 { speed: 10, bumpy: 2, corners: 1, braking: 2, topSpeed: 340 },
  fishermans_ranch:        { speed: 3, bumpy: 9, corners: 8, braking: 5, topSpeed: 230 },
  laguna_seca:             { speed: 6, bumpy: 4, corners: 7, braking: 8, topSpeed: 280 },
  northern_isle:           { speed: 10, bumpy: 2, corners: 1, braking: 2, topSpeed: 330 },
  road_atlanta:            { speed: 7, bumpy: 4, corners: 6, braking: 8, topSpeed: 300 },
  willow_springs:          { speed: 7, bumpy: 5, corners: 5, braking: 6, topSpeed: 290 },
  // Europe
  alsace:                  { speed: 4, bumpy: 5, corners: 8, braking: 6, topSpeed: 255 },
  brands_hatch:            { speed: 6, bumpy: 4, corners: 7, braking: 7, topSpeed: 280 },
  circuit_barcelona:       { speed: 6, bumpy: 3, corners: 6, braking: 7, topSpeed: 295 },
  circuit_gilles_villeneuve:{ speed: 6, bumpy: 4, corners: 6, braking: 8, topSpeed: 305 },
  circuit_sainte_croix:    { speed: 5, bumpy: 3, corners: 7, braking: 6, topSpeed: 270 },
  deep_forest:             { speed: 5, bumpy: 4, corners: 7, braking: 6, topSpeed: 270 },
  dragon_trail:            { speed: 6, bumpy: 3, corners: 6, braking: 6, topSpeed: 280 },
  eiger_nordwand:          { speed: 3, bumpy: 7, corners: 8, braking: 5, topSpeed: 230 },
  goodwood:                { speed: 5, bumpy: 5, corners: 6, braking: 5, topSpeed: 255 },
  le_mans:                 { speed: 9, bumpy: 3, corners: 3, braking: 6, topSpeed: 330 },
  monza:                   { speed: 9, bumpy: 4, corners: 3, braking: 8, topSpeed: 325 },
  nurburgring_nordschleife:{ speed: 6, bumpy: 8, corners: 8, braking: 7, topSpeed: 295 },
  nurburgring_gp:          { speed: 6, bumpy: 4, corners: 7, braking: 7, topSpeed: 290 },
  red_bull_ring:           { speed: 7, bumpy: 3, corners: 5, braking: 8, topSpeed: 305 },
  spa_francorchamps:       { speed: 8, bumpy: 4, corners: 5, braking: 8, topSpeed: 315 },
  sardegna_windmill:       { speed: 5, bumpy: 5, corners: 7, braking: 6, topSpeed: 270 },
  // Asia / Oceania
  autopolis:               { speed: 5, bumpy: 4, corners: 7, braking: 6, topSpeed: 270 },
  fuji:                    { speed: 7, bumpy: 3, corners: 5, braking: 7, topSpeed: 305 },
  gr_yaris_challenge:      { speed: 5, bumpy: 4, corners: 6, braking: 6, topSpeed: 270 },
  high_speed_ring:         { speed: 8, bumpy: 3, corners: 4, braking: 5, topSpeed: 315 },
  kyoto_driving:           { speed: 5, bumpy: 3, corners: 7, braking: 6, topSpeed: 265 },
  lake_louise:             { speed: 4, bumpy: 6, corners: 7, braking: 5, topSpeed: 255 },
  maggiore:                { speed: 5, bumpy: 3, corners: 7, braking: 6, topSpeed: 265 },
  mount_panorama:          { speed: 6, bumpy: 5, corners: 7, braking: 9, topSpeed: 290 },
  suzuka:                  { speed: 7, bumpy: 3, corners: 7, braking: 7, topSpeed: 300 },
  tokyo_expressway:        { speed: 7, bumpy: 4, corners: 5, braking: 7, topSpeed: 300 },
  trial_mountain:          { speed: 5, bumpy: 5, corners: 7, braking: 6, topSpeed: 265 },
  tsukuba:                 { speed: 4, bumpy: 4, corners: 8, braking: 7, topSpeed: 245 },
  yas_marina:              { speed: 7, bumpy: 2, corners: 5, braking: 8, topSpeed: 310 },
};

// ── CAR PROFILES ─────────────────────────────────────────────────────────────
// Per-car base tuning tendencies. These drive the offsets applied on top of
// drivetrain defaults, representing each car's real-world GT3 characteristics.

const CAR_PROFILES = {
  // id: { springF, springR, arbF, arbR, camberF, camberR, toeR, lsdInit, lsdAccel, lsdDecel, bbFront }
  1:  { springF: 9.0,  springR: 10.0, arbF: 4, arbR: 3, camberF: -2.5, camberR: -1.5, toeR: 0.16, lsdInit: 13, lsdAccel: 32, lsdDecel: 22, bbFront: 56 }, // Alfa 4C MR
  2:  { springF: 8.0,  springR: 9.0,  arbF: 3, arbR: 4, camberF: -2.8, camberR: -2.0, toeR: 0.10, lsdInit: 10, lsdAccel: 24, lsdDecel: 17, bbFront: 52 }, // Aston V12 FR
  3:  { springF: 9.5,  springR: 10.5, arbF: 5, arbR: 4, camberF: -2.3, camberR: -1.5, toeR: 0.14, lsdInit: 14, lsdAccel: 33, lsdDecel: 23, bbFront: 55 }, // Audi R8 MR
  4:  { springF: 8.5,  springR: 9.5,  arbF: 3, arbR: 5, camberF: -2.7, camberR: -2.1, toeR: 0.09, lsdInit: 11, lsdAccel: 26, lsdDecel: 18, bbFront: 53 }, // BMW M6 End FR
  5:  { springF: 8.5,  springR: 9.5,  arbF: 3, arbR: 5, camberF: -2.6, camberR: -2.0, toeR: 0.10, lsdInit: 11, lsdAccel: 27, lsdDecel: 18, bbFront: 53 }, // BMW M6 Sprint FR
  6:  { springF: 10.0, springR: 11.0, arbF: 5, arbR: 3, camberF: -2.2, camberR: -1.4, toeR: 0.18, lsdInit: 14, lsdAccel: 35, lsdDecel: 24, bbFront: 57 }, // Bugatti VGT MR
  7:  { springF: 8.0,  springR: 8.5,  arbF: 3, arbR: 4, camberF: -2.9, camberR: -2.2, toeR: 0.08, lsdInit: 10, lsdAccel: 23, lsdDecel: 16, bbFront: 51 }, // Corvette C7 FR
  8:  { springF: 9.0,  springR: 10.0, arbF: 4, arbR: 3, camberF: -2.4, camberR: -1.6, toeR: 0.15, lsdInit: 12, lsdAccel: 30, lsdDecel: 21, bbFront: 55 }, // Citroen MR
  9:  { springF: 7.5,  springR: 8.0,  arbF: 2, arbR: 4, camberF: -3.0, camberR: -2.3, toeR: 0.07, lsdInit: 9,  lsdAccel: 22, lsdDecel: 15, bbFront: 51 }, // Viper FR
  10: { springF: 10.0, springR: 11.5, arbF: 5, arbR: 4, camberF: -2.2, camberR: -1.4, toeR: 0.17, lsdInit: 14, lsdAccel: 34, lsdDecel: 23, bbFront: 56 }, // Ferrari 296 MR
  11: { springF: 9.5,  springR: 10.5, arbF: 4, arbR: 3, camberF: -2.4, camberR: -1.5, toeR: 0.16, lsdInit: 13, lsdAccel: 31, lsdDecel: 21, bbFront: 55 }, // Ferrari 458 MR
  12: { springF: 8.0,  springR: 9.0,  arbF: 3, arbR: 4, camberF: -2.7, camberR: -2.0, toeR: 0.09, lsdInit: 10, lsdAccel: 25, lsdDecel: 17, bbFront: 52 }, // Mustang FR
  13: { springF: 8.5,  springR: 9.5,  arbF: 3, arbR: 4, camberF: -2.6, camberR: -1.9, toeR: 0.10, lsdInit: 11, lsdAccel: 26, lsdDecel: 18, bbFront: 52 }, // Genesis FR
  14: { springF: 9.5,  springR: 10.5, arbF: 4, arbR: 3, camberF: -2.3, camberR: -1.5, toeR: 0.16, lsdInit: 13, lsdAccel: 31, lsdDecel: 21, bbFront: 55 }, // NSX Gr3 MR
  15: { springF: 9.0,  springR: 10.0, arbF: 4, arbR: 3, camberF: -2.5, camberR: -1.7, toeR: 0.14, lsdInit: 12, lsdAccel: 29, lsdDecel: 20, bbFront: 54 }, // NSX GT500 MR
  16: { springF: 8.0,  springR: 9.0,  arbF: 3, arbR: 4, camberF: -2.8, camberR: -2.1, toeR: 0.09, lsdInit: 10, lsdAccel: 24, lsdDecel: 16, bbFront: 52 }, // Genesis Gr3 FR
  17: { springF: 8.5,  springR: 9.5,  arbF: 3, arbR: 4, camberF: -2.7, camberR: -2.0, toeR: 0.10, lsdInit: 11, lsdAccel: 26, lsdDecel: 18, bbFront: 53 }, // Jaguar FR
  18: { springF: 10.0, springR: 11.0, arbF: 5, arbR: 4, camberF: -2.2, camberR: -1.4, toeR: 0.17, lsdInit: 14, lsdAccel: 33, lsdDecel: 22, bbFront: 56 }, // Huracan MR
  19: { springF: 8.5,  springR: 9.5,  arbF: 3, arbR: 4, camberF: -2.6, camberR: -1.9, toeR: 0.10, lsdInit: 11, lsdAccel: 26, lsdDecel: 18, bbFront: 53 }, // Lexus RC F FR
  20: { springF: 8.0,  springR: 9.0,  arbF: 3, arbR: 4, camberF: -2.8, camberR: -2.1, toeR: 0.09, lsdInit: 10, lsdAccel: 24, lsdDecel: 16, bbFront: 52 }, // Mazda FR
  21: { springF: 10.5, springR: 11.5, arbF: 5, arbR: 4, camberF: -2.1, camberR: -1.3, toeR: 0.18, lsdInit: 15, lsdAccel: 35, lsdDecel: 24, bbFront: 57 }, // McLaren 650S MR
  22: { springF: 8.5,  springR: 9.5,  arbF: 3, arbR: 5, camberF: -2.6, camberR: -2.0, toeR: 0.09, lsdInit: 11, lsdAccel: 27, lsdDecel: 19, bbFront: 53 }, // AMG GT3 FR
  23: { springF: 8.5,  springR: 9.5,  arbF: 3, arbR: 5, camberF: -2.6, camberR: -2.0, toeR: 0.09, lsdInit: 11, lsdAccel: 27, lsdDecel: 19, bbFront: 53 }, // MB AMG HTP FR
  24: { springF: 8.0,  springR: 9.0,  arbF: 3, arbR: 4, camberF: -2.7, camberR: -2.0, toeR: 0.10, lsdInit: 10, lsdAccel: 25, lsdDecel: 17, bbFront: 52 }, // Lancer FR
  25: { springF: 8.5,  springR: 9.5,  arbF: 3, arbR: 5, camberF: -2.6, camberR: -1.9, toeR: 0.10, lsdInit: 11, lsdAccel: 27, lsdDecel: 19, bbFront: 53 }, // GT-R Nismo FR
  26: { springF: 8.0,  springR: 9.0,  arbF: 3, arbR: 4, camberF: -2.7, camberR: -2.0, toeR: 0.09, lsdInit: 10, lsdAccel: 24, lsdDecel: 16, bbFront: 52 }, // GT-R GT500 FR
  27: { springF: 9.5,  springR: 8.5,  arbF: 4, arbR: 3, camberF: -2.4, camberR: -2.2, toeR: 0.20, lsdInit: 13, lsdAccel: 28, lsdDecel: 22, bbFront: 50 }, // 911 RSR RR
  28: { springF: 9.5,  springR: 8.5,  arbF: 4, arbR: 3, camberF: -2.3, camberR: -2.1, toeR: 0.22, lsdInit: 12, lsdAccel: 27, lsdDecel: 21, bbFront: 50 }, // 911 GT3 R RR
  29: { springF: 8.0,  springR: 9.0,  arbF: 3, arbR: 4, camberF: -2.8, camberR: -2.1, toeR: 0.09, lsdInit: 10, lsdAccel: 24, lsdDecel: 16, bbFront: 52 }, // Subaru FR
  30: { springF: 8.5,  springR: 9.5,  arbF: 3, arbR: 4, camberF: -2.6, camberR: -1.9, toeR: 0.10, lsdInit: 11, lsdAccel: 26, lsdDecel: 18, bbFront: 53 }, // GR Supra FR
  31: { springF: 8.0,  springR: 9.0,  arbF: 3, arbR: 4, camberF: -2.7, camberR: -2.0, toeR: 0.09, lsdInit: 10, lsdAccel: 25, lsdDecel: 17, bbFront: 52 }, // Supra GT500 FR
  32: { springF: 8.0,  springR: 9.0,  arbF: 3, arbR: 4, camberF: -2.8, camberR: -2.1, toeR: 0.08, lsdInit: 10, lsdAccel: 24, lsdDecel: 15, bbFront: 51 }, // VW Beetle FR
};

function generateSettings(car, track, session) {
  if (!car || !track || !session) return null;

  const isMR = car.drivetrain === "MR";
  const isRR = car.drivetrain === "RR";

  // Session classification — these drive large deltas across the whole setup
  const isQual      = session === "Qualifying" || session === "Time Trial";
  const isSprint    = session === "Sprint Race";
  const isEndurance = session === "Endurance Race";
  const isDaily     = session === "Daily Race";
  const isChamp     = session === "Championship";

  const tp = TRACK_PROFILES[track.id] || { speed: 5, bumpy: 5, corners: 5, braking: 5, topSpeed: 280 };
  const cp = CAR_PROFILES[car.id] || {
    springF: isMR ? 9.5 : 8.5, springR: isMR ? 10.5 : 9.5,
    arbF: isMR ? 4 : 3, arbR: isMR ? 3 : 4,
    camberF: -2.5, camberR: isMR ? -1.5 : -2.0, toeR: isMR ? 0.15 : 0.10,
    lsdInit: isMR ? 12 : 10, lsdAccel: isMR ? 30 : 25, lsdDecel: isMR ? 20 : 18,
    bbFront: isMR ? 55 : isRR ? 50 : 52,
  };

  // ── SESSION MODIFIER MATRIX ───────────────────────────────────────────────
  // Every session gets its own named delta block. These are applied on top of
  // the car+track base values so the diff is always clearly visible.
  //
  //   Qualifying / Time Trial  → max attack, lowest weight on the car (fuel),
  //                              stiff setup for aero platform, soft tyres.
  //   Sprint Race              → slight softening vs qual, race rubber, pad step up.
  //   Daily Race               → hard compound, conservative bias, tyre-saving.
  //   Championship             → balanced attack, medium rubber, optimised for race pace.
  //   Endurance Race           → significant softening, tyre conservation, longer gearing,
  //                              softer brakes, higher pressures to handle heat.

  const SESSION = {
    // [springMod, rhMod, dampCompMod, dampExtMod, arbMod, camberMod, toeMod,
    //  bbMod, padType, compound, pressMod, lsdAccelMod, lsdDecelMod, topSpeedMod, fdMod]
    qual:      { spring: +0.8,  rh: -3, dampC: +1, dampE: -1, arb: +1,  camber: -0.3, toe: -0.02, bb: +2,  pad: 1, compound: "Racing Soft",   press: -2, lsdA: +5,  lsdD: +3,  ts: +10, fd: -0.08 },
    sprint:    { spring: +0.3,  rh: -1, dampC: 0,  dampE: 0,  arb: 0,   camber: -0.1, toe: 0,     bb: +1,  pad: 2, compound: "Racing Soft",   press: 0,  lsdA: +2,  lsdD: +1,  ts: +5,  fd: -0.04 },
    daily:     { spring: -0.2,  rh: +1, dampC: -1, dampE: +1, arb: -1,  camber: +0.1, toe: +0.01, bb: -1,  pad: 2, compound: "Racing Hard",   press: +2, lsdA: -3,  lsdD: -3,  ts: -5,  fd: +0.04 },
    champ:     { spring: 0,     rh: 0,  dampC: 0,  dampE: 0,  arb: 0,   camber: 0,    toe: 0,     bb: 0,   pad: 2, compound: "Racing Medium", press: 0,  lsdA: 0,   lsdD: 0,   ts: 0,   fd: 0     },
    endurance: { spring: -0.8,  rh: +3, dampC: -2, dampE: +2, arb: -2,  camber: +0.3, toe: +0.02, bb: -2,  pad: 3, compound: "Racing Medium", press: +4, lsdA: -8,  lsdD: -6,  ts: -15, fd: +0.10 },
  };

  const sm = isQual ? SESSION.qual
    : isSprint    ? SESSION.sprint
    : isDaily     ? SESSION.daily
    : isEndurance ? SESSION.endurance
    : SESSION.champ;

  // ── AERODYNAMICS ─────────────────────────────────────────────────────────
  const dfBase     = isMR ? 7 : isRR ? 6 : 5;
  const dfSpeedMod = -Math.round(tp.speed / 3.5);
  const dfSessMod  = isQual ? -1 : isEndurance ? +1 : 0;
  const frontDF    = Math.min(10, Math.max(1, dfBase + dfSpeedMod + dfSessMod));
  const rearDF     = Math.min(10, Math.max(2, frontDF + (isMR ? 2 : 1)));

  // ── SUSPENSION ────────────────────────────────────────────────────────────
  const bumpSoftener    = tp.bumpy * 0.07;
  const cornerStiffener = tp.corners * 0.04;
  const springF = parseFloat((cp.springF - bumpSoftener + cornerStiffener * 0.5 + sm.spring).toFixed(1));
  const springR = parseFloat((cp.springR - bumpSoftener + cornerStiffener * 0.5 + sm.spring).toFixed(1));

  const rhBase  = isMR ? 65 : 70;
  const rhTrack = tp.corners >= 7 ? -3 : tp.speed >= 8 ? +3 : 0;
  const frontRH = rhBase + rhTrack + sm.rh;
  const rearRH  = frontRH + (isMR ? 10 : 8);

  const dampCompBase = Math.round(3 + tp.speed / 4);
  const dampExtBase  = Math.round(4 + tp.bumpy / 4);
  const dampComp     = Math.min(8, Math.max(1, dampCompBase + sm.dampC));
  const dampExt      = Math.min(8, Math.max(1, dampExtBase  + sm.dampE));

  const arbTrackMod = tp.bumpy >= 7 ? -1 : tp.speed >= 8 ? +1 : 0;
  const arbF = Math.min(7, Math.max(1, cp.arbF + arbTrackMod + sm.arb));
  const arbR = Math.min(7, Math.max(1, cp.arbR + arbTrackMod + sm.arb));

  const camberTrackMod = tp.corners >= 7 ? -0.2 : 0;
  const camberF = parseFloat((cp.camberF + camberTrackMod + sm.camber).toFixed(1));
  const camberR = parseFloat((cp.camberR + camberTrackMod + sm.camber).toFixed(1));
  const toeR    = parseFloat(Math.max(0, cp.toeR + sm.toe).toFixed(2));

  // ── TRANSMISSION ─────────────────────────────────────────────────────────
  const topSpeed   = tp.topSpeed + sm.ts;
  const fdBase     = isRR ? 3.85 : isMR ? 3.70 : 3.65;
  const fdTrackMod = (tp.speed - 5) * -0.04;
  const finalDrive = parseFloat((fdBase + fdTrackMod + sm.fd).toFixed(2));

  const gearScale = topSpeed / 300;
  const gears = [
    parseFloat((2.68 * (1 + (1 - gearScale) * 0.10)).toFixed(2)),
    parseFloat((1.89 * (1 + (1 - gearScale) * 0.08)).toFixed(2)),
    parseFloat((1.47 * (1 + (1 - gearScale) * 0.06)).toFixed(2)),
    parseFloat((1.20 * (1 + (1 - gearScale) * 0.04)).toFixed(2)),
    parseFloat((1.02 * (1 + (1 - gearScale) * 0.03)).toFixed(2)),
    parseFloat((0.88 * (1 + (1 - gearScale) * 0.02)).toFixed(2)),
  ];

  // ── BRAKES ───────────────────────────────────────────────────────────────
  const bbTrackMod = Math.round((tp.braking - 5) * 0.4);
  const bbFront    = Math.min(62, Math.max(46, cp.bbFront + bbTrackMod + sm.bb));

  // ── TYRES ─────────────────────────────────────────────────────────────────
  const pBase      = isMR ? 198 : 196;
  const pTrackMod  = Math.round((tp.speed - tp.bumpy) * 0.4);
  const pressureF  = pBase + pTrackMod + sm.press;
  const pressureR  = pressureF + (isMR ? 4 : 2);

  // ── LSD ───────────────────────────────────────────────────────────────────
  const lsdCornerMod = Math.round((tp.corners - 5) * 0.6);
  const lsdAccel     = Math.min(60, Math.max(10, cp.lsdAccel + lsdCornerMod + sm.lsdA));
  const lsdDecel     = Math.min(50, Math.max(5,  cp.lsdDecel                + sm.lsdD));

  // ── NOTES ─────────────────────────────────────────────────────────────────
  const notes = [];
  if (isQual)      notes.push("Qualifying / TT: stiff springs and ARB maximise aero platform. Soft tyres and aggressive brake bias for absolute lap time.");
  if (isSprint)    notes.push("Sprint Race: slight softening from qualifying — enough grip for race starts without sacrificing peak pace.");
  if (isDaily)     notes.push("Daily Race: hard compound fitted. Setup softened to protect tyre life — avoid wheel spin and kerb abuse.");
  if (isChamp)     notes.push("Championship: balanced race setup on medium compound. Optimised for consistent lap times over a full race distance.");
  if (isEndurance) notes.push("Endurance: setup significantly softened to reduce tyre degradation. Higher pressures, longer gearing, and reduced LSD sensitivity for tyre-saving.");
  if (isMR)        notes.push("MR layout: check rear toe carefully — small changes dramatically affect rotation under braking.");
  if (isRR)        notes.push("RR layout: progressive throttle is critical. Brake bias set neutral — avoid trailing brake into fast corners.");
  if (tp.bumpy >= 7)  notes.push("Bumpy surface: springs and ARB softened for mechanical grip. Expect the car to feel planted over crests.");
  if (tp.speed >= 8)  notes.push("High-speed circuit: low-drag aero and tightened gearing. Stability at the top of 7th gear is the priority.");
  if (tp.corners >= 7) notes.push("Technical layout: lower ride height and more negative camber. Load the front aggressively into hairpins.");
  if (tp.braking >= 8) notes.push("Heavy braking zones: bias shifted forward. Trail brake progressively — a locked front here costs 2–3 tenths.");

  return {
    aerodynamics: { front_downforce: frontDF, rear_downforce: rearDF },
    suspension: {
      front_ride_height: frontRH,
      rear_ride_height: rearRH,
      front_spring_rate: springF,
      rear_spring_rate: springR,
      front_damper_compression: dampComp,
      rear_damper_compression: Math.min(8, Math.max(1, dampComp + (isMR ? 1 : 0))),
      front_damper_extension: dampExt,
      rear_damper_extension: dampExt,
      front_anti_roll_bar: arbF,
      rear_anti_roll_bar: arbR,
      front_camber: camberF,
      rear_camber: camberR,
      front_toe: parseFloat((0.05 + sm.toe * 0.5).toFixed(2)),
      rear_toe: toeR,
    },
    transmission: {
      top_speed: topSpeed,
      final_drive: finalDrive,
      gear_1: gears[0], gear_2: gears[1], gear_3: gears[2],
      gear_4: gears[3], gear_5: gears[4], gear_6: gears[5],
    },
    brakes: {
      brake_balance: `${bbFront}:${100 - bbFront}`,
      front_brake_pad: sm.pad,
      rear_brake_pad: sm.pad,
    },
    tyres: {
      compound: sm.compound,
      front_pressure: pressureF,
      rear_pressure: pressureR,
    },
    lsd: { initial_torque: cp.lsdInit, acceleration_sensitivity: lsdAccel, deceleration_sensitivity: lsdDecel },
    notes,
  };
}

// ── COMPONENTS ───────────────────────────────────────────────────────────────

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Rajdhani:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gt-red: #D0021B;
    --gt-red-bright: #FF1E3C;
    --gt-red-dim: #8B0012;
    --gt-blue: #0066CC;
    --gt-blue-bright: #1A8FFF;
    --gt-blue-dim: #003E7A;
    --gt-gold: #C8A84B;
    --gt-bg: #080B0F;
    --gt-surface: #0E1318;
    --gt-surface-2: #141B22;
    --gt-surface-3: #1C2630;
    --gt-border: #1E2D3D;
    --gt-border-accent: #2A3F54;
    --gt-text: #E8EDF2;
    --gt-text-dim: #7A909E;
    --gt-text-muted: #3D5066;
  }

  html, body, #root { height: 100%; }

  body {
    background: var(--gt-bg);
    color: var(--gt-text);
    font-family: 'Rajdhani', sans-serif;
    font-size: 16px;
    line-height: 1.5;
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* Scanline overlay */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0,0,0,0.04) 2px,
      rgba(0,0,0,0.04) 4px
    );
    pointer-events: none;
    z-index: 9999;
  }

  .app {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px 80px;
    min-height: 100vh;
  }

  /* HEADER */
  .header {
    position: relative;
    padding: 32px 0 24px;
    text-align: center;
    border-bottom: 1px solid var(--gt-border);
    margin-bottom: 40px;
    overflow: hidden;
  }

  .header::before {
    content: '';
    position: absolute;
    bottom: 0; left: 50%;
    transform: translateX(-50%);
    width: 60%;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--gt-red), var(--gt-blue-bright), transparent);
  }

  .header-eyebrow {
    font-family: 'Rajdhani', sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--gt-text-dim);
    margin-bottom: 8px;
  }

  .header-title {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(24px, 5vw, 48px);
    font-weight: 900;
    line-height: 1;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    background: linear-gradient(135deg, #fff 0%, var(--gt-red-bright) 50%, var(--gt-blue-bright) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .header-sub {
    margin-top: 10px;
    font-size: 13px;
    color: var(--gt-text-dim);
    letter-spacing: 0.1em;
  }

  /* STEP WIZARD */
  .wizard {
    display: flex;
    align-items: center;
    gap: 0;
    margin-bottom: 40px;
    background: var(--gt-surface);
    border: 1px solid var(--gt-border);
    border-radius: 4px;
    overflow: hidden;
  }

  .wizard-step {
    flex: 1;
    padding: 14px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: 'Orbitron', sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gt-text-muted);
    border-right: 1px solid var(--gt-border);
    transition: all 0.2s;
    position: relative;
  }

  .wizard-step:last-child { border-right: none; }

  .wizard-step.active {
    color: var(--gt-text);
    background: linear-gradient(135deg, rgba(208,2,27,0.12), rgba(0,102,204,0.06));
  }

  .wizard-step.active::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--gt-red), var(--gt-blue-bright));
  }

  .wizard-step.done {
    color: var(--gt-gold);
  }

  .wizard-num {
    width: 22px; height: 22px;
    border-radius: 50%;
    border: 1px solid currentColor;
    display: flex; align-items: center; justify-content: center;
    font-size: 9px;
    flex-shrink: 0;
  }

  .wizard-step.done .wizard-num {
    background: var(--gt-gold);
    color: var(--gt-bg);
    border-color: var(--gt-gold);
  }

  .wizard-step.active .wizard-num {
    border-color: var(--gt-red-bright);
    color: var(--gt-red-bright);
  }

  /* SECTION */
  .section {
    margin-bottom: 36px;
  }

  .section-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
  }

  .section-label {
    font-family: 'Orbitron', sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gt-red-bright);
  }

  .section-divider {
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, var(--gt-border-accent), transparent);
  }

  /* SEARCH */
  .search-wrap {
    position: relative;
    margin-bottom: 16px;
  }

  .search-icon {
    position: absolute;
    left: 14px; top: 50%;
    transform: translateY(-50%);
    color: var(--gt-text-muted);
    font-size: 14px;
    pointer-events: none;
  }

  .search-input {
    width: 100%;
    background: var(--gt-surface);
    border: 1px solid var(--gt-border);
    border-radius: 3px;
    padding: 11px 14px 11px 40px;
    color: var(--gt-text);
    font-family: 'Rajdhani', sans-serif;
    font-size: 15px;
    letter-spacing: 0.05em;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .search-input:focus {
    border-color: var(--gt-blue-bright);
    box-shadow: 0 0 0 2px rgba(26,143,255,0.15);
  }

  .search-input::placeholder { color: var(--gt-text-muted); }

  /* CAR GRID */
  .car-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 5px;
  }

  @media (min-width: 600px) {
    .car-grid {
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 8px;
    }
  }

  /* Mobile card text scaling */
  @media (max-width: 599px) {
    .car-info {
      padding: 6px 7px 7px;
    }
    .car-make {
      font-size: 7px;
      letter-spacing: 0.08em;
      margin-bottom: 1px;
    }
    .car-model {
      font-size: 9px;
      line-height: 1.2;
    }
    .car-badge {
      font-size: 7px;
      padding: 1px 4px;
      margin-top: 4px;
      letter-spacing: 0.05em;
    }
    .car-img-fallback {
      font-size: 18px;
    }
  }

  .car-card {
    background: var(--gt-surface);
    border: 1px solid var(--gt-border);
    border-radius: 4px;
    padding: 0;
    cursor: pointer;
    transition: all 0.15s;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .car-card::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    background: transparent;
    transition: background 0.15s;
    z-index: 2;
  }

  .car-card:hover {
    border-color: var(--gt-border-accent);
    background: var(--gt-surface-2);
    transform: translateY(-1px);
  }

  .car-card:hover::before { background: var(--gt-blue-bright); }

  .car-card.selected {
    border-color: var(--gt-red);
    background: rgba(208,2,27,0.06);
  }

  .car-card.selected::before { background: var(--gt-red-bright); }

  /* Car image container */
  .car-img-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 7;
    background: linear-gradient(135deg, #0a1018 0%, #111820 100%);
    overflow: hidden;
    flex-shrink: 0;
  }

  .car-img-wrap::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, transparent 40%, rgba(8,11,15,0.7) 100%);
    pointer-events: none;
  }

  .car-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
    transition: transform 0.3s ease, opacity 0.2s;
    opacity: 0.92;
  }

  .car-card:hover .car-img { transform: scale(1.04); opacity: 1; }
  .car-card.selected .car-img { opacity: 1; }

  /* Fallback silhouette shown when image fails */
  .car-img-fallback {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    color: var(--gt-text-muted);
    background: linear-gradient(135deg, #0d1520, #111c28);
  }

  .car-info {
    padding: 10px 14px 10px;
  }

  .car-make {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--gt-text-dim);
    margin-bottom: 2px;
  }

  .car-model {
    font-size: 13px;
    font-weight: 600;
    color: var(--gt-text);
    line-height: 1.2;
  }

  .car-badge {
    display: inline-flex;
    align-items: center;
    margin-top: 6px;
    font-family: 'Orbitron', sans-serif;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.1em;
    padding: 2px 6px;
    border-radius: 2px;
    border: 1px solid;
  }

  .badge-mr { color: var(--gt-red-bright); border-color: var(--gt-red-dim); background: rgba(208,2,27,0.1); }
  .badge-fr { color: var(--gt-blue-bright); border-color: var(--gt-blue-dim); background: rgba(0,102,204,0.1); }
  .badge-rr { color: var(--gt-gold); border-color: rgba(200,168,75,0.4); background: rgba(200,168,75,0.1); }

  /* SESSION PILLS */
  .session-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .session-pill {
    padding: 10px 20px;
    border-radius: 3px;
    border: 1px solid var(--gt-border);
    background: var(--gt-surface);
    color: var(--gt-text-dim);
    font-family: 'Orbitron', sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.15s;
  }

  .session-pill:hover {
    border-color: var(--gt-blue);
    color: var(--gt-text);
    background: rgba(0,102,204,0.1);
  }

  .session-pill.selected {
    border-color: var(--gt-red-bright);
    background: rgba(208,2,27,0.15);
    color: #fff;
  }

  /* TRACK SELECT */
  .track-region {
    margin-bottom: 20px;
  }

  .track-region-label {
    font-family: 'Orbitron', sans-serif;
    font-size: 9px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gt-text-muted);
    margin-bottom: 8px;
    padding-left: 4px;
  }

  .track-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 6px;
  }

  .track-item {
    padding: 10px 14px;
    background: var(--gt-surface);
    border: 1px solid var(--gt-border);
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.15s;
  }

  .track-item:hover {
    border-color: var(--gt-border-accent);
    background: var(--gt-surface-2);
  }

  .track-item.selected {
    border-color: var(--gt-red);
    background: rgba(208,2,27,0.08);
  }

  .track-name {
    font-size: 14px;
    font-weight: 600;
    color: var(--gt-text);
    line-height: 1.2;
  }

  .track-meta {
    font-size: 11px;
    color: var(--gt-text-muted);
    margin-top: 3px;
    display: flex;
    gap: 8px;
  }

  .track-type-badge {
    font-family: 'Orbitron', sans-serif;
    font-size: 8px;
    letter-spacing: 0.1em;
    padding: 1px 5px;
    border-radius: 2px;
    border: 1px solid;
  }

  .type-real { color: var(--gt-gold); border-color: rgba(200,168,75,0.3); }
  .type-original { color: var(--gt-blue-bright); border-color: rgba(26,143,255,0.3); }

  /* LAYOUT SELECTOR */
  .layout-wrap {
    margin-top: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .layout-btn {
    padding: 6px 12px;
    border: 1px solid var(--gt-border-accent);
    border-radius: 2px;
    background: var(--gt-surface-2);
    color: var(--gt-text-dim);
    font-family: 'Rajdhani', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }

  .layout-btn:hover {
    border-color: var(--gt-blue);
    color: var(--gt-text);
  }

  .layout-btn.selected {
    border-color: var(--gt-red);
    color: var(--gt-red-bright);
    background: rgba(208,2,27,0.12);
  }

  /* RESULTS PANEL */
  .results-panel {
    background: var(--gt-surface);
    border: 1px solid var(--gt-border-accent);
    border-radius: 4px;
    overflow: hidden;
  }

  .results-header {
    padding: 20px 24px;
    background: linear-gradient(135deg, rgba(208,2,27,0.12), rgba(0,102,204,0.06));
    border-bottom: 1px solid var(--gt-border);
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 12px;
  }

  .results-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--gt-text);
  }

  .results-subtitle {
    font-size: 12px;
    color: var(--gt-text-dim);
    margin-top: 4px;
    letter-spacing: 0.05em;
  }

  .results-tags {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }

  .results-tag {
    padding: 4px 10px;
    border-radius: 2px;
    font-family: 'Orbitron', sans-serif;
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .tag-car { background: rgba(208,2,27,0.2); color: var(--gt-red-bright); border: 1px solid var(--gt-red-dim); }
  .tag-session { background: rgba(0,102,204,0.2); color: var(--gt-blue-bright); border: 1px solid var(--gt-blue-dim); }
  .tag-track { background: rgba(200,168,75,0.15); color: var(--gt-gold); border: 1px solid rgba(200,168,75,0.3); }

  /* SETTINGS GRID */
  .settings-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1px;
    background: var(--gt-border);
  }

  .settings-block {
    background: var(--gt-surface);
    padding: 20px 20px;
  }

  .settings-block-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gt-red-bright);
    margin-bottom: 14px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--gt-border);
  }

  .setting-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 5px 0;
    border-bottom: 1px solid rgba(30,45,61,0.5);
  }

  .setting-row:last-child { border-bottom: none; }

  .setting-key {
    font-size: 13px;
    color: var(--gt-text-dim);
    font-weight: 400;
  }

  .setting-val {
    font-family: 'Orbitron', sans-serif;
    font-size: 12px;
    font-weight: 600;
    color: var(--gt-text);
    letter-spacing: 0.05em;
  }

  /* NOTES */
  .notes-panel {
    padding: 16px 20px;
    background: var(--gt-surface-2);
    border-top: 1px solid var(--gt-border);
  }

  .notes-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gt-gold);
    margin-bottom: 10px;
  }

  .note-item {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 13px;
    color: var(--gt-text-dim);
    margin-bottom: 6px;
    line-height: 1.4;
  }

  .note-bullet {
    color: var(--gt-red-bright);
    flex-shrink: 0;
    margin-top: 2px;
    font-size: 10px;
  }

  /* PLACEHOLDER MESSAGE */
  .placeholder-banner {
    background: rgba(200,168,75,0.08);
    border: 1px solid rgba(200,168,75,0.25);
    border-radius: 3px;
    padding: 12px 16px;
    font-size: 12px;
    color: var(--gt-gold);
    letter-spacing: 0.04em;
    margin-top: 0;
    border-top: none;
    border-radius: 0 0 4px 4px;
  }

  /* CTA PANEL */
  .cta-panel {
    margin-top: 40px;
    padding: 24px;
    background: var(--gt-surface);
    border: 1px solid var(--gt-border);
    border-radius: 4px;
    text-align: center;
  }

  .cta-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.15em;
    color: var(--gt-text-dim);
    margin-bottom: 8px;
  }

  .cta-text {
    font-size: 13px;
    color: var(--gt-text-muted);
  }

  /* RESET BUTTON */
  .reset-btn {
    margin-top: 32px;
    display: flex;
    justify-content: center;
  }

  .btn {
    padding: 12px 32px;
    border-radius: 3px;
    border: 1px solid var(--gt-red-dim);
    background: transparent;
    color: var(--gt-red-bright);
    font-family: 'Orbitron', sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.15s;
  }

  .btn:hover {
    background: rgba(208,2,27,0.15);
    border-color: var(--gt-red-bright);
  }

  /* EMPTY STATE */
  .empty {
    text-align: center;
    padding: 48px;
    color: var(--gt-text-muted);
    font-size: 13px;
    letter-spacing: 0.08em;
  }

  /* Track search */
  .track-search {
    margin-bottom: 16px;
  }

  /* Scrollable car area */
  .car-grid-wrap {
    max-height: 340px;
    overflow-y: auto;
    padding-right: 4px;
    scrollbar-width: thin;
    scrollbar-color: var(--gt-border-accent) transparent;
  }

  @media (max-width: 600px) {
    .wizard-step span { display: none; }
    .results-header { flex-direction: column; }
  }
`;

function SettingRow({ label, value }) {
  return (
    <div className="setting-row">
      <span className="setting-key">{label}</span>
      <span className="setting-val">{value}</span>
    </div>
  );
}

function SettingsBlock({ title, rows }) {
  return (
    <div className="settings-block">
      <div className="settings-block-title">{title}</div>
      {rows.map(([k, v]) => <SettingRow key={k} label={k} value={v} />)}
    </div>
  );
}

export default function GT7TuningApp() {
  const [carSearch, setCarSearch] = useState("");
  const [selectedCar, setSelectedCar] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [selectedLayout, setSelectedLayout] = useState(null);
  const [trackSearch, setTrackSearch] = useState("");

  const filteredCars = useMemo(() => {
    const q = carSearch.toLowerCase();
    return GR3_CARS.filter(c =>
      c.make.toLowerCase().includes(q) || c.model.toLowerCase().includes(q)
    );
  }, [carSearch]);

  const filteredTracks = useMemo(() => {
    const q = trackSearch.toLowerCase();
    return TRACKS.filter(t => t.name.toLowerCase().includes(q) || t.country.toLowerCase().includes(q));
  }, [trackSearch]);

  const regions = ["Americas", "Europe", "Asia / Oceania"];

  const settings = useMemo(() =>
    generateSettings(selectedCar, selectedTrack, selectedSession),
    [selectedCar, selectedTrack, selectedSession]
  );

  const step = !selectedCar ? 1 : !selectedSession ? 2 : !selectedTrack ? 3 : 4;

  function reset() {
    setSelectedCar(null);
    setSelectedSession(null);
    setSelectedTrack(null);
    setSelectedLayout(null);
    setCarSearch("");
    setTrackSearch("");
  }

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* HEADER */}
        <header className="header">
          <div className="header-eyebrow">Gran Turismo 7 · PS5</div>
          <h1 className="header-title">Tuning Setup Guide</h1>
          <div className="header-sub">Gr.3 Class · Optimal Car Settings</div>
        </header>

        {/* WIZARD */}
        <div className="wizard">
          {[
            { n: 1, label: "Select Car" },
            { n: 2, label: "Session" },
            { n: 3, label: "Track" },
            { n: 4, label: "Settings" },
          ].map(({ n, label }) => (
            <div
              key={n}
              className={`wizard-step ${step === n ? "active" : step > n ? "done" : ""}`}
            >
              <div className="wizard-num">{step > n ? "✓" : n}</div>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* STEP 1: CAR */}
        <div className="section">
          <div className="section-header">
            <span className="section-label">01 · Select Car</span>
            <div className="section-divider" />
          </div>
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              placeholder="Search by make or model…"
              value={carSearch}
              onChange={e => setCarSearch(e.target.value)}
            />
          </div>
          <div className="car-grid-wrap">
            <div className="car-grid">
              {filteredCars.length === 0 && <div className="empty">No cars match your search.</div>}
              {filteredCars.map(car => (
                <div
                  key={car.id}
                  className={`car-card ${selectedCar?.id === car.id ? "selected" : ""}`}
                  onClick={() => setSelectedCar(car)}
                >
                  <div className="car-img-wrap">
                    <img
                      className="car-img"
                      src={car.img}
                      alt={`${car.make} ${car.model}`}
                      onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                    />
                    <div className="car-img-fallback" style={{ display: "none" }}>🏎</div>
                  </div>
                  <div className="car-info">
                    <div className="car-make">{car.make}</div>
                    <div className="car-model">{car.model}</div>
                    <div className={`car-badge badge-${car.drivetrain.toLowerCase()}`}>{car.drivetrain}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* STEP 2: SESSION */}
        {selectedCar && (
          <div className="section">
            <div className="section-header">
              <span className="section-label">02 · Session Type</span>
              <div className="section-divider" />
            </div>
            <div className="session-grid">
              {SESSION_TYPES.map(s => (
                <div
                  key={s}
                  className={`session-pill ${selectedSession === s ? "selected" : ""}`}
                  onClick={() => setSelectedSession(s)}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: TRACK */}
        {selectedCar && selectedSession && (
          <div className="section">
            <div className="section-header">
              <span className="section-label">03 · Track</span>
              <div className="section-divider" />
            </div>
            <div className="search-wrap track-search">
              <span className="search-icon">⌕</span>
              <input
                className="search-input"
                placeholder="Search tracks…"
                value={trackSearch}
                onChange={e => setTrackSearch(e.target.value)}
              />
            </div>
            {regions.map(region => {
              const tracks = filteredTracks.filter(t => t.region === region);
              if (!tracks.length) return null;
              return (
                <div key={region} className="track-region">
                  <div className="track-region-label">{region}</div>
                  <div className="track-list">
                    {tracks.map(track => (
                      <div
                        key={track.id}
                        className={`track-item ${selectedTrack?.id === track.id ? "selected" : ""}`}
                        onClick={() => { setSelectedTrack(track); setSelectedLayout(track.layouts[0]); }}
                      >
                        <div className="track-name">{track.name}</div>
                        <div className="track-meta">
                          <span>{track.country}</span>
                          <span className={`track-type-badge type-${track.type.toLowerCase()}`}>{track.type}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* LAYOUT PICKER */}
            {selectedTrack && selectedTrack.layouts.length > 1 && (
              <div style={{ marginTop: 16 }}>
                <div className="section-header" style={{ marginBottom: 8 }}>
                  <span className="section-label" style={{ fontSize: 9 }}>Layout</span>
                  <div className="section-divider" />
                </div>
                <div className="layout-wrap">
                  {selectedTrack.layouts.map(l => (
                    <button
                      key={l}
                      className={`layout-btn ${selectedLayout === l ? "selected" : ""}`}
                      onClick={() => setSelectedLayout(l)}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: RESULTS */}
        {settings && (
          <div className="section">
            <div className="section-header">
              <span className="section-label">04 · Optimal Setup</span>
              <div className="section-divider" />
            </div>
            <div className="results-panel">
              <div className="results-header">
                <div>
                  <div className="results-title">
                    {selectedCar.make} {selectedCar.model}
                  </div>
                  <div className="results-subtitle">
                    {selectedTrack.name}{selectedLayout ? ` · ${selectedLayout}` : ""}
                  </div>
                </div>
                <div className="results-tags">
                  <span className="results-tag tag-car">Gr.3 · {selectedCar.drivetrain}</span>
                  <span className="results-tag tag-session">{selectedSession}</span>
                  <span className="results-tag tag-track">{selectedTrack.country}</span>
                </div>
              </div>

              <div className="settings-grid">
                <SettingsBlock
                  title="Aerodynamics"
                  rows={[
                    ["Front Downforce", settings.aerodynamics.front_downforce],
                    ["Rear Downforce", settings.aerodynamics.rear_downforce],
                  ]}
                />
                <SettingsBlock
                  title="Tyres"
                  rows={[
                    ["Compound", settings.tyres.compound],
                    ["Front Pressure", `${settings.tyres.front_pressure} kPa`],
                    ["Rear Pressure", `${settings.tyres.rear_pressure} kPa`],
                  ]}
                />
                <SettingsBlock
                  title="Suspension"
                  rows={[
                    ["Front Ride Height", `${settings.suspension.front_ride_height} mm`],
                    ["Rear Ride Height", `${settings.suspension.rear_ride_height} mm`],
                    ["Front Spring Rate", `${settings.suspension.front_spring_rate} N/mm`],
                    ["Rear Spring Rate", `${settings.suspension.rear_spring_rate} N/mm`],
                    ["Front Damper Comp.", settings.suspension.front_damper_compression],
                    ["Rear Damper Comp.", settings.suspension.rear_damper_compression],
                    ["Front Damper Ext.", settings.suspension.front_damper_extension],
                    ["Rear Damper Ext.", settings.suspension.rear_damper_extension],
                    ["Front Anti-Roll", settings.suspension.front_anti_roll_bar],
                    ["Rear Anti-Roll", settings.suspension.rear_anti_roll_bar],
                    ["Front Camber", `${settings.suspension.front_camber}°`],
                    ["Rear Camber", `${settings.suspension.rear_camber}°`],
                    ["Front Toe", `+${settings.suspension.front_toe}°`],
                    ["Rear Toe", `+${settings.suspension.rear_toe}°`],
                  ]}
                />
                <SettingsBlock
                  title="Transmission"
                  rows={[
                    ["Top Speed", `${settings.transmission.top_speed} km/h`],
                    ["Final Drive", settings.transmission.final_drive],
                    ["Gear 1", settings.transmission.gear_1],
                    ["Gear 2", settings.transmission.gear_2],
                    ["Gear 3", settings.transmission.gear_3],
                    ["Gear 4", settings.transmission.gear_4],
                    ["Gear 5", settings.transmission.gear_5],
                    ["Gear 6", settings.transmission.gear_6],
                  ]}
                />
                <SettingsBlock
                  title="Brakes"
                  rows={[
                    ["Brake Balance", settings.brakes.brake_balance],
                    ["Front Brake Pad", settings.brakes.front_brake_pad],
                    ["Rear Brake Pad", settings.brakes.rear_brake_pad],
                  ]}
                />
                <SettingsBlock
                  title="LSD"
                  rows={[
                    ["Initial Torque", settings.lsd.initial_torque],
                    ["Accel. Sensitivity", settings.lsd.acceleration_sensitivity],
                    ["Decel. Sensitivity", settings.lsd.deceleration_sensitivity],
                  ]}
                />
              </div>

              {settings.notes.length > 0 && (
                <div className="notes-panel">
                  <div className="notes-title">Setup Notes</div>
                  {settings.notes.map((n, i) => (
                    <div key={i} className="note-item">
                      <span className="note-bullet">▶</span>
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="placeholder-banner">
                ⚠ These settings are illustrative placeholders based on car class and track characteristics.
                Replace with your own tested tuning data by editing the <code>generateSettings()</code> function in the source.
              </div>
            </div>

            <div className="reset-btn">
              <button className="btn" onClick={reset}>↺ New Setup</button>
            </div>
          </div>
        )}

        {/* BOTTOM CTA */}
        {!settings && (
          <div className="cta-panel">
            <div className="cta-title">How to use</div>
            <div className="cta-text">
              Select a Gr.3 car → choose session type → pick a track and layout to reveal the optimal setup.
            </div>
          </div>
        )}
      </div>
    </>
  );
}
