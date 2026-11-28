export type IconKind =
  | 'pos'
  | 'wallet'
  | 'bag'
  | 'chat'
  | 'search'
  | 'shield'
  | 'chart'
  | 'mic'
  | 'bowl'
  | 'branch'
  | 'chip';

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  url: string;
  logo: string;
  role: string;
  note: string;
  stack: string;
  icon: IconKind;
}

export interface ProjectItem {
  id: string;
  title: string;
  url?: string;
  description: string;
  stack: string;
  icon: IconKind;
}

export const PHOTOS: PhotoItem[] = [
  {
    id: 'kinda-tuff',
    src: '/photos/kinda-tuff.jpg',
    alt: 'Drinking orange juice in a blue patterned knit sweater next to a car',
    caption: 'my only good picture',
    objectPosition: '50% 42%',
  },
  {
    id: 'waterfall',
    src: '/photos/waterfall.jpg',
    alt: 'Standing in front of shifen waterfall',
    caption: 'shifen waterfall',
    objectPosition: '50% 30%',
  },
  {
    id: 'yushan',
    src: '/photos/yushan.jpg',
    alt: 'Bundled up at the misty yushan summit with friends and headlamps',
    caption: 'yushan summit, 3,952 m',
    objectPosition: '50% 70%',
  },
  {
    id: 'eating',
    src: '/photos/eating.jpg',
    alt: 'Eating takeout jerk chicken in the back seat during a road trip',
    caption: 'eat spicy food',
    objectPosition: '50% 38%',
  },
  {
    id: 'cat',
    src: '/photos/cat.jpg',
    alt: 'Gray tabby cat peering down from on top of a cabinet',
    caption: 'the boss',
    objectPosition: '50% 32%',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'rundoo',
    company: 'rundoo',
    url: 'https://rundoo.ai',
    logo: '/logos/rundoo.png',
    role: 'incoming swe intern, jan 2027',
    note: 'point-of-sale software in redwood city',
    stack: 'point-of-sale platform',
    icon: 'pos',
  },
  {
    id: 'circle',
    company: 'circle',
    url: 'https://www.circle.com',
    logo: '/logos/circle.svg',
    role: 'swe intern, summer 2026',
    note: 'migrated 400k+ live wallet addresses with zero downtime, cut db writes 95%',
    stack: 'java, postgresql, temporal',
    icon: 'wallet',
  },
  {
    id: 'shopify',
    company: 'shopify',
    url: 'https://www.shopify.com',
    logo: '/logos/shopify.png',
    role: 'swe intern, fall 2025',
    note: 'compliance review flows for openai sales channels, cut idv false positives 15%',
    stack: 'ruby on rails, grpc, kafka, graphql',
    icon: 'bag',
  },
  {
    id: 'nova',
    company: 'nova vacation homes',
    url: 'https://www.novavacation.com',
    logo: '/logos/nova.png',
    role: 'swe, 2025',
    note: 'internal comms platform ($1.2m/yr saved) and customer ai chatbot',
    stack: 'vue.js, langgraph, aws',
    icon: 'chat',
  },
  {
    id: 'eon',
    company: 'eon media',
    url: 'https://eonmedia.ai',
    logo: '/logos/eon.png',
    role: 'swe intern, summer 2024',
    note: 'elasticsearch type-ahead across 2m+ entries and email template engine',
    stack: 'typescript, react, elasticsearch',
    icon: 'search',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'stitchguard',
    title: 'stitchguard',
    url: 'https://drive.google.com/file/d/1aTxIHz3kDKqfLr8Piv7spS-vx4Rme0JR/view',
    description: 'responsible ai control paper; interested in mechanistic interpretability',
    stack: 'python, ai control',
    icon: 'shield',
  },
  {
    id: 'polyfund',
    title: 'polyfund',
    url: 'https://github.com/andrewhchan/Polyfund',
    description: 'turn natural-language theses into polymarket baskets',
    stack: 'react, fastapi, supabase',
    icon: 'chart',
  },
  {
    id: 'diolex',
    title: 'diolex',
    url: 'https://github.com/eddywang4340/Diolex',
    description: 'real-time voice ai technical interviewer with live coding',
    stack: 'voice ai, full-stack',
    icon: 'mic',
  },
  {
    id: 'belly-buzz',
    title: 'belly buzz',
    url: 'https://github.com/hkao1210/belly-buzz',
    description: 'semantic restaurant discovery using embeddings and social sentiment',
    stack: 'python, embeddings, nlp',
    icon: 'bowl',
  },
  {
    id: 'pr-presence',
    title: 'github pr presence',
    description: 'live reviewer presence chrome extension built at circle',
    stack: 'chrome extension, typescript',
    icon: 'branch',
  },
  {
    id: 'local-ai',
    title: 'local ai',
    description: 'self-hosting open-weight models on an rtx 5090 with ninfer',
    stack: 'rtx 5090, ninfer',
    icon: 'chip',
  },
];

export const SIDE_QUESTS = [
  'climbed yushan despite having never hiked (highest peak in northeast asia 3952m, almost died 3 times)',
  'solo trips in japanese onsen towns, I love eating',
  'basketball: my dream is to win an intermurals shirt before I graduate, it will happen in fall 2027',
  'I like to sing sad chinese songs',
  'I wanna try wingstop',
  'previous leader of #1 club globally in brawl stars',
] as const;

export const CRAVINGS = [
  'xiaolongbao',
  'matcha but with oat milk (you have to try it with oat milk)',
  'taiwanese beef noodles',
  'very spicy chicken wings 🍗',
  'good value omakase 🍣',
  'a nice flan or pudding',
  'birria tacos',
  'some chutoro',
  'some yellowtail',
  'coffee jelly',
  'tiramisu',
  'crepe cake!',
  'kimchi fried rice',
  'japanese curry',
  'a nice merican smash burger',
  'a nice bento with very balanced meats and vegetables and an overeasy egg on top',
  'peanut noodles :D',
  'burritos kinda like chipotle but spicy',
  'soontofu 🍲',
  'pho tai nam',
  'hotpot!',
  'wagyu but like not a5, just gimme the american or australian kind',
  'scallion pancake with ham cheese and egg',
  'any kind of ramen with thin and chewy noodles',
] as const;

export const SOCIAL_LINKS = {
  emailAddress: 'hkao@uwaterloo.ca',
  email: 'mailto:hkao@uwaterloo.ca',
  github: 'https://github.com/hkao1210',
  linkedin: 'https://www.linkedin.com/in/howard-kao/',
} as const;
