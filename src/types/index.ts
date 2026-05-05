export interface User {
  id: string;
  name: string;
  location: string;
  avatar: string;
  bio: string;
}

export interface Photo {
  id: string;
  userId: string;
  url: string;
  title: string;
}
