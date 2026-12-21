import { Controller, Get } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { Contact } from './contact.interface';

@Controller('contacts')
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  @Get()
  findAll(): Contact[] {
    return this.contactsService.findAll();
  }
}
