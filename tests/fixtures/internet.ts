import { test as base, expect } from '@playwright/test';
import { FormsPage } from '../pages/forms.page';
import { TablesPage } from '../pages/tables.page';
import { DialogsPage } from '../pages/dialogs.page';
import { FilesPage } from '../pages/files.page';
import { WindowsPage } from '../pages/windows.page';
import { DynamicPage } from '../pages/dynamic.page';
type Pages={forms:FormsPage;tables:TablesPage;dialogs:DialogsPage;
  files:FilesPage;windows:WindowsPage;dynamic:DynamicPage};
export const test=base.extend<Pages>({
  forms:async ({page},use)=>{await use(new FormsPage(page));},
  tables:async ({page},use)=>{await use(new TablesPage(page));},
  dialogs:async ({page},use)=>{await use(new DialogsPage(page));},
  files:async ({page},use)=>{await use(new FilesPage(page));},
  windows:async ({page},use)=>{await use(new WindowsPage(page));},
  dynamic:async ({page},use)=>{await use(new DynamicPage(page));}
});
export {expect};
