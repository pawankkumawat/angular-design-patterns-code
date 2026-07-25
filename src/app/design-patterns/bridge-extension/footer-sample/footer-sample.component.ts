import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { AllMaterialModule } from 'src/app/angular-material/all-material-module';
import { FOOTER_SAMPLE_TOKEN, IFooterSample, NEXT_TOKEN } from '../footer-sample.token';

@Component({
  selector: 'app-footer-sample',
  imports: [AllMaterialModule],
  templateUrl: './footer-sample.component.html',
  styleUrl: './footer-sample.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterSampleComponent {
  private readonly host = inject(FOOTER_SAMPLE_TOKEN) as IFooterSample;
  public readonly next1 = inject(NEXT_TOKEN, { optional: true });
  // readonly stepNext = input<boolean>(true);
  save(): void {
    this.host.save();
  }

  discard(): void {
    this.host.discard();
  }

  refresh(): void {
    this.host.refresh();
  }
  next(): void {
    this.next1?.next();
    // No-op since this is the last step
  }
}
