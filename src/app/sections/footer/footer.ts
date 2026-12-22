import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LaMark } from '../../shared/la-mark';
import { NAV, PROFILE } from '../../data/profile';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LaMark],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly nav = NAV;
  protected readonly links = PROFILE.links;
  protected readonly year = new Date().getFullYear();
}
