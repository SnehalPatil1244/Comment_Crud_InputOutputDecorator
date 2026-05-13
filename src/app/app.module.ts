import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CommentDashboardComponent } from './Shared/Component/comment-dashboard/comment-dashboard.component';
import { CommentFormComponent } from './Shared/Component/comment-form/comment-form.component';
import { CommentCardComponent } from './Shared/Component/comment-card/comment-card.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './Shared/Material/material.module';
import { uuidserive } from './Shared/Service/uuid.service';
import { GetConfirmationComponent } from './Shared/Component/get-confirmation/get-confirmation.component';

@NgModule({
  declarations: [
    AppComponent,
    CommentDashboardComponent,
    CommentFormComponent,
    CommentCardComponent,
    GetConfirmationComponent
    
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
