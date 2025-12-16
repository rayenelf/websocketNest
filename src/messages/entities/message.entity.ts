export class Message {
  id: number;
  content: string;
  status: string;
  timestamp: Date;

  constructor(id: number, content: string, status: string) {
    this.id = id;
    this.content = content;
    this.status = status;
    this.timestamp = new Date();
  }
}
