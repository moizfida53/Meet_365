import { Routes } from '@angular/router';
import { LoginComponent } from '../login/login';
import { Dashboard } from './dashboard/dashboard';
import { MeetingDetailsComponent } from './new-meeting/meeting-details/meeting-details';
import { AgendaItemsComponent } from './new-meeting/agenda-items/agenda-items';
import { InvitationMessageComponent } from './new-meeting/invitation-message/invitation-message';
import { NewMeeting } from './new-meeting/new-meeting';
import { MeetingPlannedComponent } from './meeting-planned/meeting-planned';
import { AddedDocuments } from './added-documents/added-documents';
import { AllMeetingsComponent } from './all-meetings/all-meetings';
import { MeetingDashboardComponent } from '../meeting-dashboard/meeting-dashboard';
import { ShareMeetingDocumentsComponent } from './share-meeting/share-meeting';

export const routes: Routes = [
  {
    path:"",
    component:ShareMeetingDocumentsComponent,
    title:"Login Page"
  },

    {
    path:"dashboard",
    component:Dashboard,
    title:"Dashboard"
  },
        {
    path:"new-meeting",
    component:NewMeeting,
    children:[
            {
    path:"meeting-details",
    component:MeetingDetailsComponent,
    title:"meeting-details"
  },
      {
    path:"agenda-items",
    component:AgendaItemsComponent,
    title:"agenda items"
  },
      {
    path:"invitation-Message",
    component:InvitationMessageComponent,
    title:"invitation message"
  }
    ]
  },

  {
    path:"meeting-planned",
    component:MeetingPlannedComponent,
  },

    {
    path:"added-documents",
    component:AddedDocuments,
  },
    {
    path:"all-meetings",
    component:AllMeetingsComponent,
  },
  {
    path:"meeting-dashboard",
    component:MeetingDashboardComponent
  }
];
