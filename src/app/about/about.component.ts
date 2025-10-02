import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  profile = {
    name: 'Olabode Emmanuel Ebiniyi',
    title: 'Graphics/UI/UX Designer | Computer Systems and Software Undergraduate',
    summary: 'In the bustling digital realms where code dances with creativity, there lived a visionary named Olabode Emmanuel Ebiniyi. He was a wanderer of virtual worlds, a craftsman who wove threads of innovation into the fabric of technology. From the earliest whispers of his curiosity, Olabode found himself enchanted by the art of blending human intuition with machine precision. Picture him as a digital alchemist, transforming blank canvases into vibrant interfaces that spoke to the soul—user experiences so intuitive they felt like old friends, guiding hands through the chaos of apps and screens.'
  };

  education = {
    degree: 'BSc in Computer Systems and Software (In Progress)',
    university: 'Kazakh British Technical University'
  };

  skills = {
    programming: 'Python, C++, Java, Kotlin, HTML, CSS, React',
    designTools: 'Adobe Photoshop, Adobe Illustrator, Figma',
    developmentTools: 'Visual Studio Code, PyCharm, IntelliJ, WebStorm',
    specializations: 'Android Development, UI/UX Design, Prototyping, Graphic Design'
  };

  certifications = {
    link: 'https://drive.google.com/drive/folders/1-ce_dw31Y7deLZozm5FRHlhoSVff_NWL?usp=sharing'
  };

  projects = [
    { name: 'Access Bank Pension App', details: ['Created the user interface for the pension management app, focusing on usability and aesthetic appeal.'] },
    { name: 'Veritas Glanvills Pension', details: ['Developed intuitive and visually appealing screens for the app to ensure seamless user navigation.', 'Selected color schemes, typography, and layouts that enhanced the overall user experience.', 'Designed interactive elements, including buttons and icons, and conducted usability testing to refine the design based on user feedback.'] },
    { name: 'Agro App - Greenmart Tech NG', details: ['Designed the user interface for an agriculture-focused mobile application, enhancing user experience and visual appeal.', 'Conducted user testing to ensure optimal usability and accessibility.'] },
    { name: 'Real Estate E-commerce Platform', details: ['Developed wireframes and high-fidelity prototypes for a real estate e-commerce app.', 'Collaborated with developers to integrate user feedback into the final product.'] },
    { name: 'Academic Research: Advancing Supply Chain with Blockchain-Backed Explainable AI', details: ['Authored a research paper on using blockchain and AI for transparent supply chain management.', 'Demonstrated the potential for technology to solve real-world problems in logistics and finance.'] }
  ];

  volunteerExperience = [
    { role: 'Designer/Social Media Manager', org: 'Hult Prize', details: ['Designed promotional materials and managed social media content for the Hult Prize events.'] },
    { role: 'Designer/Coordinator', org: 'DoTheDream Youth Development Initiative', details: ['Coordinated youth programs and designed multimedia content for social media advertising.'] }
  ];

  achievements = [
    'Google Certified Digital Marketer',
    'Academic Publication: Co-authored a book chapter - Advancing Supply Chain with Blockchain-Backed Explainable AI',
    'Volunteer Leadership: Active role in youth development and entrepreneurship initiatives.'
  ];

  interests = [
    'Human-Centric Design, Blockchain, FinTech, Clean Tech, Mobile Application Development',
    'Human-Machine Interaction, Machine-to-Machine, Artificial Intelligence'
  ];
}