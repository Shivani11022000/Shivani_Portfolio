import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CONTACT, CONTACT_METHODS } from '../../data/contact.data';
import { PROFILE } from '../../data/profile.data';
import { ContactMethod } from '../../models/portfolio.models';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  protected readonly profile = PROFILE;
  protected readonly resumeFile = CONTACT.resumeFile;
  protected readonly methods = CONTACT_METHODS;
  protected readonly primary = CONTACT_METHODS[0];

  /** Label of the last copied item, and a message for screen readers. */
  protected readonly copied = signal<string | null>(null);
  protected readonly status = signal('');

  protected async copy(method: ContactMethod): Promise<void> {
    const text = method.external ? method.href : method.value;
    try {
      await navigator.clipboard.writeText(text);
      this.copied.set(method.label);
      this.status.set(`${method.label} copied`);
    } catch {
      this.copied.set(null);
      this.status.set(`Copying is blocked by your browser. ${method.label}: ${text}`);
    }
  }
}
