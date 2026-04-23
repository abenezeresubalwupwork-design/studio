
export type User = {
  id: string;
  name: string;
  email: string;
  balance: number;
  referralCode: string;
  avatar: string;
};

export type Friend = {
  id: string;
  name: string;
  joinDate: string;
  avatar: string;
};

export const INITIAL_USER: User = {
  id: "U1024",
  name: "Alex Johnson",
  email: "alex@example.com",
  balance: 2450.75,
  referralCode: "ALEX75",
  avatar: "https://picsum.photos/seed/user1/100/100",
};

export const INITIAL_FRIENDS: Friend[] = [
  { id: "F1", name: "Sarah Miller", joinDate: "2024-03-15", avatar: "https://picsum.photos/seed/sarah/100/100" },
  { id: "F2", name: "David Chen", joinDate: "2024-03-20", avatar: "https://picsum.photos/seed/david/100/100" },
  { id: "F3", name: "Jessica Alba", joinDate: "2024-04-02", avatar: "https://picsum.photos/seed/jessica/100/100" },
];

export const ALL_USERS: User[] = [
  INITIAL_USER,
  { id: "U1025", name: "Sarah Miller", email: "sarah@example.com", balance: 120.50, referralCode: "SARAH12", avatar: "https://picsum.photos/seed/sarah/100/100" },
  { id: "U1026", name: "David Chen", email: "david@example.com", balance: 5000.00, referralCode: "DAVID50", avatar: "https://picsum.photos/seed/david/100/100" },
  { id: "U1027", name: "Jessica Alba", email: "jessica@example.com", balance: 340.00, referralCode: "JESS34", avatar: "https://picsum.photos/seed/jessica/100/100" },
];
