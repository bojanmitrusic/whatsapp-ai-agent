import { ContactsService } from './contacts.service';

describe('ContactsService', () => {
  let contactsService: ContactsService;

  beforeEach(() => {
    contactsService = new ContactsService();
  });

  describe('findAll', () => {
    it('should return all contacts', () => {
      const contacts = contactsService.findAll();

      expect(contacts).toHaveLength(1);
      expect(contacts[0]).toMatchObject({
        id: '1',
        phoneNumber: '+381600000001',
        displayName: 'Demo Contact',
        isAllowed: false,
      });
    });

    it('should return a copy of the contacts array', () => {
      const contacts = contactsService.findAll();

      contacts.pop();

      expect(contactsService.findAll()).toHaveLength(1);
    });
  });
});
