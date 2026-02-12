
export interface Program {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface Project {
  title: string;
  category: string;
  imageUrl: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}
