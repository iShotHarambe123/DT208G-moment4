import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../models/course.interface';

@Injectable({
    providedIn: 'root'
})
export class CourseService {
    // URL till JSON-filen med kursdata
    private readonly apiUrl = 'https://webbutveckling.miun.se/files/ramschema.json';

    constructor(private http: HttpClient) { }

    // Hämtar alla kurser från webbtjänsten
    getCourses(): Observable<Course[]> {
        return this.http.get<Course[]>(this.apiUrl);
    }
}