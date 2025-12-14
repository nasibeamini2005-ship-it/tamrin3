import { Injectable } from '@angular/core';
import { MemberItem } from './members-page';

@Injectable({
  providedIn: 'root',
})
export class MembersService {
   
   private member: MemberItem[] = [
    { id: 110, firstname: 'نگار', lastname: 'احدی', nationality: 4051574047 },
    { id: 111, firstname: 'بهار', lastname: 'یاوری', nationality: 4051573447 },
    { id: 112, firstname: 'سحر', lastname: 'بهمنی', nationality: 4041573447 },
    { id: 113, firstname: 'مونا', lastname: 'محمدی', nationality: 4045573447 },
    { id: 114, firstname: 'سنا', lastname: 'حسنی', nationality: 4045573478 }
   
  ];
  list() {
    return [...this.member]
   }
    add(item: MemberItem) {
       this.member.push(item);
     }
}
