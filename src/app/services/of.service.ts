import { Injectable } from '@angular/core';
import { filter, map, Observable, of } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class OfService {

numbers$: Observable<number> = of(1,2,3,4,5,6,7,8,9,10).pipe(
  filter(num=> num % 2 === 0)
);

diviSibleBy3$: Observable<number[]> = of([3,6,9,12,15]).pipe(
  map(arr=>{
    return arr
    .filter(num=> num > 6)
    .map(num=> num / 3)

  })
)

OddNum$ :Observable<number> = of(2,3,4,5,6,7,9,13).pipe(
  filter(num=>num % 2 !== 0)
)


actions$:Observable<string[]> = of(['login','logOut','register', 'profile']).pipe(
  map(arr=>{
    return arr.filter(str=>str.includes("o")).map(str=> `The length of ${str} is ${str.length}` )
  })
)

users = [{ id: 1, name: 'Amit', active: true },
  { id: 2, name: 'Neha', active: false },
  { id: 3, name: 'Ravi', active: true }
]

users$:Observable<object> = of(...this.users).pipe(
  filter(user=> user.active)
)


values$:Observable<number> = of(...[500, 1200, 800, 2000]).pipe(
  filter(val=>val > 1000),
  map(price=> price - price * 0.1) 
)
    
Bvalues$:Observable<boolean> = of(...[true, false, true, false]).pipe(
  filter(value=>value),
  map(val=> !val)
 
)

names$:Observable<string> = of(...['Angular', 'React', 'Vue', 'Svelte']).pipe(
  filter(name=> name.length >= 5),
  map(name=> name.toUpperCase())
)

employees = [
  { name: 'Pooja', salary: 25000 },
  { name: 'Rahul', salary: 40000 },
  { name: 'Sneha', salary: 30000 }
];


salary$:Observable<string> = of(...this.employees).pipe(
  filter(emp=>emp.salary >= 30000),
  map(emp=>`${emp.name} - ${emp.salary}`)
)

numbers =  [2, 3, 4, 5, 6, 7, 8, 9, 11];

 isPrime =(num:number):any=>{
  if(num <= 1){
    return false;
  }

  for(let i = 2; i < num; i++){
    if(num % i === 0){
      return false;
    }
  }

  return true
}

primeNum$:Observable<number[]> = of(this.numbers).pipe(
  map(arr=> arr.filter(this.isPrime))
)

  constructor() { }

}
