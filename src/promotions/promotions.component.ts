import { Component, OnInit } from '@angular/core';

type WeekType = 'I' | 'II' | 'III' | 'IV';

interface LeaderboardEntry {
  customerId: number;
  loginName: string;
  place: number;
  week: WeekType;
}

@Component({
  selector: 'app-promotions',
  templateUrl: './promotions.component.html',
  styleUrls: ['./promotions.component.css'],
  standalone: false
})
export class PromotionsComponent implements OnInit {
  
  wheelNumber: number | null = null;
  errorMessage: string = '';
  rotation: number = 0;
  isSpinning: boolean = false;
  
  leaderboardData: LeaderboardEntry[] = [];
  filteredLeaderboard: LeaderboardEntry[] = [];
  activeFilter: WeekType | 'ALL' = 'ALL';
  weekFilters: Array<WeekType | 'ALL'> = ['I', 'II', 'III', 'IV', 'ALL'];

  ngOnInit(): void {
    this.generateLeaderboardData();
    this.filterLeaderboard('ALL');
  }

  spinWheel(): void {
    if (this.wheelNumber === null || this.wheelNumber < 1 || this.wheelNumber > 10) {
      this.errorMessage = 'აღნიშნული სექტორი ვერ მოიძებნა';
      return;
    }

    this.errorMessage = '';
    this.isSpinning = true;
    const kutxe = 360 / 10; 
    const samizne = -((this.wheelNumber - 1) * kutxe + 18);
    const currentPosition = this.rotation % 360;
    let sxv = samizne - currentPosition;
    const spins = 5;
    const totalRotation = -(spins * 360) + sxv;
    this.rotation += totalRotation;
    setTimeout(() => {
      this.isSpinning = false;
    }, 3000);
  }

  generateLeaderboardData(): void {
    const weeks: WeekType[] = ['I', 'II', 'III', 'IV'];
   const names = [
  'User1', 'User2', 'User3', 'User4', 'User5',
  'User6', 'User7', 'User8', 'User9', 'User10',
  'User11', 'User12', 'User13', 'User14', 'User15'
];
    this.leaderboardData = [];
    let entryId = 1;
    
    weeks.forEach(week => {
      for (let i = 1; i <= 15; i++) {
        this.leaderboardData.push({
          customerId: Math.floor(Math.random() * 100000) + 10000,
          loginName: names[Math.floor(Math.random() * names.length)] + '_' + entryId,
          place: i,
          week: week
        });
        entryId++;
      }
    });
    
    this.leaderboardData.sort(() => Math.random() - 0.5);
  }

  filterLeaderboard(filter: WeekType | 'ALL'): void {
    this.activeFilter = filter;
    
    if (filter === 'ALL') {
      this.filteredLeaderboard = [...this.leaderboardData];
    } else {
      this.filteredLeaderboard = this.leaderboardData.filter(entry => entry.week === filter);
    }
    
    this.filteredLeaderboard.sort((a, b) => a.place - b.place);
  }

  isActiveFilter(filter: WeekType | 'ALL'): boolean {
    return this.activeFilter === filter;
  }
}