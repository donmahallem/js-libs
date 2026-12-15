const fs = require('node:fs');

const matchString = 'refs/tags/';

let input = process.argv[2] || '';
if (input.startsWith(matchString)) {
    input = input.slice(matchString.length);
}
const items = input.split('@');
const packagename = items.slice(0, Math.max(items.length - 1, 1)).join('@');
const packageNameSuffix = packagename.split('/')[1] || '';

const outputLines = `PACKAGE_NAME=${packagename}\nPACKAGE_NAME_SUFFIX=${packageNameSuffix}\n`;

if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, outputLines, 'utf8');
} else {
    process.stdout.write(outputLines);
}
