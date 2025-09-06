import { bootstrapApplication } from '@angular/platform-browser';
import { UserList } from './app/user-list/user-list';
import { appConfig } from './app/app.config';

bootstrapApplication(UserList, appConfig)
  .catch(err => console.error(err));
