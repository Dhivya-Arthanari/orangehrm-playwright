import { test, expect } from "@playwright/test";
export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.admin = page.locator('span:has-text("Admin")');
    //this.pim=page.locator('span:has-text("PIM")');
    this.pim = page.getByRole('link', { name: 'PIM' });
    this.info = page.locator('span:has-text("My Info")');
    this.adminheader = page.getByRole('heading', { name: 'Admin' });
    this.pimheader = page.getByRole('heading', { name: 'PIM' });
    this.infoheader = page.getByRole('heading', { name: 'PIM' });
  }
  async navigateToAdmin() {
    await this.admin.click();
    await expect(this.adminheader).toBeVisible();;
    await expect(this.page).toHaveURL(/admin/);
  }
  async navigateToPIM()  {
    await this.pim.click();
    await expect(this.pimheader).toBeVisible();;
    await expect(this.page).toHaveURL(/pim/);
  }
  async navigateToMyInfo()   {
    await this.info.click();
    await expect(this.infoheader).toBeVisible();;
    await expect(this.page).toHaveURL(/viewPersonalDetails/);

  }
}
