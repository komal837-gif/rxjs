import { Component, OnInit } from '@angular/core';
import { OfService } from 'src/app/services/of.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit{
evenNum:Array<number> = []
oddNum:Array<number> = []
divisibleBy3:Array<number> = []
action:Array<string> = []
active:Array<any>= []
values:number[] = [];
conversion:boolean[] = []
name:string[] = []
employee:string[] = []
primeNum:number[] = []

  constructor(private ofSevice:OfService) { }

  ngOnInit(): void {
    
    this.ofSevice.numbers$.subscribe(data=>{
      console.log(data);
      this.evenNum.push(data);
    })

    this.ofSevice.diviSibleBy3$.subscribe(data=>{
      console.log(data)
    })

    this.ofSevice.OddNum$.subscribe(data=>{
      console.log(data)
      this.oddNum.push(data)
    })

    this.ofSevice.diviSibleBy3$.subscribe(data=>{
      this.divisibleBy3 = data
    })

    this.ofSevice.actions$.subscribe(data=>{
      this.action = data
    })

    this.ofSevice.users$.subscribe(data=>{
      this.active.push(data)
      
    })

    this.ofSevice.values$.subscribe(values=>{
      this.values.push(values)
    })

    this.ofSevice.Bvalues$.subscribe(val=>{
      this.conversion.push(val)
    })

    this.ofSevice.names$.subscribe(data=>{
      this.name.push(data)
    })

    this.ofSevice.salary$.subscribe(data=>{
      this.employee.push(data)
    })

    this.ofSevice.primeNum$.subscribe(data=>{
      this.primeNum = data
    })

  }

 
}
