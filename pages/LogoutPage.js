class LogoutPage {

    constructor(page){
        this.page = page;

        this.logoutLink = page.locator('.ico-logout');
        this.loginLink = page.locator('.ico-login');
    }

    async logout(){
        await this.logoutLink.click();
    }

    async isLoginVisible(){
        return await this.loginLink.isVisible();
    }

}

module.exports = LogoutPage;