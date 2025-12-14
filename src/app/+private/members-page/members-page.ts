import { Component, inject, OnInit } from '@angular/core';
import { MembersService } from './members-service';

@Component({
  selector: 'app-members-page',
  imports: [],
  templateUrl: './members-page.html',
  styleUrl: './members-page.scss',
})
export class MembersPage  implements OnInit{
ngOnInit(): void {
  this.memberRefresh();
}
member:MemberItem[]=[];
membersService= inject(MembersService);
memberRefresh(){
  this.member=this.membersService.list();
}
  add() {
 this.membersService.add({ id: 116, firstname: 'الهه', lastname: 'آقایی', nationality: 4045573789});
 this.memberRefresh();
}
}
export interface MemberItem {
  id: number;
  firstname: string;
  lastname: string;
  nationality: number;

}