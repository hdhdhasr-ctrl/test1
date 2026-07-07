// src/data.ts
import { Service, TeamMember, GalleryItem } from './types';

export const SERVICES: Service[] = [
  // Strzyżenie i stylizacja damska
  {
    id: 's1',
    name: 'Strzyżenie damskie z modelowaniem',
    price: '140 - 180 zł',
    duration: '60 min',
    description: 'Mycie z masażem głowy, indywidualna konsultacja, strzyżenie oraz profesjonalna stylizacja.',
    category: 'Strzyżenie i stylizacja'
  },
  {
    id: 's2',
    name: 'Modelowanie / Stylizacja okolicznościowa',
    price: '90 - 150 zł',
    duration: '45 min',
    description: 'Ekskluzywne ułożenie włosów, fale, loki lub eleganckie wygładzenie na specjalne okazje.',
    category: 'Strzyżenie i stylizacja'
  },
  {
    id: 's3',
    name: 'Upięcie wieczorowe / Ślubne',
    price: '180 - 280 zł',
    duration: '90 min',
    description: 'Artystyczne upięcie dopasowane do urody, kreacji oraz charakteru uroczystości.',
    category: 'Strzyżenie i stylizacja'
  },

  // Koloryzacja
  {
    id: 's4',
    name: 'Koloryzacja jednolita',
    price: '220 - 290 zł',
    duration: '120 min',
    description: 'Pokrycie odrostu lub całościowa koloryzacja z użyciem najwyższej klasy bezamoniakowych farb.',
    category: 'Koloryzacja'
  },
  {
    id: 's5',
    name: 'Balayage / Refleksy / Sombre / Ombre',
    price: '320 - 450 zł',
    duration: '180 min',
    description: 'Zaawansowane techniki rozjaśniania dające naturalny, wielowymiarowy efekt muśnięcia słońcem.',
    category: 'Koloryzacja'
  },
  {
    id: 's6',
    name: 'Dekoloryzacja / Metamorfoza koloru',
    price: '450 - 650 zł',
    duration: '210 min',
    description: 'Bezpieczne przejście z ciemnych tonów do jasnych wraz z głęboką rekonstrukcją włosa.',
    category: 'Koloryzacja'
  },

  // Pielęgnacja i rekonstrukcja
  {
    id: 's7',
    name: 'Rytuał pielęgnacyjny Kerastase / Kevin Murphy',
    price: '120 - 180 zł',
    duration: '45 min',
    description: 'Głęboko nawilżająca, odżywcza lub regenerująca ampułka dobrana do potrzeb Twoich włosów pod sauną ozonową.',
    category: 'Pielęgnacja'
  },
  {
    id: 's8',
    name: 'Zabieg Botox na włosy',
    price: '200 - 300 zł',
    duration: '90 min',
    description: 'Intensywna odbudowa struktury włosa, wygładzenie, blask i zabezpieczenie przed puszeniem.',
    category: 'Pielęgnacja'
  },

  // Usługi męskie i Barber
  {
    id: 's9',
    name: 'Strzyżenie męskie klasyczne',
    price: '70 - 90 zł',
    duration: '45 min',
    description: 'Mycie z masażem, precyzyjne cięcie nożyczkami i maszynką, stylizacja z doborem kosmetyków.',
    category: 'Barber & Men'
  },
  {
    id: 's10',
    name: 'Combo (Strzyżenie włosów + broda)',
    price: '130 - 160 zł',
    duration: '75 min',
    description: 'Kompleksowy rytuał strzyżenia włosów oraz golenia lub konturowania brody z gorącym ręcznikiem.',
    category: 'Barber & Men'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 't1',
    name: 'Aleksandra Nowak',
    role: 'Założycielka & Senior Stylistka',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    description: 'Z ponad 12-letnim doświadczeniem w wiodących salonach, specjalizuje się w geometrycznych strzyżeniach damskich oraz nowoczesnych technikach balayage. Jej misją jest wydobycie naturalnego piękna z każdego rodzaju włosów.',
    instagram: 'https://instagram.com/znkstudio'
  },
  {
    id: 't2',
    name: 'Marek Wiśniewski',
    role: 'Master Barber & Stylista męski',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    description: 'Wirtuoz męskich cięć i pielęgnacji zarostu. Zwolennik klasycznej szkoły barberskiej połączonej z nowoczesnymi trendami. Sprawi, że wizyta w salonie będzie chwilą prawdziwego męskiego relaksu.',
    instagram: 'https://instagram.com/znkstudio'
  },
  {
    id: 't3',
    name: 'Julia Kowalska',
    role: 'Ekspert ds. Koloryzacji & Pielęgnacji',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600',
    description: 'Zakochana w niuansach kolorystycznych. Przeprowadza spektakularne metamorfozy bez uszczerbku na kondycji włosa. Specjalistka od trójwymiarowych blondów i lśniących czekolad.',
    instagram: 'https://instagram.com/znkstudio'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    imageUrl: 'https://images.unsplash.com/photo-1605497746444-ac9db453f4a6?auto=format&fit=crop&q=80&w=800',
    category: 'color',
    title: 'Wielowymiarowy Balayage'
  },
  {
    id: 'g2',
    imageUrl: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800',
    category: 'cut',
    title: 'Precyzyjny Bob'
  },
  {
    id: 'g3',
    imageUrl: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=800',
    category: 'style',
    title: 'Fale Hollywoodzkie'
  },
  {
    id: 'g4',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800',
    category: 'groom',
    title: 'Klasyczne Strzyżenie & Beard Trim'
  },
  {
    id: 'g5',
    imageUrl: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800',
    category: 'color',
    title: 'Platynowy Blond & Stylizacja'
  },
  {
    id: 'g6',
    imageUrl: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&q=80&w=800',
    category: 'cut',
    title: 'Lekkie Strzyżenie Damskie'
  }
];

export const BUSINESS_HOURS = [
  { day: 'Poniedziałek - Piątek', hours: '09:00 - 20:00' },
  { day: 'Sobota', hours: '09:00 - 15:00' },
  { day: 'Niedziela', hours: 'Zamknięte' }
];

export const CONTACT_INFO = {
  phone: '+48 732 123 456',
  phoneClean: '+48732123456',
  email: 'znkstudio.gm@gmail.com',
  address: 'ul. Koszykowa 15, 00-560 Warszawa',
  instagram: 'https://instagram.com/znkstudio',
  facebook: 'https://facebook.com/znkstudio'
};
