export interface Pet {
  id: string;
  type: 'Dog' | 'Cat';
  name: string;
  breed: string;
  age: string;
  distance: string;
  location: string;
  gender: 'Male' | 'Female';
  weight: string;
  color: string;
  images: string[];
  description: string;
  tags: { icon: string; label: string }[];
  shelter: {
    name: string;
    address: string;
    mapImage: string;
  };
  status: 'Available' | 'In Process' | 'Adopted';
  isNew?: boolean;
}

export interface Message {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  time: string;
  unread?: boolean;
  petContext?: string;
  petName?: string;
  isReply?: boolean;
}

export type Screen = 'ONBOARDING' | 'HOME' | 'DETAILS' | 'FAVORITES' | 'MESSAGES' | 'PROFILE' | 'APPLICATION';
