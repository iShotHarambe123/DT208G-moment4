import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.interface';

// Vilka fält som kan sorteras
type SortField = 'code' | 'coursename' | 'progression';

@Component({
    selector: 'app-course-table',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './course-table.component.html',
    styleUrls: ['./course-table.component.scss']
})
export class CourseTableComponent implements OnInit {
    // Alla kurser från API:et
    courses = signal<Course[]>([]);
    // Sökterm för filtrering
    searchTerm = signal<string>('');
    // Vilket fält som sorteras på
    sortField = signal<SortField>('code');
    // Laddningsstatus
    loading = signal<boolean>(true);
    // Felmeddelande
    error = signal<string | null>(null);

    // Beräknar filtrerade och sorterade kurser automatiskt
    filteredAndSortedCourses = computed(() => {
        let result = this.courses();

        // Filtrera baserat på sökterm
        const search = this.searchTerm().toLowerCase();
        if (search) {
            result = result.filter(course =>
                course.code.toLowerCase().includes(search) ||
                course.coursename.toLowerCase().includes(search)
            );
        }

        // Sortera kurser
        const field = this.sortField();
        result.sort((a, b) => {
            return a[field].localeCompare(b[field]);
        });

        return result;
    });

    constructor(private courseService: CourseService) { }

    ngOnInit(): void {
        this.loadCourses();
    }

    // Laddar kurser från webbtjänsten
    loadCourses(): void {
        this.loading.set(true);
        this.error.set(null);

        this.courseService.getCourses().subscribe({
            next: (courses) => {
                this.courses.set(courses);
                this.loading.set(false);
            },
            error: (err) => {
                this.error.set('Kunde inte ladda kursdata. Försök igen senare.');
                this.loading.set(false);
                console.error('Fel vid laddning av kurser:', err);
            }
        });
    }

    // Hanterar ändringar i sökfältet
    onSearchChange(event: Event): void {
        const target = event.target as HTMLInputElement;
        this.searchTerm.set(target.value);
    }

    // Sorterar tabellen efter valt fält
    sortBy(field: SortField): void {
        this.sortField.set(field);
    }
}