// Edit this file to add projects, pictures or repositories.
const GH = 'https://github.com/akosiRIINIERU/';

// `model` picks the 3D shape built in scenes.js: heart, lock, board, house, cup or key.
const PROJECTS = [
    {
        name: 'Tele-Health', model: 'heart',
        text: 'A doctor appointment web app. Patients find doctors, book visits, chat and order medicine. Doctors get their own dashboard for appointments and earnings.',
        stack: 'React, TypeScript, Vite, Tailwind CSS',
        image: 'thumbs/W1.jpg',
        links: [['Live site', 'https://tele-healthv2.vercel.app'], ['Source code', GH + 'Tele-Healthv2']]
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
    { file: 'P4.png', thumb: 'thumbs/P4.jpg', type: 'photo', title: 'Steel bridge at blue hour', ratio: 1.69 },
    { file: 'A2.png', thumb: 'thumbs/A2.jpg', type: 'art', title: 'Green eyes, signed Ryunn', ratio: 0.76 },
    { file: 'P3.png', thumb: 'thumbs/P3.jpg', type: 'photo', title: 'Sunset over the hills', ratio: 1.9 },
    { file: 'WIP.png', thumb: 'thumbs/WIP.jpg', type: 'art', title: 'Work in progress, with references', ratio: 1.33 },
    { file: 'P1.png', thumb: 'thumbs/P1.jpg', type: 'photo', title: 'Late afternoon on the sidewalk', ratio: 1.49 },
    { file: 'P2.jpg', thumb: 'thumbs/P2.jpg', type: 'photo', title: 'Pool under the trees', ratio: 1.5 },
    { file: 'photos/beach-sunset.jpg', thumb: 'thumbs/beach-sunset.jpg', type: 'photo', title: 'Sunset from the sand', ratio: 2.11 },
    { file: 'photos/silhouette.jpg', thumb: 'thumbs/silhouette.jpg', type: 'photo', title: 'Silhouette at golden hour', ratio: 0.75 },
    { file: 'photos/bridge-traffic.jpg', thumb: 'thumbs/bridge-traffic.jpg', type: 'photo', title: 'Rush hour on the red bridge', ratio: 0.75 }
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
