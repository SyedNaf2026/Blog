export interface ReactionsModel {
  likes: number;
  dislikes: number;
}

export interface BlogModel {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: ReactionsModel;
  views: number;
}