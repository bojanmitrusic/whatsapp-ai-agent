import { Test, TestingModule } from '@nestjs/testing';
import { ContactsController } from './contacts.controller';
import { ContactsService } from './contacts.service';

describe('ContactsController', () => {
  let contactsController: ContactsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ContactsController],
      providers: [ContactsService],
    }).compile();

    contactsController = module.get<ContactsController>(ContactsController);
  });

  describe('findAll', () => {
    it('should return contacts from ContactsService', () => {
      const contacts = contactsController.findAll();

      expect(contacts).toHaveLength(1);
      expect(contacts[0].displayName).toBe('Demo Contact');
    });
  });
});
