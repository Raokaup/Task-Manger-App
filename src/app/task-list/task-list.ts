
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList{
  tasks:string[]=["Running","Reading","Sleeping"];

  newTask:string='';
  addTask(){
    if (this.newTask.trim() !==""){
      this.tasks.push(this.newTask);
      this.newTask="";
    }
  }
  deleteTask(taskIndex:number){
    this.tasks.splice(taskIndex,1);
  }

}
