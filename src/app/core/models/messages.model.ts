export interface IMessage {
  _id: string,
  name: string,
  email: string,
  subject: string,
  message: string,
  read: boolean
  isMe: boolean
}

export interface IMe{
  _id: string
  email: string,
  phone: string,
  location: string,
  linkedinURL: string,
  isMe: boolean
}
