import { expect } from "@playwright/test";
export class PIMPage {
  constructor(page) {
    this.addbtn=page.getByRole('button',{name:'Add'});
    this.fname=page.getByPlaceholder('First Name');
    this.lname=page.getByPlaceholder('Last Name');
    this.saveBtn=page.getByRole('button',{name:'Save'});
    this.employeeName = page.getByPlaceholder('Type for hints...');
    this.srhbtn= page.getByRole('button', { name: 'Search' });
    this.srhrec=page.locator('.oxd-table-body')
  }
  async addEmployee(fname,lname){
    await this.addbtn.click();
    await this.fname.fill(fname);
    await this.lname.fill(lname);
    await this.saveBtn.click();
  }
  async searchEmployee(fname){
    await this.employeeName.first().fill(fname);
    await this.srhbtn.click();
    await expect(this.srhrec.getByText(fname).first()).toBeVisible();
  } 
}