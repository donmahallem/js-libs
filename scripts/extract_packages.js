const fs = require('node:fs');
const path = require('node:path');

const packagesDir = path.resolve(__dirname, '../packages');
const tempFileName = './temp_readme_config.json';

function createTempFile() {
    function createVersionLabel(packageName) {
        const encodedName = encodeURIComponent(packageName);
        return (
            `<a href="https://badge.fury.io/js/${encodedName}"><img alt="npm version" ` +
            `src="https://badge.fury.io/js/${encodedName}.svg" height="20"/></a>`
        );
    }

    const entries = fs.readdirSync(packagesDir, { withFileTypes: true });
    const packages = entries
        .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(packagesDir, entry.name, 'package.json')))
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((entry) => {
            const pkgPath = path.join(packagesDir, entry.name, 'package.json');
            return {
                dirName: entry.name,
                pkg: JSON.parse(fs.readFileSync(pkgPath, 'utf8')),
            };
        });

    const dataArray = [['Name', 'Description', 'Version']].concat(
        packages.map(({ dirName, pkg }) => {
            const relativePath = pkg.homepage
                ? pkg.homepage
                : `https://github.com/donmahallem/js-libs/tree/master/packages/${dirName}`;
            const name = pkg.name;
            const description = pkg.description;
            const version = pkg.version;
            return [
                `[${name}](${relativePath})`,
                description ? description : ' - ',
                version ? createVersionLabel(name) : ' - ',
            ];
        })
    );

    fs.writeFileSync(tempFileName, JSON.stringify({ toc_data: dataArray }));
    console.log(`Created config for ${dataArray.length} Packages`);
}

function deleteTempFile() {
    fs.unlinkSync(tempFileName);
    console.log('Deleted temp file');
}

if (process.argv[2] === 'clear') {
    deleteTempFile();
} else {
    createTempFile();
}
