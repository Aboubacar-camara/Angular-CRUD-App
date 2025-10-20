import { Address } from './../interfaces/address.interface';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AddressService {

  // hard-coded array of contacts
  addressArray: Address[] = [
    { Id: 1, FirstName: 'Ousmane', LastName: 'Seye', Phone: '77 987 49 88', Address: 'Rufisque' },
    { Id: 2, FirstName: 'Mame', LastName: 'Diarra', Phone: '78 543 66 43', Address: 'Parcelle' },
    { Id: 3, FirstName: 'Khadija', LastName: 'Mbaye', Phone: '77 342 65 89', Address: 'Pikine' },
    { Id: 3, FirstName: 'Sokhna', LastName: 'Aicha', Phone: '76 345 21 34', Address: 'Dakar' },
    { Id: 3, FirstName: 'Maimouna', LastName: 'Seck', Phone: '77 349 00 98', Address: 'Thiaroye' },
    { Id: 3, FirstName: 'Astou', LastName: 'Ndiaye', Phone: '76 908 27 55', Address: 'Tengueith' },
    { Id: 3, FirstName: 'Mame', LastName: 'Mbacke', Phone: '75 321 56 90', Address: 'Parcelle' },
    { Id: 3, FirstName: 'Yaoudou', LastName: 'Samake', Phone: '77 856 44 09', Address: 'Rufisque' },
  ]

  constructor() {
  }

  getContacts() {
    return this.addressArray;
  }

  deleteContact(id: number) {
    const index = this.addressArray.findIndex(contact => contact.Id == id);
    this.addressArray.splice(index, 1);
    return this.addressArray;
  }

  updateContact(contact: Address) {
    const index = this.addressArray.findIndex(c => c.Id == contact.Id);
    this.addressArray[index].FirstName = contact.FirstName;
    this.addressArray[index].LastName = contact.LastName;
    this.addressArray[index].Phone = contact.Phone;
    this.addressArray[index].Address = contact.Address;
  }

  createContact(contact: Address) {

    // find highest id
    var highestId = 0;
    this.addressArray.forEach(contactObject => {
      if (contactObject.Id > highestId) {
        highestId = contactObject.Id;
      }
    });

    // add new contact object to array
    this.addressArray.push({
      Id: highestId + 1,
      FirstName: contact.FirstName,
      LastName: contact.LastName,
      Phone: contact.Phone,
      Address: contact.Address
    });

  }
}


