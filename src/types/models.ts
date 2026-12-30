
export interface Group {
  id: string;
  name: string;
  location: string;
}

export interface Member {
    id: string;
    groupId: string;
    name: string;
}