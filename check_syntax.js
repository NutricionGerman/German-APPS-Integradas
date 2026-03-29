const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const htmlPath = 'c:\\Users\\germa\\Downloads\\peso\\peso.html';
const jsPath = 'c:\\Users\\germa\\Downloads\\peso\\temp_debug.js';

try {
    const html = fs.readFileSync(htmlPath, 'utf8');
    // Simple regex to extract the main script block
    // Assuming it's the last large script block or we look for the one with firebase config
    const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
    
    // We want the MAIN script, which is likely the last or largest one.
    // The previous scripts are CDNs (src=...). They don't have content.
    // So we look for a script tag WITHOUT src.
    
    // Better regex for determining script content
    const mainScriptMatch = html.match(/<script>\s*\/\/ Eliminamos imports([\s\S]*?)<\/script>/);

    if (mainScriptMatch && mainScriptMatch[1]) {
        fs.writeFileSync(jsPath, mainScriptMatch[1]);
        console.log("Script extracted to " + jsPath);
        
        exec(`node -c "${jsPath}"`, (error, stdout, stderr) => {
            if (error) {
                console.error(`Syntax Error Found:\n${stderr}`);
            } else {
                console.log("Syntax is OK!");
            }
        });
    } else {
        console.error("Could not find the main script block.");
        // Fallback: try to find the block containing 'firebaseConfig'
        const allScripts = html.match(/<script>([\s\S]*?)<\/script>/g);
        if (allScripts) {
             for (const s of allScripts) {
                 if (s.includes('firebaseConfig')) {
                     // remove tags
                     const content = s.replace('<script>', '').replace('</script>', '');
                     fs.writeFileSync(jsPath, content);
                     console.log("Found script with firebaseConfig. Checking...");
                     exec(`node -c "${jsPath}"`, (error, stdout, stderr) => {
                        if (error) {
                            console.error(`Syntax Error Found:\n${stderr}`);
                        } else {
                            console.log("Syntax is OK!");
                        }
                    });
                    return;
                 }
             }
        }
        console.error("Still couldn't find script.");
    }

} catch (e) {
    console.error("Error reading file:", e);
}
