# Analytics and SEO setup

The site includes canonical and social metadata, Person structured data, and generated `robots.txt` and `sitemap.xml` routes.

## Optional Google Tag Manager

Create a Google Tag Manager container and add its ID to the production environment:

   ```text
   NEXT_PUBLIC_GTM_ID=GTM-YOUR-ID-HERE
   ```

The site loads Tag Manager and its `noscript` fallback only when this variable is set. Configure any GA4 tag and consent behavior in the container. Remove the variable to serve the portfolio without Tag Manager.

## Google Search Console

1. Verify `felipegonzalez.dev` as a Domain property in Google Search Console.
2. After deploying this project, open **Indexing > Sitemaps**.
3. Submit `https://felipegonzalez.dev/sitemap.xml`.
4. Use **URL inspection** for the homepage and important project pages after deployment.

Each project page has its own title, description, and canonical URL.
