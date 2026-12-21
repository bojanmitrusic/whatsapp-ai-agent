import { Injectable } from '@nestjs/common';
import { Contact } from './contact.interface';

@Injectable()
export class ContactsService {
  private readonly contacts: Contact[] = [
    {
      id: '1',
      phoneNumber: '+381600000001',
      displayName: 'Demo Contact',
      isAllowed: false,
      createdAt: new Date('2026-10-19T12:00:00.000Z'),
      updatedAt: new Date('2026-10-19T12:00:00.000Z'),
    },
  ];

  findAll(): Contact[] {
    return [...this.contacts];
  }
}
