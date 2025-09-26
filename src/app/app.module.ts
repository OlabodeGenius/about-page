import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { CommonModule./app.moduleom '@angular/common';
import { AppComponent } from './app.component'; // Import the new root component
import { AboutComponent } from './about/about.component'; // Correct import path
import { routes } from './app.routes'; // Assume routes file exists

@NgModule({
  declarations: [AppComponent, AboutComponent], // Declare valid components
  imports: [
    BrowserModule,
    CommonModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }