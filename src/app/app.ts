import { Component } from '@angular/core';
import { CourseTableComponent } from './components/course-table/course-table.component';

@Component({
  selector: 'app-root',
  imports: [CourseTableComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'Ramschema - Webbutvecklingsprogrammet';
}
