The page loads, but its logo is missing. Both requests can appear in the same Apache access log: one records the HTML response, the other records the browser asking for the image. Reading them separately saves you from reporting that the whole page returned a 404.

## Read one line from left to right

Here's a sample entry in Apache's combined log format:

```text
192.0.2.24 - - [26/Nov/2026:09:17:42 +0100] "GET /assets/logo.svg HTTP/1.1" 404 271 "https://example.test/shop" "DemoBrowser/1.0"
```

- `192.0.2.24` is the client address recorded by Apache. Behind a reverse proxy it may be the proxy's address.
- The first dash occupies the remote identity field. The second occupies the authenticated user field. A dash means no value was recorded there; it doesn't tell you whether the visitor had a session cookie.
- `[26/Nov/2026:09:17:42 +0100]` is the request time with its offset. Look around 08:17:42 if the other log you're comparing uses UTC.
- The quoted request says the client used GET to ask for the logo over HTTP/1.1.
- `404 271` means the final response status was 404 and the response body was 271 bytes. Those bytes describe the reply, not the size of the missing image.
- The final quoted fields contain the referrer and user agent supplied by the client. Here the referrer points to the shop page. It gives you a place to look for the image link, but it isn't proof of where the request originated.

## Check the page and the asset separately

Open the file in the [Apache log viewer](https://www.logvoyager.cc/apache-log-viewer) and search for `GET /assets/logo.svg`. Does every request return 404, or only those after a particular time? Now search for `GET /shop HTTP/`. Searching just for `/shop` would also match the referrer on the failed image request.

If the page returned 200 and the logo returned 404, check the asset URL in the HTML against the filename in the deployed site. A case difference such as `Logo.svg` and `logo.svg` is enough on a case-sensitive filesystem. The log shows which spelling the browser requested; it can't show which file the deployment included.

## What if your columns don't match?

Apache's common format ends after the byte count. Combined adds the referrer and user agent. Some hosts also put a virtual host name first. Before counting columns, find the relevant `CustomLog` directive and the `LogFormat` it selects. Splitting on every space will break even an ordinary quoted request. The [Apache logging guide](https://httpd.apache.org/docs/2.4/logs.html) includes both standard layouts.

For a 500 response, the access record tells you which request failed. Check the error log for that virtual host at the corresponding time to learn why. For a missing file, don't be surprised if there's no matching diagnostic: with Apache 2.4's default warning level, an ordinary file-not-found message can stay out of the error log.
