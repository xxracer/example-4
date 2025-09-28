export const navLinks = [
  {
    label: 'Programs',
    href: '/programs',
    subLinks: [
      { href: '/programs/kids', label: 'Kids Program' },
      { href: '/programs/homeschool', label: 'Homeschool Program' },
      { href: '/programs/adult', label: 'Adult Program' },
      { href: '/programs/fundamentals', label: 'Fundamentals Program' },
      { href: '/programs/competition', label: 'Competition Training' },
      { href: '/programs/private', label: 'Private Lessons' },
    ],
  },
  {
    label: 'Schedule',
    href: '/schedule',
    subLinks: [
        { href: '/schedule', label: 'Class Schedule' },
        { href: '/instructors', label: 'Instructors' },
        { href: '/facility', label: 'Our Facility' },
    ]
  },
  {
    label: 'More',
    href: '#',
    subLinks: [
      { href: '/affiliates', label: 'Affiliate Schools' },
      { href: '/contact', label: 'Contact Us' },
      { href: '/about', label: 'About / Our Method' },
      { href: '/blog', label: 'Blog' },
      { href: '/faq', label: 'FAQ' },
    ],
  },
];

export const programs = [
  {
    title: 'BJJ Fundamentals',
    description:
      'Perfect for beginners, this class covers the core concepts, positions, and techniques of Brazilian Jiu-Jitsu. Build a strong foundation for your BJJ journey in a safe and structured environment.',
    imageId: 'program-fundamentals',
  },
  {
    title: 'Advanced Gi',
    description:
      'For experienced practitioners, this class delves into advanced techniques, complex sequences, and competition strategies. Sharpen your skills and elevate your game with high-level training and sparring.',
    imageId: 'program-advanced',
  },
  {
    title: 'No-Gi Grappling',
    description:
      'Focus on the fast-paced world of No-Gi grappling. This class emphasizes wrestling, leg locks, and submission chains, adapting classic BJJ for a different ruleset and pace.',
    imageId: 'program-nogi',
  },
  {
    title: 'Kids BJJ (Ages 5-12)',
    description:
      'Our kids program builds discipline, confidence, and coordination in a fun and engaging way. Students learn essential self-defense skills while playing games and making new friends.',
    imageId: 'program-kids',
  },
];

export const faqs = [
    {
      question: "What is Brazilian Jiu-Jitsu (BJJ)?",
      answer: "Brazilian Jiu-Jitsu is a martial art and combat sport based on ground fighting and submission holds. It focuses on the skill of controlling a resisting opponent in ways that force them to submit. It's often called 'the gentle art' because it uses leverage and technique over raw strength."
    },
    {
      question: "Do I need to be in shape to start training BJJ?",
      answer: "Not at all! BJJ is for everyone, regardless of fitness level. Our fundamentals classes are designed to build your fitness as you learn. You'll get in great shape by training."
    },
    {
      question: "Is BJJ effective for self-defense?",
      answer: "Absolutely. BJJ is widely considered one of the most effective martial arts for real-world self-defense, especially for smaller individuals against larger opponents. You'll learn how to control distance, de-escalate, and if necessary, neutralize a threat without throwing a single punch."
    },
    {
      question: "What should I bring to my first class?",
      answer: "For your free trial class, just wear comfortable athletic clothing like a t-shirt and shorts or leggings. We'll provide a loaner gi (the traditional uniform) if needed. Also, bring a water bottle and a positive attitude!"
    },
    {
      question: "Where is the best BJJ gym near me?",
      answer: "You've found it! Reign BJJ offers world-class instruction from champion Professor Moon Kim in a state-of-the-art facility. Our gym is conveniently located to serve the local community. Book a free trial to see why we are the top choice for BJJ training in the area."
    }
];

export const instructors = [
  {
    name: 'Professor Pablo Silva',
    title: 'Black Belt',
    imageId: 'instructor-pablo'
  },
  {
    name: 'Professor Moon Kim',
    title: 'Head Coach/1st Degree Black Belt',
    imageId: 'instructor-moon'
  },
  {
    name: 'Professor Lucho Silva',
    title: '2nd Degree Black Belt',
    imageId: 'instructor-lucho'
  },
  {
    name: 'Professor Oleg Rudnev "Cooper"',
    title: '1st Degree Black Belt',
    imageId: 'instructor-oleg'
  },
  {
    name: 'Coach Nelson Beltran',
    title: 'Brown Belt',
    imageId: 'instructor-nelson'
  },
  {
    name: 'Coach Daniel Black',
    title: 'Brown Belt/Wrestling Coach',
    imageId: 'instructor-daniel'
  },
  {
    name: 'Coach Demichael Franklin',
    title: 'Wrestling Coach',
    imageId: 'instructor-demichael'
  }
];
