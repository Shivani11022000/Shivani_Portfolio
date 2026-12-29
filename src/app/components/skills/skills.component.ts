import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ADDITIONAL_EXPOSURE, PRIMARY_SKILLS, SKILL_GROUPS } from '../../data/skills.data';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  protected readonly primarySkills = PRIMARY_SKILLS;
  protected readonly groups = SKILL_GROUPS;
  protected readonly additional = ADDITIONAL_EXPOSURE;
}
