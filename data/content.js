const profiles = [
  { img: 'karina-vip-call-girl-pune.jpg', name: 'Karina', stars: 5, desc: 'Karina is a gorgeous VIP companion with elegant looks and a confident personality. She offers premium, discreet companionship across Pune.' },
  { img: 'kiara-pune-call-girl.jpg', name: 'Kiara', stars: 5, desc: 'Kiara is smart, sexy, and full of charm. She is fun-loving, talkative, and gives an amazing girlfriend experience.' },
  { img: 'nandani-vip-call-girls-pune.jpg', name: 'Nandani', stars: 5, desc: 'Nandani is a high-profile VIP escort with polished style and grace. Perfect for luxury dinners and private evenings.' },
  { img: 'natasha-russian-escort-pune.jpg', name: 'Natasha', stars: 5, desc: 'Natasha is a striking Russian beauty with refined manners and European appeal. Ideal for VIP outcall meetings.' },
  { img: 'sofia-russian-call-girls-pune.jpg', name: 'Sofia', stars: 5, desc: 'Sofia is tall, slim, and extremely attractive. With elegant looks and classy personality, she provides luxury VIP companionship.' },
  { img: 'rosie-foreign-call-girl-pune.jpg', name: 'Rosie', stars: 5, desc: 'Rosie is a beautiful foreign companion with a warm smile and adventurous spirit. She specializes in memorable private encounters.' },
  { img: 'prisha-model-call-girl-pune.jpg', name: 'Prisha', stars: 5, desc: 'Prisha is a stunning model-like girl with a perfect figure and camera-ready presence for premium nights out.' },
  { img: 'priya-royal-call-girl-pune.jpg', name: 'Priya', stars: 5, desc: 'Priya is a royal VIP companion — elegant, energetic, and open-minded, with youthful passion and charm.' },
  { img: 'riya-call-girl-koramangala-pune.jpg', name: 'Riya', stars: 5, desc: 'Riya is a beautiful girl with fair skin and attractive curves. She is fun-loving, talkative, and highly satisfying.' },
  { img: 'meera-kannada-call-girl-pune.jpg', name: 'Meera', stars: 4, desc: 'Meera is a warm South Indian beauty with soft looks and a caring nature. She offers passionate, discreet companionship.' },
  { img: 'jahanvi-housewife-call-girl-pune.jpg', name: 'Jahanvi', stars: 4, desc: 'Jahanvi is a mature and experienced housewife companion — understanding, caring, and highly skilled.' },
  { img: 'diya-hotel-call-girl-pune.jpg', name: 'Diya', stars: 5, desc: 'Diya specializes in discreet hotel visits. Professional, hygienic, and charming for smooth incall or outcall bookings.' },
  { img: 'ananya-female-call-girl-pune.jpg', name: 'Ananya', stars: 5, desc: 'Ananya is fresh, energetic, and charming. She offers lively conversation and a natural girlfriend experience.' },
  { img: 'alisha-escort-service-indiranagar.jpg', name: 'Alisha', stars: 5, desc: 'Alisha is a confident independent companion with a toned body and professional attitude for premium private meetings.' },
  { img: 'sona-independent-call-girl-pune.jpg', name: 'Sona', stars: 5, desc: 'Sona is a bold independent girl — professional, discreet, and known for creating an amazing personal experience.' },
  { img: 'tanya-outcall-escort-pune.jpg', name: 'Tanya', stars: 5, desc: 'Tanya is available for fast outcall across Pune hotels and residences. Elegant, punctual, and fully discreet.' }
];

const latestProfiles = profiles.map((p, i) => ({
  img: p.img,
  name: p.name,
  type: [
    'VIP Elite Escort', 'Premium Call Girl', 'VIP Call Girl', 'Russian Escort',
    'Russian Call Girl', 'Foreign Companion', 'Fashion Model Escort', 'Royal VIP Escort',
    'City Call Girl', 'South Indian Escort', 'Mature Housewife Escort', 'Hotel Call Girl',
    'College Girl Escort', 'Independent Escort', 'Independent Escort', 'Outcall Escort'
  ][i],
  stars: p.stars
}));

const rates = [
  { duration: '1 Hour', ours: '₹5,500', competitor: '₹6,000' },
  { duration: '2 Hours', ours: '₹8,500', competitor: '₹10,000' },
  { duration: '3 Hours', ours: '₹10,499', competitor: '₹12,000' },
  { duration: '4–6 Hours', ours: '₹18,000', competitor: '₹22,000' },
  { duration: 'Short Time (30 Minutes)', ours: '₹4,999', competitor: '₹5,500' },
  { duration: 'Full Night (8–12 Hours)', ours: '₹20,000', competitor: '₹25,000' }
];

const services = [
  { icon: '❤️', title: 'Girlfriend Experience', desc: 'Romantic kissing, cuddling & full GFE' },
  { icon: '🧖', title: 'Erotic Massage', desc: 'Sensual body to body massage' },
  { icon: '🌙', title: 'Overnight Stay', desc: 'Full night passionate encounter' },
  { icon: '🍽️', title: 'Dinner Date', desc: 'Romantic dinner & companionship' },
  { icon: '💋', title: 'Blow Job', desc: 'Expert & satisfying blowjob service' },
  { icon: '🔥', title: 'Wild Passion', desc: 'Intense & hot sessions' },
  { icon: '🎭', title: 'Role Play', desc: 'Any roleplay as per your fantasy' },
  { icon: '📹', title: 'Video Calls', desc: 'Private & seductive video sessions' },
  { icon: '⛓️', title: 'BDSM / Fetish', desc: 'Light to heavy as per your choice' },
  { icon: '👥', title: 'Threesome', desc: 'Two girls one guy experience' },
  { icon: '🚿', title: 'Shower Service', desc: 'Sensual shower together' },
  { icon: '✈️', title: 'Outstation Trips', desc: 'Weekend getaways & tours' },
  { icon: '💦', title: 'Cum on Body', desc: 'Body cumshot service' },
  { icon: '😋', title: 'Cum in Mouth', desc: 'Complete oral finish' },
  { icon: '🗣️', title: 'Sex Chat', desc: 'Hot & naughty chat sessions' },
  { icon: '🎉', title: 'Party Companion', desc: 'Party partner & tour companion' }
];

const faqs = [
  { q: 'Who is Isha Das?', a: 'Isha Das is a premium independent escort and companion based in Pune. She offers high-class, discreet, and professional escort services.' },
  { q: 'How can I book Isha Das?', a: 'You can book me directly by calling or messaging on WhatsApp. Advance booking is highly recommended.' },
  { q: 'What services do you offer?', a: 'I provide full girlfriend experience (GFE), sensual massage, companionship, and complete satisfaction with proper hygiene and privacy.' },
  { q: 'Are you available for outcalls?', a: 'Yes, I provide outcall services in Pune (Hotels & Residences).' },
  { q: 'Is safety and privacy guaranteed?', a: '100% safety and privacy is guaranteed. All meetings are handled with complete discretion and professionalism.' },
  { q: 'What is the payment method?', a: 'Cash payment is preferred. Advance payment is required only for confirmed bookings.' },
  { q: 'Do you provide services to new clients?', a: 'Yes, I welcome new clients after proper screening and confirmation.' },
  { q: 'Are Russian or College girls also available?', a: 'Yes, I can arrange meetings with high-profile Russian, college girls, and model escorts as per your preference.' }
];

const testimonials = [
  { stars: 5, text: 'Isha is absolutely amazing! She is very beautiful, polite, and knows how to make you feel special. Best experience in Pune.', name: 'Rahul Sharma', meta: 'Pune • 2 days ago' },
  { stars: 4, text: 'Her service is top class. Very professional, hygienic, and passionate. I will definitely book her again. Highly recommended!', name: 'Amit Patel', meta: 'Pune • 1 week ago' },
  { stars: 5, text: 'Isha is a true girlfriend experience. She is charming, talkative, and very good in bed. One of the best escorts in Pune.', name: 'Karan Malhotra', meta: 'Pune • 2 weeks ago' },
  { stars: 5, text: 'Very beautiful and well-mannered. The time spent with her was worth every penny. Excellent privacy and service.', name: 'Vikram Singh', meta: 'Pune • 3 weeks ago' },
  { stars: 5, text: 'Mind blowing session with Isha. She is so energetic and knows exactly what a man wants. Will visit again soon!', name: 'Rohan Kapoor', meta: 'Pune • 1 month ago' },
  { stars: 4, text: 'Perfect companion for a stressful week. Isha made me feel relaxed and happy. Extremely professional and stunning.', name: 'Arjun Reddy', meta: 'Pune • 1 month ago' }
];

module.exports = { profiles, latestProfiles, rates, services, faqs, testimonials };
