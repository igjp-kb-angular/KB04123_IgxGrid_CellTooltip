import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxCellTemplateDirective, IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent, IgxCellTemplateDirective],
})
export class Home {
  protected readonly data = DATA;
}
