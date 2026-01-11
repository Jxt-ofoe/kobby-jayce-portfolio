
import { Track, GalleryImage, SocialLink } from './types';

// Replace with actual number (format: 233...)
export const WHATSAPP_NUMBER = '233270549964'; 

export const TRACKS: Track[] = [
  {
    id: '1',
    title: '',
    duration: '3:45',
    audioUrl: '/songs/KOBBY JAYCE - Medikal flow 2026-01-01 17_33.m4a',
    coverUrl: '/pics/WhatsApp Image 2026-01-11 at 10.28.36_37421a8c.jpg',
    highlighted: true,
  },
  {
    id: '2',
    title: '',
    duration: '4:12',
    audioUrl: '/songs/WhatsApp Audio 2026-01-11 at 10.57.49_5948d323.mp3',
    coverUrl: '/pics/whatsapp image 2024-06-12 at 12.23.45 pm.jpeg',
    highlighted: true,
  },
  {
    id: '3',
    title: '',
    duration: '3:20',
    audioUrl: '',
    coverUrl: '/pics/WhatsApp Image 2026-01-11 at 10.28.36_37421a8c.jpg',
  },
  {
    id: '4',
    title: '',
    duration: '3:58',
    audioUrl: '',
    coverUrl: '',
  }
];

export const GALLERY: GalleryImage[] = [
  { id: 'g1', url: '/pics/WhatsApp Image 2026-01-11 at 10.28.36_37421a8c.jpg', caption: 'Anniversary Main Stage' },
  { id: 'g2', url: '/pics/WhatsApp Image 2026-01-11 at 10.28.36_747af48f.jpg', caption: 'Stage Energy' },
  { id: 'g3', url: '/pics/WhatsApp Image 2026-01-11 at 10.28.36_a94e315e.jpg', caption: 'The Spotlight' },
  { id: 'g4', url: '/pics/WhatsApp Image 2026-01-11 at 10.28.36_ca490d74.jpg', caption: 'Studio Session' },
  { id: 'g5', url: '/pics/WhatsApp Image 2026-01-11 at 10.28.37_dd97c5f8.jpg', caption: 'Live Atmosphere' },
  { id: 'g6', url: '/pics/WhatsApp Image 2026-01-11 at 10.28.37_ea3683d7.jpg', caption: 'Crowd Connection' }
];

export const SOCIALS: SocialLink[] = [
  {
    platform: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61582061797825',
    iconName: 'facebook'
  },
  {
    platform: 'TikTok',
    url: 'https://www.tiktok.com/@kobbyjayce5?_r=1&_t=ZM-92gdnajF2pH',
    iconName: 'video'
  },
  {
    platform: 'Audiomack',
    url: 'https://audiomack.com/bornon2005',
    iconName: 'music'
  }
];
