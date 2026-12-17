// filename: GrammarFullPage.spec.js

import { test } from '@playwright/test';
import * as XLSX from 'xlsx';

// Array to store report data
let reportData = [];


// Grammar check function using LanguageTool API
async function checkGrammar(text) {
    
  const response = await fetch("https://api.languagetool.org/v2/check", {
    
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      text: text,
      language: "en-US"
    })
  });

  return await response.json();
}

// Function to log and push into Excel report
async function reportGrammar(sectionName, texts) {
  console.log(`\n========== 📌 ${sectionName} ==========\n`);

  for (let i = 0; i < texts.length; i++) {
    const text = texts[i].trim();
    if (!text) continue;

    console.log(`🔹 ${sectionName} ${i + 1}: "${text}"`);

    const grammarResult = await checkGrammar(text);

    if (grammarResult.matches.length > 0) {
      grammarResult.matches.forEach((issue, j) => {
        console.log(
          `   ⚠️ ${j + 1}. ${issue.message} | Suggestions: ${issue.replacements
            ?.map(r => r.value)
            .join(", ")}`
        );
      });

      // Add Fail entry in report
      reportData.push({
        Section: sectionName,
        Content: text,
        Status: "❌ Grammar Issues",
        Issues: grammarResult.matches.map(m => m.message).join("; "),
        Suggestions: grammarResult.matches
          .flatMap(m => m.replacements.map(r => r.value))
          .join(", ")
      });
    } else {
      console.log("   ✅ No grammar issues");

      // Add Pass entry in report
      reportData.push({
        Section: sectionName,
        Content: text,
        Status: "✅ Pass",
        Issues: "None",
        Suggestions: "N/A"
      });
    }
  }
}

test.describe('Full Homepage Content Grammar Report', () => {
  test('Check grammar of all homepage content', async ({ page }) => {
    await page.goto('https://bigbearvans.com/');

    console.log("\n========== 📝 FULL HOMEPAGE GRAMMAR REPORT ==========\n");

    // Headings
    const headings = await page.locator('h1, h2, h3').allInnerTexts();
    await reportGrammar("Headings", headings);

    // Paragraphs
    const paragraphs = await page.locator('p').allInnerTexts();
    await reportGrammar("Paragraphs", paragraphs);

    // Buttons & CTA links
    const buttons = await page.locator('button, a').allInnerTexts();
    await reportGrammar("Buttons / CTAs", buttons);
    // Capture image alt text
const imageAlts = await page.locator('img').evaluateAll(imgs =>
  imgs.map(img => img.alt).filter(alt => alt && alt.trim() !== "")
);
await reportGrammar("Image Alt Text", imageAlts);

// Capture overlay texts (common case: div or span inside clickable cards over images)
const overlayTexts = await page.locator('div, span').allInnerTexts();
const filteredOverlays = overlayTexts
  .map(t => t.trim())
  .filter(t => t.length > 0 && t.split(" ").length > 1); // exclude single letters/nonsense

await reportGrammar("Image Overlay Text", filteredOverlays);

    // Q/A Section (if available)
    const qaLocator = page.locator('section:has-text("Q")');
    if (await qaLocator.count() > 0) {
      const qaText = await qaLocator.innerText();
      await reportGrammar("Q/A Section", [qaText]);
    } else {
      console.log("\n⚠️ Q/A section not found on page.");
    }

    console.log("\n========== ✅ END OF REPORT ==========\n");
  });

  // After all tests: save Excel report
  test.afterAll(async () => {
    const worksheet = XLSX.utils.json_to_sheet(reportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Grammar Report");

    XLSX.writeFile(workbook, "BBV_FullPage_Grammar_Report.xlsx");
    console.log("📊 Excel report saved: BBV_FullPage_Grammar_Report.xlsx");
  });
});
