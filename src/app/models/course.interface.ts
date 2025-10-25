// Interface för kursdata från JSON-filen
export interface Course {
    code: string;           // Kurskod (t.ex. "dt057g")
    coursename: string;     // Kursnamn
    progression: 'A' | 'B'; // Progression A eller B
    syllabus: string;       // URL till kursplan
}