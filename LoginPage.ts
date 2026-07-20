export class LoginPage {
    username: string
    password: string
    loginButton: string

    constructor() {
        this.username = "#user-name";
        this.password = "#password";
        this.loginButton = "#login-button";
    }
    // Method to perform login action
    async login(page: any, username: string, password: string) {
        await page.goto('https://www.saucedemo.com/');
        await page.fill(this.username, username);
        await page.fill(this.password, password);
        await page.click(this.loginButton);
    }
}