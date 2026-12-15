const fs = require('fs')
const path = require('path')

const publicDirectory = path.resolve(__dirname, '..', 'public')
const generatedSitemap = path.join(publicDirectory, 'sitemap-0.xml')
const sitemapAlias = path.join(publicDirectory, 'sitemap.xml')

if (!fs.existsSync(generatedSitemap)) {
  throw new Error(`Expected generated sitemap at ${generatedSitemap}`)
}

fs.copyFileSync(generatedSitemap, sitemapAlias)
