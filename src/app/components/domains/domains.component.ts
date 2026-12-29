import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DOMAINS } from '../../data/domains.data';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-domains',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './domains.component.html',
  styleUrl: './domains.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DomainsComponent {
  protected readonly domains = DOMAINS;
}
