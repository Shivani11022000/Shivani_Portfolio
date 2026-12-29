import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, SOCIAL_LINKS } from '../../data/contact.data';
import { PROFILE } from '../../data/profile.data';
import { PRIMARY_SKILLS } from '../../data/skills.data';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, IconComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  protected readonly profile = PROFILE;
  protected readonly contact = CONTACT;
  protected readonly skills = PRIMARY_SKILLS;
  protected readonly socialLinks = SOCIAL_LINKS;
}
