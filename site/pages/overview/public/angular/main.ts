import { Component, provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CfButton } from 'design-system/angular';

@Component({
  selector: 'app-root',
  imports: [CfButton],
  template: `
    <div class="cf-cluster">
      <cf-button (click)="save()">Save</cf-button>
      <cf-button variant="secondary" (click)="cancel()">Cancel</cf-button>
    </div>
  `,
})
class App {
  save() {
    console.log('Saved');
  }
  cancel() {
    console.log('Cancelled');
  }
}

bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] }).catch(console.error);
