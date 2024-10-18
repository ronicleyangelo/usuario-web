import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FaConfig, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconModule } from './icon/icon.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    IconModule,
    FontAwesomeModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers:[
  ]
})
export class AppComponent {
  title = 'crud_usuario';

  constructor(
    faConfig: FaConfig
  ) {
    faConfig.defaultPrefix = 'fas'
  }
}
