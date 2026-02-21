// alert(), confirm(), prompt(), dialogs/JSalerts
// Refrence :https://testautomationpractice.blogspot.com/

//1. By Default , a dialog are auto - dismissed by playwright so you dont have to handle them
// 2. Howover you register a dialog handler before the action that trigger the dialog to either
// dialog.accept() or dialog.dismiss() it

import { test, expect } from "@playwright/test";

test("Simple dialog", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Register a dialog handler
  page.on("dialog", (dialog) => {
    console.log("Dialog Type :", dialog.type()); // return type of the dialog
    expect(dialog.type()).toContain("alert");
    console.log("Dialog Text :", dialog.message()); // return type of message
    expect(dialog.message()).toContain("I am an alert box!");
    dialog.accept();
  });

  await page.locator("#alertBtn").click(); // open dialog
  await page.waitForTimeout(4000);
});

test("Confirmation dialog", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Register a dialog handler
  page.on("dialog", (dialog) => {
    console.log("Dialog Type :", dialog.type()); // return type of the dialog
    expect(dialog.type()).toContain("confirm");
    console.log("Dialog Text :", dialog.message()); // return type of message
    expect(dialog.message()).toContain("Press a button!");
    // dialog.accept();
    dialog.dismiss();
  });

  await page.locator("#confirmBtn").click(); // open dialog
  const text: string = await page.locator("#demo").innerText();
  console.log("Output text:", text);
  await expect(page.locator("#demo")).toHaveText("You pressed Cancel!");
  //await expect(page.locator("#demo")).toHaveText('You pressed OK!');
  await page.waitForTimeout(4000);
});


test.only("Prompt dialog", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Register a dialog handler
  page.on("dialog", (dialog) => {
    console.log("Dialog Type :", dialog.type()); // return type of the dialog
    expect(dialog.type()).toContain("prompt");
    console.log("Dialog Text :", dialog.message()); // return type of message
    expect(dialog.message()).toContain("Please enter your name:");

    expect(dialog.defaultValue()).toContain("Harry Potter"); // checks default value 
    // dialog.accept();
    dialog.accept('Kumar');
  });

  await page.locator("#promptBtn").click(); // open prompt dialog
  const text: string = await page.locator("#demo").innerText();
  console.log("Output text:", text);
  await expect(page.locator("#demo")).toHaveText("Hello Kumar! How are you today?");
  //await expect(page.locator("#demo")).toHaveText('You pressed OK!');
  await page.waitForTimeout(4000);
});
