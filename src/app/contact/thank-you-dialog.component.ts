import { Component } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-thank-you-dialog',
  standalone: true,
  imports: [MatDialogModule],
  template: `<div class="thank-you-dialog">
    <h1 mat-dialog-title>Thank you for your comment</h1>
    <div mat-dialog-actions>
      <button mat-button mat-dialog-close>Close</button>
    </div>
  </div>`
  ,styleUrls: ['./thank-you-dialog.component.css']
})
export class ThankYouDialogComponent {}
