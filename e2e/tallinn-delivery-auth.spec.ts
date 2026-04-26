import {expect, test} from "@playwright/test";

//const TD_URL = 'https://fe-delivery.tallinn-learning.ee';
import { faker } from '@faker-js/faker'
import 'dotenv/config'

const APP_URL = process.env.APP_URL;
const randomUsername = faker.internet.username ();
const randomPassword = faker.internet.password ()

test.beforeEach(async({ page }) => {
    // await page.goto(TD_URL);
    await page.goto(APP_URL);
    await page.waitForLoadState('networkidle');
})

test ('TD negative aut test', async ({ page })=> {
    // const username = page.locator('#username')
    // const password = page.locator('#password')
    // const signInButton = page.locator('[data-name="signIn-button"]')
    // const errorPopup = page.locator ('[data-name="authorizationError-popup"]')
    //
    //
    // await username.fill ('user3');
    // await password.fill ('hbcvhdbvhdfvbhdf');
    // await signInButton.click ();
    // await expect(errorPopup).toBeVisible();

    const username = page.locator('#username')
    const password = page.locator('#password')
    const signInButton = page.locator('[data-name="signIn-button"]')
    const errorPopup = page.locator ('[data-name="authorizationError-popup"]')

    await username.fill(randomUsername);
    await password.fill(randomPassword);
    await signInButton.click ();
    await expect (errorPopup).toBeVisible();
});

