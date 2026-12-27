const Config = {
    ServerName: 'Coast Scripts',
    Logo: '', // 'img/logo.png' (put the file in web/img)
    Language: 'en',
    Accent: '#ff7a86',
    About: 'You write the story. The city does the rest.',

    Backgrounds: ['img/background.jpg'],
    BackgroundTime: 12,
    Effect: 'none', // 'none', 'snow', 'rain'

    PlayerName: true,
    PressToEnter: true,
    AutoEnter: 30,

    Volume: 35,
    Shuffle: false,
    Music: [
        { title: 'Autonymous', artist: 'JMHBM', file: 'music/autonymous.ogg', cover: 'img/cover-autonymous.jpg' },
        { title: 'Dance the Night Away II', artist: 'JMHBM', file: 'music/dance-the-night-away-ii.ogg', cover: 'img/cover-dance-the-night-away-ii.jpg' },
        { title: 'Drift Away', artist: 'JMHBM', file: 'music/drift-away.ogg', cover: 'img/cover-drift-away.jpg' },
        { title: 'Senseless', artist: 'JMHBM', file: 'music/senseless.ogg', cover: 'img/cover-senseless.jpg' },
    ],

    Links: [
        { icon: 'discord', url: 'https://discord.gg/' },
        { icon: 'instagram', url: 'https://instagram.com/' },
        { icon: 'youtube', url: 'https://youtube.com/' },
        { icon: 'store', url: 'https://tebex.io/' },
    ],

    News: [
        { title: 'New dealership is open', date: 'December 23', image: 'img/showroom.jpg', text: 'The showroom on Vinewood Boulevard has opened its doors. Test drives are free for the first week.' },
        { title: 'Housing has been reworked', date: 'December 16', image: 'img/housing.jpg', text: 'Furniture loads faster and garages are now part of your home.' },
        { title: 'Police department is hiring', date: 'December 12', image: 'img/police.jpg', text: 'Applications are open on Discord.' },
        { title: 'The freeway is open', date: 'December 5', image: 'img/freeway.jpg', text: 'Both sides of the city are now three minutes apart.' },
    ],

    TimeZone: 0,
    Events: [
        { title: 'Car meet', day: 'saturday', time: '21:00', image: 'img/meet.jpg', text: 'We meet downtown. Wash your car and come early.' },
        { title: 'Beach party', day: 'friday', time: '22:00', image: 'img/beach.jpg', text: 'Live music at Vespucci Beach.' },
        { title: 'Night race', day: 'wednesday', time: '23:00', image: 'img/race.jpg', text: 'Sign-ups close one hour before the race.' },
    ],

    Rules: [
        { title: 'Stay in character', text: 'If your character does not know it, neither do you.' },
        { title: 'Value your life', text: 'Being afraid at gunpoint is part of the role.' },
        { title: 'No random attacks', text: 'Every fight needs a story behind it.' },
        { title: 'Be respectful', text: 'No role is an excuse for insults or discrimination.' },
        { title: 'No cheating', text: 'Third-party software leads to a permanent ban.' },
        { title: 'Do not combat log', text: 'Stay in the game until the scene is over.' },
    ],

    Team: [
        { name: 'Alex', role: 'Founder', image: '' },
        { name: 'Robin', role: 'Administrator', image: '' },
        { name: 'Sam', role: 'Developer', image: '' },
        { name: 'Charlie', role: 'Moderator', image: '' },
        { name: 'Jamie', role: 'Support', image: '' },
        { name: 'Morgan', role: 'Support', image: '' },
    ],

    Keys: {
        F1: 'Radial menu',
        F2: 'Inventory',
        TAB: 'Quick slots',
        M: 'Phone',
        N: 'Talk',
        Z: 'Voice range',
        X: 'Hands up',
        B: 'Seat belt',
        L: 'Vehicle lock',
        E: 'Interact',
        T: 'Chat',
        ALT: 'Target',
    },

    Commands: [
        { name: '/me', text: 'Describe what your character does' },
        { name: '/do', text: 'Describe what is around you' },
        { name: '/report', text: 'Contact the staff' },
        { name: '/e', text: 'Play an animation' },
    ],

    Gallery: ['img/sunset.jpg', 'img/hills.jpg', 'img/pier.jpg', 'img/coast.jpg', 'img/forest.jpg'],

    Tips: [],
};
