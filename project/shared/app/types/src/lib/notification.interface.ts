export interface Notification {
  id?: string;
  postId: string;
  title: string;
  announceText?: string;
  type: string;
  createdAt?: Date;
  sent: boolean;
}
