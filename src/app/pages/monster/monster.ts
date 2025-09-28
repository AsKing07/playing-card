import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MonsterType } from '../../utils/monster.utils';
import { PlayingCard } from "../../components/playing-card/playing-card";
import { MonsterService } from '../../services/monster/monster';
import { Monster as MonsterModel } from '../../models/monster.model';

@Component({
  selector: 'app-monster',
  imports: [ReactiveFormsModule, PlayingCard],
  templateUrl: './monster.html',
  styleUrl: './monster.css'
})
export class Monster implements OnInit, OnDestroy {

  private readonly monsterService = inject(MonsterService);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  private routeSubscription: Subscription | null = null;
  private formValuesSubscription: Subscription | null = null;

  

  formGroup = this.fb.group({
    name: ['', [Validators.required]],
    image: ['', [Validators.required]],
    type: [MonsterType.ELECTRIC, [Validators.required]],
    hp: [0, [Validators.required, Validators.min(1), Validators.max(200)]],
    figureCaption: ['', [Validators.required]],
    attackName: ['', [Validators.required]],
    attackStrength: [0, [Validators.required, Validators.min(1), Validators.max(200)]],
    attackDescription: ['', [Validators.required]]
  });

  monsterTypes = Object.values(MonsterType);
  monster: MonsterModel = new MonsterModel();
  monsterId = signal<number | undefined>(undefined);
  isEditMode = signal<boolean>(false);

  ngOnInit(): void {
    this.initializeFormSubscription();
    this.initializeRouteSubscription();
  }

  private initializeFormSubscription(): void {
    this.formValuesSubscription = this.formGroup.valueChanges.subscribe(
      data => {
        this.monster = Object.assign(new MonsterModel(), data);
      }
    );
  }

  private initializeRouteSubscription(): void {
    this.routeSubscription = this.route.params.subscribe(params => {
      const idParam = params['id'];
      
      if (idParam) {
        const id = parseInt(idParam, 10);
        this.loadExistingMonster(id);
      } else {
        this.initializeNewMonster();
      }
    });
  }

  private loadExistingMonster(id: number): void {
    this.monsterId.set(id);
    this.isEditMode.set(true);
    
    const existingMonster = this.monsterService.get(id);
    
    if (existingMonster) {
      this.monster = existingMonster;
      this.formGroup.patchValue(existingMonster);
    } else {
      console.error(`Monster avec l'ID ${id} non trouvé`);
      this.router.navigate(['/home']);
    }
  }

  private initializeNewMonster(): void {
    this.monsterId.set(undefined);
    this.isEditMode.set(false);
    this.monster = new MonsterModel();
    this.formGroup.patchValue(this.monster);
  }

  navigateBack(): void {
    this.router.navigate(['/home']);
  }

  isFieldValid(fieldName: string): boolean {
    const formControl = this.formGroup.get(fieldName);
    return formControl?.invalid && (formControl?.dirty || formControl?.touched) || false;
  }

  onFileChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const files = target.files;
    
    if (files?.length) {
      const file = files[0];
      const reader = new FileReader();
      
      reader.onload = () => {
        this.formGroup.patchValue({
          image: reader.result as string
        });
      };
      
      reader.readAsDataURL(file);
    }
  }

  submit(event: Event): void {
    event.preventDefault();
    
    if (this.formGroup.invalid) {
      this.markAllFieldsAsTouched();
      return;
    }

    const formData = this.formGroup.value;
    const monsterToSave = Object.assign(new MonsterModel(), formData);

    if (this.isEditMode()) {
      // Mode édition : mise à jour d'un monstre existant
      monsterToSave.id = this.monsterId()!;
      this.monsterService.update(monsterToSave);
    } else {
      // Mode création : ajout d'un nouveau monstre
      this.monsterService.add(monsterToSave);
    }

    this.navigateBack();
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.formGroup.controls).forEach(key => {
      this.formGroup.get(key)?.markAsTouched();
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    this.formValuesSubscription?.unsubscribe();
  }

}
