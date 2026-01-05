import { Routes } from '@angular/router';

// Pages / Components
import { LoginComponent } from './login/login';
import { PlannerDashboardComponent } from './planner/planner-dashboard';
import { AdminDashboardComponent } from './admin/admin-dashboard';
import { ProductComponent } from './product/product';
import { Workorder } from './workorder/workorder';
import { ProductionTrackingPage } from './planner/production-tracking.component';
import { QualityCheck } from './quality-check/quality-check';
import { ManufacturingAnalyticsPage } from './admin/manufacturing-analytics.component';

// Guards
import { authGuard } from './guards/auth.guard';
import { plannerGuard } from './guards/planner.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'planner',
        component: PlannerDashboardComponent,
        canActivate: [authGuard, plannerGuard],
        children: [
            { path: '', redirectTo: 'work-orders', pathMatch: 'full' },
            { path: 'product-master', component: ProductComponent, data: { heading: 'Product Master' } },
            { path: 'work-orders', component: Workorder, data: { heading: 'Work Orders' } },
            { path: 'production-status', component: ProductionTrackingPage, data: { heading: 'Production Status' } },
            { path: 'analytics', component: ManufacturingAnalyticsPage, data: { heading: 'Analytics' } }
        ]
    },
    {
        path: 'admin',
        component: AdminDashboardComponent,
        canActivate: [authGuard, adminGuard],
        children: [
            { path: '', redirectTo: 'quality-control', pathMatch: 'full' },
            { path: 'quality-control', component: QualityCheck, data: { heading: 'Quality Control' } },
            { path: 'analytics', component: ManufacturingAnalyticsPage, data: { heading: 'Analytics' } }
        ]
    },
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: '/login'
    }
];
