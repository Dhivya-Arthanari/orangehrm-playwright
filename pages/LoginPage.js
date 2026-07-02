import { BasePage } from '../pages/BasePage.js';
import {test,expect} from "@playwright/test";
export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
        this.userName=page.locator("//input[@name='username']");
        this.password=page.locator("//input[@name='password']");
        this.loginBtn=page.locator("//button[@type='submit']");
        this.errorMessage=page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']")
    }
    async login(username,password){
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }
    async verifyErrorMessage(){
    await expect(this.errorMessage).toBeVisible();
    }
}