import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { TrainerService } from '../trainer-dashboard';

@Component({
  selector: 'app-trainer-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trainer-dashboard.html',
  styleUrls: ['./trainer-dashboard.css']
})
export class TrainerDashboard implements OnInit {
  trainer: any;
  loading = true;
  error: string | null = null;

  get totalEarnings(): string {
    if (!this.trainer?.pastExperience) return '$0';
    const total = this.trainer.pastExperience.reduce((sum: number, exp: any) => {
      const num = parseInt(exp.earnings?.replace(/[$,]/g, '') || '0');
      return sum + num;
    }, 0);
    return `$${total.toLocaleString()}`;
  }

  // Per-ID fallback data (instant render for any ID)
  private getFallbackTrainer(id: number) {
    const fallbacks: Record<number, any> = {
      1: {
        name: 'John Doe',
        title: 'Senior Technical Trainer',
        experience: 6,
        skills: ['Angular', 'Java', 'Spring Boot', 'REST APIs', 'Docker', 'AWS'],
        projects: [
          { name: 'Learning Management System', description: 'Designed and delivered a scalable LMS platform for online training and assessments.' },
          { name: 'Enterprise Web Application', description: 'Built a full-stack enterprise web application with Angular frontend and Java backend.' },
          { name: 'Cloud Deployment Automation', description: 'Automated CI/CD pipelines and cloud deployments using Docker and AWS.' }
        ],
        resume: 'assets/resume/john-resume.pdf',
        pastExperience: [
          { company: 'Tech Academy', role: 'Lead Trainer', duration: '2021-2024', earnings: '$120,000', trainings: 48, rating: 4.8 },
          { company: 'EduCorp', role: 'Senior Trainer', duration: '2019-2021', earnings: '$95,000', trainings: 32, rating: 4.6 }
        ]
      },
      2: {
        name: 'Alice Smith',
        title: 'Full-Stack Developer & Mentor',
        experience: 8,
        skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'PostgreSQL', 'Kubernetes'],
        projects: [
          { name: 'E-Commerce Platform', description: 'Led the development of a modern e-commerce platform with React and Node.js.' },
          { name: 'Real-Time Analytics Dashboard', description: 'Built a real-time analytics dashboard using WebSocket and GraphQL.' },
          { name: 'Microservices Migration', description: 'Migrated a monolith to microservices on Kubernetes.' }
        ],
        resume: 'assets/resume/alice-resume.pdf',
        pastExperience: [
          { company: 'DevWorks', role: 'Full-Stack Mentor', duration: '2020-2024', earnings: '$130,000', trainings: 55, rating: 4.9 },
          { company: 'StartupHub', role: 'Frontend Lead', duration: '2018-2020', earnings: '$105,000', trainings: 28, rating: 4.7 }
        ]
      },
      3: {
        name: 'Bob Lee',
        title: 'DevOps & Cloud Architect',
        experience: 10,
        skills: ['Terraform', 'AWS', 'Azure', 'CI/CD', 'Python', 'Go'],
        projects: [
          { name: 'Infrastructure as Code', description: 'Implemented IaC with Terraform across multi-cloud environments.' },
          { name: 'Zero Trust Security', description: 'Designed and deployed a zero-trust security framework.' },
          { name: 'Auto-Scaling Platform', description: 'Built an auto-scaling platform for containerized workloads.' }
        ],
        resume: 'assets/resume/bob-resume.pdf',
        pastExperience: [
          { company: 'CloudOps Inc', role: 'DevOps Trainer', duration: '2019-2024', earnings: '$140,000', trainings: 62, rating: 4.9 },
          { company: 'InfraTech', role: 'Cloud Architect', duration: '2016-2019', earnings: '$115,000', trainings: 41, rating: 4.8 }
        ]
      },
      4: {
        name: 'Emily Chen',
        title: 'Data Science & ML Engineer',
        experience: 5,
        skills: ['Python', 'TensorFlow', 'Pandas', 'Scikit-Learn', 'SQL', 'Tableau'],
        projects: [
          { name: 'Customer Churn Prediction', description: 'Built a machine learning model to predict customer churn with 85% accuracy.' },
          { name: 'Sales Forecasting Dashboard', description: 'Developed an interactive dashboard for sales forecasting using Tableau and Python.' },
          { name: 'Recommendation Engine', description: 'Implemented a collaborative filtering recommendation engine for an e-commerce platform.' }
        ],
        resume: 'assets/resume/emily-resume.pdf',
        pastExperience: [
          { company: 'DataLabs', role: 'ML Trainer', duration: '2021-2024', earnings: '$125,000', trainings: 38, rating: 4.7 },
          { company: 'Analytics Pro', role: 'Data Scientist', duration: '2019-2021', earnings: '$100,000', trainings: 22, rating: 4.5 }
        ]
      },
      5: {
        name: 'David Kumar',
        title: 'Mobile App Developer',
        experience: 7,
        skills: ['Flutter', 'Dart', 'React Native', 'Firebase', 'Swift', 'Kotlin'],
        projects: [
          { name: 'Fitness Tracking App', description: 'Led the development of a cross-platform fitness tracking app with Flutter.' },
          { name: 'E-Commerce Mobile App', description: 'Built a fully-featured e-commerce mobile app using React Native and Firebase.' },
          { name: 'Social Media Integration', description: 'Integrated social media login and sharing features in multiple mobile apps.' }
        ],
        resume: 'assets/resume/david-resume.pdf',
        pastExperience: [
          { company: 'MobilityWorks', role: 'Mobile Trainer', duration: '2020-2024', earnings: '$118,000', trainings: 44, rating: 4.6 },
          { company: 'AppStudio', role: 'Senior Mobile Dev', duration: '2018-2020', earnings: '$96,000', trainings: 27, rating: 4.5 }
        ]
      },
      6: {
        name: 'Sophia Turner',
        title: 'UI/UX Designer & Frontend Dev',
        experience: 6,
        skills: ['Figma', 'Adobe XD', 'JavaScript', 'Vue.js', 'Sass', 'Accessibility'],
        projects: [
          { name: 'Design System Library', description: 'Created a comprehensive design system and component library for a large enterprise.' },
          { name: 'Mobile Banking Redesign', description: 'Redesigned the mobile banking app UX, improving user satisfaction by 30%.' },
          { name: 'Accessible Web App', description: 'Built an accessible web app compliant with WCAG 2.1 AA standards.' }
        ],
        resume: 'assets/resume/sophia-resume.pdf',
        pastExperience: [
          { company: 'DesignHub', role: 'UX Trainer', duration: '2021-2024', earnings: '$110,000', trainings: 36, rating: 4.8 },
          { company: 'PixelPerfect', role: 'Senior UI Designer', duration: '2019-2021', earnings: '$92,000', trainings: 24, rating: 4.6 }
        ]
      }
    };
    return fallbacks[id] || fallbacks[1];
  }

  constructor(
    private trainerService: TrainerService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? +idParam : 1;

    // Show fallback data instantly for any ID
    this.trainer = this.getFallbackTrainer(id);
    this.loading = false;

    // Try to fetch fresh data in the background
    this.trainerService.getTrainer(id).subscribe({
      next: (data) => {
        this.trainer = Array.isArray(data) ? data[0] : data;
        console.log(`Trainer ${id} loaded from API:`, data);
      },
      error: (err) => {
        console.error(`Failed to load trainer ${id} from API:`, err);
        this.error = `Failed to load trainer profile from API.`;
        // Keep fallback data shown
      }
    });
  }

  logout(): void {
    console.log('Logging out...');
    this.router.navigate(['/login']);
  }
}
