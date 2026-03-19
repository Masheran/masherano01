// redirect.ts

// Define the redirect URL
const redirectUrl = "https://ipfs.io/ipfs/bafkreid6gnvw76fxjcjjluej5a2ergbjynl7gjutjjfdz2uyqfumnvsecq"; // Replace with the URL you want to redirect to

// Handle the request
addEventListener("fetch", (event) => {
  event.respondWith(
    new Response(null, {
      status: 302, // HTTP status for redirection
      headers: {
        "Location": redirectUrl, // The URL to redirect to
      },
    })
  );
});
