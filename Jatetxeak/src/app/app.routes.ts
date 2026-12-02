import { Routes } from '@angular/router';
import { JatetxeZerrenda } from './jatetxe-zerrenda/jatetxe-zerrenda';
import { JatetxeXehetasunak } from './jatetxe-xehetasunak/jatetxe-xehetasunak';

export const routes: Routes = [
    {path: "", component: JatetxeZerrenda, title: "Zerrenda"},
    {path: "xehetasunak/:id", component: JatetxeXehetasunak, title: "Xehetasunak"}
];
