import { ChangeDetectionStrategy, Component, EventEmitter, inject, Output } from '@angular/core';
import { FOOTER_TOKEN, IFooter } from '../token';

import { AllMaterialModule } from 'src/app/angular-material/all-material-module';

@Component({
  selector: 'app-footer',
  imports: [AllMaterialModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  comp:IFooter = inject(FOOTER_TOKEN);
  // @Output() onSave = new EventEmitter<string>();
  // @Output() onDiscard = new EventEmitter<string>()
  // @Output() onRefresh = new EventEmitter<string>();
  save() {
    // this.onSave.emit('save');
    console.log('Footer save');
    this.comp.save();
  }
  discard() {
    // this.onDiscard.emit('discard');
    console.log('Footer discard');
    this.comp.discard();
  }
  refresh() {
    // this.onRefresh.emit('refresh');
    console.log('Footer refresh');
    this.comp.refresh();
  }

}
