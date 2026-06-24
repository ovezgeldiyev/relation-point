export interface ISidebarItem {
  id: string;
  initials: string;
  avatar?: string;
  name: string;
  color: string;
  bg: string;
  members?: number;
}
export interface ISuggestionItem {
  id: string;
  text: string;
}
export interface IDiscoverItem {
  id: string;
  initials?: string;
  avatar?: string;
  name: string;
  trees: number;
  link: string;
  color: string;
  bg: string;
}
