export type Kind = 'Lost' | 'Found';
export type Status = 'Open' | 'Claim pending' | 'Returned';

export interface Claim {
  text: string;
  created: number;
}

export interface Item {
  id: string;
  title: string;
  kind: Kind;
  category: string;
  status: Status;
  location: string;
  date: string;
  description: string;
  color: string;
  brand: string;
  image?: string;
  created: number;
  claim?: Claim;
}

export interface Notice {
  id: string;
  title: string;
  body: string;
  read: boolean;
  created?: number;
  itemId?: string;
}

export interface Draft {
  title: string;
  category: string;
  location: string;
  date: string;
  description: string;
  color: string;
  brand: string;
}
