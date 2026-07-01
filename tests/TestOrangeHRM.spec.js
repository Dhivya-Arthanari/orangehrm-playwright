import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage.js';
import {LoginPage} from '../pages/LoginPage.js'
import { DashboardPage } from '../pages/DashboardPage.js';
import { AdminPage } from '../pages/AdminPage.js';
import { PIMPage } from '../pages/PIMPage.js';
test.describe('OrangeHRM',()=>{
    let basePage;
    let loginPage;
    let dashboardPage;
    let adminPage;
    let pimPage;
    test.beforeEach(async ({ page }) => {
        basePage = new BasePage(page);
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        adminPage=new AdminPage(page);
        pimPage=new PIMPage(page);
        await basePage.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  });

    test('Launch and login', async ({ page }) => {
        await loginPage.login('Admin','admin123');
        await expect(page).toHaveURL(/dashboard/);  
    })
    test('Verify Invalid Login',async ({page})=>{
        await loginPage.login('Admins','admin123');
        await loginPage.verifyErrorMessage();
    })
    test('Verify Navigation Between Modules',async({page})=>{
        await loginPage.login('Admin','admin123');
        await dashboardPage.navigateToAdmin() ;
        await dashboardPage.navigateToPIM();
        await dashboardPage.navigateToMyInfo() ;
    })
    test('Search User in Admin Module',async({page})=>{
        await loginPage.login('Admin','admin123');
        await dashboardPage.navigateToAdmin() ;
        await adminPage.searchUser('Admin');
        await adminPage.verifySearchResult('Admin');
    } )
    test('Add New Employee',async({page})=>{
        await loginPage.login('Admin','admin123');
        await dashboardPage.navigateToPIM() ;
        await pimPage.addEmployee('John','Tester')
    } )
    test.only('Verify Employee Search',async ({page})=>{
        await loginPage.login('Admin','admin123');
        await dashboardPage.navigateToPIM() ;
        await pimPage.addEmployee('John','Tester')
        await dashboardPage.navigateToPIM();
        await pimPage.searchEmployee('John')
    })
})