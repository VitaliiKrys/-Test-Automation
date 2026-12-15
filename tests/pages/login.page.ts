import { type Page } from '@playwright/test';
export class LoginPage {
  constructor(private readonly page: Page) {}
  private get username() { return this.page.getByPlaceholder('Username'); }
  private get password() { return this.page.getByPlaceholder('Password'); }
  private get submit() { return this.page.getByRole('button', {name:'Login'}); }
  get catalogTitle() { return this.page.getByText('Products',{exact:true}); }
  get error() { return this.page.getByTestId('error'); }
  async open() { await this.page.goto('/'); }
  async loginAs(user: string, password: string, noWaitAfter=false) {
    await this.username.fill(user);
    await this.password.fill(password);
    await this.submit.click({noWaitAfter});
  }
}
