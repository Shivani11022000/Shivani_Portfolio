import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCES } from '../../data/experience.data';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  protected readonly experiences = EXPERIENCES;
}
