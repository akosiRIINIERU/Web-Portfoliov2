// Edit this file to add projects, pictures or repositories.
const GH = 'https://github.com/akosiRIINIERU/';

// `model` picks the 3D shape built in scenes.js: heart, lock, board, house, cup or key.
const PROJECTS = [
    {
        name: 'Tele-Health', model: 'heart',
        text: 'A doctor appointment web app. Patients find doctors, book visits, chat and order medicine. Doctors get their own dashboard for appointments and earnings.',
        stack: 'React, TypeScript, Vite, Tailwind CSS',
        image: 'thumbs/W1.jpg',
        links: [['Source code', GH + 'Tele-Healthv2']]
    },
    {
        name: 'SecurTap', model: 'lock',
        text: 'A smart lock app for property owners: manage locks, properties and guests, and check entry logs from your phone. Built with a collaborator.',
        stack: 'React Native, Expo, Supabase, Tuya',
        links: [['Source code', GH + 'Securtap']]
    },
    {
        name: 'VitalTrack', model: 'board',
        text: 'A monitoring system where an ESP32 reads temperature and humidity and sends the readings to a server, with a companion mobile app.',
        stack: 'C++, ESP32, React Native, Expo, TypeScript',
        links: [['Device code', GH + 'VitalTrackESP32'], ['App code', GH + 'Vital-Track']]
    },
    {
        name: 'BoardBuddy', short: 'BoBu', model: 'house',
        text: 'A boarding house rental app for tenants and landlords, with listings, chat, payments and rent renewals. A team project.',
        stack: 'React Native, Expo',
        links: [['Source code', GH + 'BoBu']]
    },
    {
        name: 'Cofy n Pastre', short: 'Cofy', model: 'cup',
        text: 'Two apps for a coffee shop and bakery: a point of sale with discounts and sales history, and a storefront for customers to order.',
        stack: 'React Native, Expo',
        links: [['Point of sale', GH + 'CofynPastry'], ['Shop app', GH + 'cofynpastre_ecommerce']]
    },
    {
        name: 'Hotel reservation', short: 'Hotel', model: 'key',
        text: 'An admin dashboard for rooms, reservations and walk-in bookings, plus a mobile app for guests.',
        stack: 'React, Vite, React Native, Supabase',
        links: []
    }
];

const PICTURES = [
    { file: 'A1.png', thumb: 'thumbs/A1.jpg', type: 'art', title: 'Cracked, in white and gold', ratio: 1.06 },
    { file: 'photos/sea-sunset-ren.jpg', thumb: 'thumbs/sea-sunset-ren.jpg', type: 'photo', title: 'Sun sinking into the sea', ratio: 1.5 },
    { file: 'photos/red-wires.jpg', thumb: 'thumbs/red-wires.jpg', type: 'photo', title: 'Red sky through the power lines', ratio: 1.5 },
    { file: 'art/balcony.jpg', thumb: 'thumbs/balcony.jpg', type: 'art', title: 'Balcony above the trees', ratio: 1.0 },
    { file: 'photos/cat-stretch.jpg', thumb: 'thumbs/cat-stretch.jpg', type: 'photo', title: 'Cat mid-stretch', ratio: 1.82 },
    { file: 'photos/window-sea.jpg', thumb: 'thumbs/window-sea.jpg', type: 'photo', title: 'Window to the sea', ratio: 1.33 },
    { file: 'art/hillside.jpg', thumb: 'thumbs/hillside.jpg', type: 'art', title: 'Lone tree on a green hill', ratio: 1.61 },
    { file: 'photos/city-dusk-ren.jpg', thumb: 'thumbs/city-dusk-ren.jpg', type: 'photo', title: 'City towers at dusk', ratio: 1.82 },
    { file: 'photos/gas-station.jpg', thumb: 'thumbs/gas-station.jpg', type: 'photo', title: 'Neon at the gas station', ratio: 2.11 },
    { file: 'art/red-eyes.jpg', thumb: 'thumbs/red-eyes.jpg', type: 'art', title: 'Red eyes in the ruins', ratio: 1.0 },
    { file: 'P4.png', thumb: 'thumbs/P4.jpg', type: 'photo', title: 'Steel bridge at blue hour', ratio: 1.69 },
    { file: 'P3.png', thumb: 'thumbs/P3.jpg', type: 'photo', title: 'Sunset over the hills', ratio: 1.9 },
    { file: 'art/starry-night.jpg', thumb: 'thumbs/starry-night.jpg', type: 'art', title: 'Under the Milky Way', ratio: 0.56 },
    { file: 'photos/silhouette.jpg', thumb: 'thumbs/silhouette.jpg', type: 'photo', title: 'Silhouette at golden hour', ratio: 0.75 },
    { file: 'photos/beach-sunset.jpg', thumb: 'thumbs/beach-sunset.jpg', type: 'photo', title: 'Sunset from the sand', ratio: 2.11 },
    { file: 'art/spider-split.jpg', thumb: 'thumbs/spider-split.jpg', type: 'art', title: 'Behind the mask', ratio: 1.13 },
    { file: 'photos/bridge-traffic.jpg', thumb: 'thumbs/bridge-traffic.jpg', type: 'photo', title: 'Rush hour on the red bridge', ratio: 0.75 },
    { file: 'P1.png', thumb: 'thumbs/P1.jpg', type: 'photo', title: 'Late afternoon on the sidewalk', ratio: 1.49 },
    { file: 'art/wind-field.jpg', thumb: 'thumbs/wind-field.jpg', type: 'art', title: 'Two travellers in the wind', ratio: 1.49 },
    { file: 'P2.jpg', thumb: 'thumbs/P2.jpg', type: 'photo', title: 'Pool under the trees', ratio: 1.5 },
    { file: 'photos/night-traffic.jpg', thumb: 'thumbs/night-traffic.jpg', type: 'photo', title: 'Night traffic from above', ratio: 1.5 },
    { file: 'art/eyepatch.jpg', thumb: 'thumbs/eyepatch.jpg', type: 'art', title: 'Eyepatch in the ruins', ratio: 1.0 },
    { file: 'photos/sunglasses-pool.jpg', thumb: 'thumbs/sunglasses-pool.jpg', type: 'photo', title: 'Sunglasses by the pool', ratio: 1.33 },
    { file: 'photos/heart-sunset.jpg', thumb: 'thumbs/heart-sunset.jpg', type: 'photo', title: 'Heart sculpture at sunset', ratio: 1.33 },
    { file: 'art/night-city.jpg', thumb: 'thumbs/night-city.jpg', type: 'art', title: 'City skyline at night', ratio: 0.75 },
    { file: 'photos/cat-face.jpg', thumb: 'thumbs/cat-face.jpg', type: 'photo', title: 'Stray cat, close up', ratio: 1.78 },
    { file: 'photos/campus-night.jpg', thumb: 'thumbs/campus-night.jpg', type: 'photo', title: 'Campus after dark', ratio: 1.5 },
    { file: 'art/glasses.jpg', thumb: 'thumbs/glasses.jpg', type: 'art', title: 'Portrait with glasses', ratio: 1.0 },
    { file: 'photos/flower-sunset.jpg', thumb: 'thumbs/flower-sunset.jpg', type: 'photo', title: 'Sunset over a flower field', ratio: 1.78 },
    { file: 'photos/stone-stack.jpg', thumb: 'thumbs/stone-stack.jpg', type: 'photo', title: 'Stacked stones on the beach', ratio: 1.78 },
    { file: 'art/blue-hoodie.jpg', thumb: 'thumbs/blue-hoodie.jpg', type: 'art', title: 'Blue eyes, blue hoodie', ratio: 1.0 },
    { file: 'A2.png', thumb: 'thumbs/A2.jpg', type: 'art', title: 'Green eyes, signed Ryunn', ratio: 0.76 },
    { file: 'WIP.png', thumb: 'thumbs/WIP.jpg', type: 'art', title: 'Work in progress, with references', ratio: 1.33 }
];

// [repository name, language, live link if any]
const REPOS = [
    ['SignUpVerification', 'HTML'],
    ['POS-django', 'Django'],
    ['Portfolio-React-apk', 'JavaScript', 'https://portfolio-react-apk.vercel.app'],
    ['website', 'CSS', 'https://akosiriinieru.github.io/website/'],
    ['Profile-Card', 'JavaScript', 'https://profile-card-five-sand.vercel.app'],
    ['Calculator-JS', 'HTML', 'https://calculator-js-pi-six.vercel.app'],
    ['sales', 'JavaScript', 'https://sales-phi-kohl.vercel.app'],
    ['React_CRUD', 'CSS'],
    ['axios-cors', 'Python'],
    ['just-a-login-page', 'JavaScript'],
    ['My_Web_Profile', 'JavaScript'],
    ['Tele-Health', 'TypeScript'],
    ['Tele_Health', 'TypeScript'],
    ['VitalTrack', 'TypeScript'],
    ['SIA', 'JavaScript'],
    ['SIAPT', 'CSS'],
    ['admin-customer-service', 'CSS'],
    ['effective-spork', 'CSS'],
    ['HTML-Calculator', 'HTML'],
    ['Web-Portfoliov2', 'HTML'],
    ['Web-portfolio', 'CSS'],
    ['Portfolio', 'HTML'],
    ['OOP', 'Java'],
    ['sample', 'HTML'],
    ['testing', 'JavaScript']
];

// Game library shown as cartridges: [name, platform, note]
const GAMES = [
    ['GTA V Enhanced', 'PC, Steam', '617 hours on record'],
    ['Dead Island 2', 'PC, Epic', '19 h 52 min played'],
    ['Sifu', 'PC, Epic', '7 h 46 min played'],
    ['Hogwarts Legacy', 'PC, Epic', '5 h 40 min played'],
    ['Valorant', 'PC', 'Peak rank: Silver'],
    ['Mobile Legends', 'Mobile', 'Gold laner, EXP laner, mid laner'],
    ['LoL: Wild Rift', 'Mobile', ''],
    ['Call of Duty: Mobile', 'Mobile', ''],
    ['Genshin Impact', 'PC and mobile', ''],
    ['Wuthering Waves', 'PC (Epic) and mobile', '1 h 26 min on Epic'],
    ['Stardew Valley', 'PC, Steam', 'Just started a farm'],
    ['Civilization VI', 'PC, Epic', '7 min played'],
    ['Eternights', 'PC, Epic', 'Under 5 min'],
    ['TerraScape', 'PC, Epic', 'Under 5 min']
];
