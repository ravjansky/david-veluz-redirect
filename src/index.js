export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // List of domains that should trigger redirects
    const redirectDomains = [
      'veludavid.com',
      'www.veludavid.com',
      'veluzdavid.pages.dev',
      'veluzdavid.veluzdavid39012.workers.dev'
    ];
    
    // Check if the current hostname matches any redirect domain
    if (redirectDomains.includes(url.hostname)) {
      // Preserve the path and query string from the original request
      const targetPath = url.pathname + url.search;
      
      // Build the redirect URL
      const redirectUrl = `https://davidveluz.com${targetPath}`;
      
      // Return a 301 permanent redirect
      return new Response(null, {
        status: 301,
        headers: {
          'Location': redirectUrl,
          'Cache-Control': 'public, max-age=86400' // Cache for 24 hours
        }
      });
    }
    
    // Fallback redirect
    return new Response(null, {
      status: 301,
      headers: {
        'Location': 'https://davidveluz.com/',
        'Cache-Control': 'public, max-age=86400'
      }
    });
  }
};