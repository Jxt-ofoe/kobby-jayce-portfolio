
export interface Track {
  id: string;
  title: string;
  duration: string;
  audioUrl: string;
  coverUrl: string;
  highlighted?: boolean;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
}
