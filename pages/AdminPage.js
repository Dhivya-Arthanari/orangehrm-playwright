import { expect } from "@playwright/test";
export class AdminPage {
  constructor(page) {
    this.usernameInput = page.locator('input.oxd-input').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.records = page.locator('.oxd-table-body');
    
  }

  async searchUser(username) {
    await this.usernameInput.fill(username);
    await this.searchButton.click();
  }
  async verifySearchResult(username) {
    await expect(this.records).toContainText(username);
  }
 
}