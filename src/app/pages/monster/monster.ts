import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-monster',
  imports: [],
  templateUrl: './monster.html',
  styleUrl: './monster.css'
})
export class Monster implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);


  routeSubscription : Subscription | null = null;
  monsterId = signal<number | undefined>(undefined);

  ngOnInit(): void {
   const params = this.route.snapshot.params;

   this.routeSubscription = this.route.params.subscribe(params =>{
    this.monsterId.set(params['id']? parseInt(params['id']): undefined);
   })


    
  }

  next() {
this.router.navigate(['/monster', (this.monsterId() ?? 0) + 1]);
  }

  ngOnDestroy(): void {

    this.routeSubscription?.unsubscribe();
  }

}
