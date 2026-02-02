import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TrainerService } from '../trainer-dashboard';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-trainer-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trainers-list.html',
  styleUrls: ['./trainers-list.css']
})
export class TrainersList implements OnInit {
  trainers: any[] = [];
  filteredTrainers: any[] = [];
  loading = true;
  error: string | null = null;

  // Search and filters
  searchText = '';
  titleFilter = '';
  selectedSkills: string[] = [];
  selectedExperience: string[] = [];
  selectedRoles: string[] = [];

  // UI state
  skillsOpen = false;
  experienceOpen = true;
  roleOpen = true;

  // Filter options
  allSkills: string[] = [];
  experienceOptions = ['0-2', '3-5', '6-9', '10+'];
  roleOptions = ['Technical Trainer', 'Developer', 'DevOps', 'Data Science', 'Mobile', 'UI/UX'];

  // Fallback data (instant render)
  private fallbackTrainers = [
    {
      id: 1,
      name: 'John Doe',
      title: 'Senior Technical Trainer',
      experience: 6,
      skills: ['Angular', 'Java', 'Spring Boot', 'REST APIs', 'Docker', 'AWS']
    },
    {
      id: 2,
      name: 'Alice Smith',
      title: 'Full-Stack Developer & Mentor',
      experience: 8,
      skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'PostgreSQL', 'Kubernetes']
    },
    {
      id: 3,
      name: 'Bob Lee',
      title: 'DevOps & Cloud Architect',
      experience: 10,
      skills: ['Terraform', 'AWS', 'Azure', 'CI/CD', 'Python', 'Go']
    },
    {
      id: 4,
      name: 'Emily Chen',
      title: 'Data Science & ML Engineer',
      experience: 5,
      skills: ['Python', 'TensorFlow', 'Pandas', 'Scikit-Learn', 'SQL', 'Tableau']
    },
    {
      id: 5,
      name: 'David Kumar',
      title: 'Mobile App Developer',
      experience: 7,
      skills: ['Flutter', 'Dart', 'React Native', 'Firebase', 'Swift', 'Kotlin']
    },
    {
      id: 6,
      name: 'Sophia Turner',
      title: 'UI/UX Designer & Frontend Dev',
      experience: 6,
      skills: ['Figma', 'Adobe XD', 'JavaScript', 'Vue.js', 'Sass', 'Accessibility']
    }
  ];

  constructor(private trainerService: TrainerService, private router: Router) {}

  ngOnInit(): void {
    // Show fallback instantly
    this.trainers = this.fallbackTrainers;
    this.filteredTrainers = [...this.trainers];
    this.extractFilterOptions();
    this.loading = false;

    // Fetch fresh data in background
    this.trainerService.getAllTrainers().subscribe({
      next: (data) => {
        this.trainers = Array.isArray(data) ? data : [];
        this.filteredTrainers = [...this.trainers];
        this.extractFilterOptions();
        console.log('Trainers list loaded from API:', data);
      },
      error: (err) => {
        console.error('Failed to load trainers list, using fallback:', err);
        this.error = 'Failed to load trainers from API. Showing cached data.';
      }
    });
  }

  private extractFilterOptions(): void {
    const skillSet = new Set<string>();
    this.trainers.forEach(t => t.skills?.forEach((s: string) => skillSet.add(s)));
    this.allSkills = Array.from(skillSet).sort();
  }

  applyFilters(): void {
    this.filteredTrainers = this.trainers.filter(trainer => {
      // Search text (name)
      const matchesSearch = !this.searchText
        || trainer.name.toLowerCase().includes(this.searchText.toLowerCase());

      // Title filter
      const matchesTitle = !this.titleFilter
        || trainer.title.toLowerCase().includes(this.titleFilter.toLowerCase());

      // Skills
      const matchesSkills = this.selectedSkills.length === 0
        || this.selectedSkills.some(skill => trainer.skills?.includes(skill));

      // Experience
      const matchesExperience = this.selectedExperience.length === 0
        || this.selectedExperience.some(range => {
          if (range === '0-2') return trainer.experience >= 0 && trainer.experience <= 2;
          if (range === '3-5') return trainer.experience >= 3 && trainer.experience <= 5;
          if (range === '6-9') return trainer.experience >= 6 && trainer.experience <= 9;
          if (range === '10+') return trainer.experience >= 10;
          return false;
        });

      // Role (keywords in title)
      const matchesRole = this.selectedRoles.length === 0
        || this.selectedRoles.some(role => {
          const title = trainer.title.toLowerCase();
          if (role === 'Technical Trainer') return title.includes('trainer');
          if (role === 'Developer') return title.includes('developer');
          if (role === 'DevOps') return title.includes('devops');
          if (role === 'Data Science') return title.includes('data') || title.includes('ml');
          if (role === 'Mobile') return title.includes('mobile');
          if (role === 'UI/UX') return title.includes('ui') || title.includes('ux');
          return false;
        });

      return matchesSearch && matchesTitle && matchesSkills && matchesExperience && matchesRole;
    });
  }

  onSkillToggle(skill: string, event: any): void {
    if (event.target.checked) {
      this.selectedSkills.push(skill);
    } else {
      this.selectedSkills = this.selectedSkills.filter(s => s !== skill);
    }
    this.applyFilters();
  }

  onExperienceToggle(range: string, event: any): void {
    if (event.target.checked) {
      this.selectedExperience.push(range);
    } else {
      this.selectedExperience = this.selectedExperience.filter(r => r !== range);
    }
    this.applyFilters();
  }

  onRoleToggle(role: string, event: any): void {
    if (event.target.checked) {
      this.selectedRoles.push(role);
    } else {
      this.selectedRoles = this.selectedRoles.filter(r => r !== role);
    }
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchText = '';
    this.titleFilter = '';
    this.selectedSkills = [];
    this.selectedExperience = [];
    this.selectedRoles = [];
    this.applyFilters();
  }

  goToTrainer(id: number): void {
    this.router.navigate(['/trainer', id]);
  }
}
