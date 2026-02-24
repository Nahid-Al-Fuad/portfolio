import { computed, Injectable, signal } from '@angular/core';
import type { Project } from '../models/project.models';
import type { Service } from '../models/service.models';

@Injectable({
  providedIn: 'root',
})
export class PortfolioDataService {
  private projects = signal<Project[]>([
    {
      id: 'keyboard-masters',
      name: 'Personal Project',
      title: 'Keyboard Masters',
      description:
        'Keyboard Masters is an advanced typing test and practice tool designed to enhance typing speed and accuracy. Featuring a vast dataset of diverse words and extensive customizability options, it provides a personalized learning experience for users of all skill levels.',
      image: 'https://images.unsplash.com/photo-1529236183275-4fdcf2bc987e',
    },
    {
      id: 'converter',
      name: 'Udemy Course Project',
      title: 'Currency Converter',
      description:
        'This project is an interactive and user-friendly currency converter web application. It allows users to convert between multiple currencies. The interface is designed for ease of use, providing quick and accurate currency conversions with a sleek and modern design.',
      image: 'https://images.unsplash.com/photo-1515606378517-3451a4fa2e12',
    },
  ]);

  private services = signal<Service[]>([
    {
      id: 'custom-web',
      title: 'Custom Website Development',
      description:
        'Our custom website development service is designed to bring your unique vision to life. We create tailor-made websites that align with your brand identity and business goals. Whether you need a simple informational site or a complex web application, we use the latest design trends to ensure your website stands out and provides an exceptional user experience.',
    },
    {
      id: 'full-stack',
      title: 'Full Stack Application Development',
      description:
        'Our full stack application development service covers everything from front-end user interfaces to back-end server management. We build powerful, scalable web applications tailored to your specific needs. Using the latest technologies and frameworks, we ensure your application is robust, secure, and performs optimally.',
    },
    {
      id: 'blog-design',
      title: 'Modern Blog Design',
      description:
        'Enhance your online presence with our modern blog design service. We specialize in creating visually appealing and user-friendly blogs that keep your audience engaged. From personal blogs to professional content platforms, we focus on clean, responsive designs that adapt seamlessly to any device.',
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Solutions',
      description:
        'Expand your business with our comprehensive e-commerce solutions. We build robust online stores that are secure, scalable, and easy to manage. Our e-commerce websites come equipped with all the features you need to succeed, including product management, payment gateways, and customer management tools.',
    },
  ]);

  allProjects = computed(() => this.projects());
  allServices = computed(() => this.services());
}
