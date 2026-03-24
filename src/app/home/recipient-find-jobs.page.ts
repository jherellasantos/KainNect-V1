import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';

type JobItem = {
  title: string;
  company: string;
  location: string;
  jobType: 'Full-Time' | 'Part-Time';
  pay: string;
  category: string;
};

@Component({
  selector: 'app-recipient-find-jobs',
  standalone: true,
  imports: [CommonModule, IonicModule, RouterLink],
  templateUrl: './recipient-find-jobs.page.html',
  styleUrls: ['./recipient-find-jobs.page.scss'],
})
export class RecipientFindJobsPage implements OnInit {
  selectedJobType = '';

  jobs: JobItem[] = [
    {
      title: 'Kitchen Helper',
      company: 'Jollibee Sampaloc',
      location: 'Sampaloc, Manila',
      jobType: 'Part-Time',
      pay: 'P600/day',
      category: 'Food Industry',
    },
    {
      title: 'Food Server',
      company: 'Lutong Bahay Restaurant',
      location: 'Quiapo, Manila',
      jobType: 'Full-Time',
      pay: 'P500/day',
      category: 'Service',
    },
    {
      title: 'Delivery Rider',
      company: 'Grab Food Partner',
      location: 'Metro Manila',
      jobType: 'Part-Time',
      pay: 'P800/day',
      category: 'Delivery',
    },
  ];

  filteredJobs: JobItem[] = [];

  ngOnInit() {
    const raw = localStorage.getItem('recipientResume');
    if (raw) {
      try {
        const resume = JSON.parse(raw) as { jobType?: string };
        this.selectedJobType = (resume.jobType ?? '').toString();
      } catch {
        this.selectedJobType = '';
      }
    }

    this.filteredJobs = this.jobs.filter((job) => {
      if (!this.selectedJobType) {
        return true;
      }
      return job.jobType.toLowerCase() === this.selectedJobType.toLowerCase();
    });
  }
}
