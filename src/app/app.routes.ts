import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'introone',
    loadComponent: () => import('./features/introscreens/introone/introone.page').then( m => m.IntroonePage)
  },
  {
    path: '',
    loadComponent: () => import('./features/splash/splash/splash.component').then( m => m.SplashComponent)
  },
  {
  path: 'introscreens/introone',
  loadComponent: () =>
    import('./features/introscreens/introone/introone.page').then(m => m.IntroonePage)
},
  {
    path: 'introtwo',
    loadComponent: () => import('./features/introscreens/introtwo/introtwo.page').then( m => m.IntrotwoPage)
  },
  {
    path: 'introthree',
    loadComponent: () => import('./features/introscreens/introthree/introthree.page').then( m => m.IntrothreePage)
  },
  {
  path: 'login/mobilenumber',
  loadComponent: () =>
    import('./features/login/mobilenumber/mobilenumber.component').then(m => m.MobilenumberComponent)
},
  {
    path: 'verifycode',
    loadComponent: () =>
      import('./features/login/verifycode/verifycode.component').then(m => m.VerifycodeComponent)
  },
];
