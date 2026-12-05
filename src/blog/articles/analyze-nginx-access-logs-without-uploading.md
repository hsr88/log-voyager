A report says the orders page stopped loading at 14:06 UTC. Before sending anyone the access log, open a local copy. Request URLs can contain customer identifiers and signed links, even when nobody has deliberately logged a password.

## Start with the file for the right site

Look for the `access_log` directive for the affected server or location. It tells you where requests go and can name a custom format. If the file starts after the incident, check the previous rotation. Match the timestamp offset to the report: 14:06 UTC appears as 16:06 in a log that uses +0200.

Open the [Nginx log analyzer](https://www.logvoyager.cc/nginx-log-analyzer), choose the local file and search for the affected path. Log Voyager reads the file in your browser. If you're working on a host where the log is already available, a local shell search also works.

## Find the status, not every mention of 502

These sample lines use the combined format. The status sits immediately after the quoted request:

```text
192.0.2.10 - - [03/Nov/2026:14:06:01 +0000] "GET /orders/502 HTTP/1.1" 200 840 "-" "demo"
192.0.2.11 - - [03/Nov/2026:14:06:03 +0000] "GET /orders/731 HTTP/1.1" 502 157 "-" "demo"
192.0.2.12 - - [03/Nov/2026:14:06:05 +0000] "GET /health HTTP/1.1" 200 2 "-" "probe"
```

A plain search for 502 finds the successful request for order 502 as well. In regex mode, search for the pattern below. For these records it matches only the second line. The final space separates the status from the response size.

```text
HTTP/[0-9.]+" 502\s
```

Clear the filter before you draw a conclusion. The health check succeeded two seconds later, but it didn't exercise the orders page. Look for the next successful request to an orders URL. Keep that line alongside the last failure so the next person knows how tightly the log brackets the incident.

## Can this file explain the delay?

The 157 after the 502 is a byte count, not a duration. The standard combined format doesn't record request time. If your configuration adds `$request_time`, its unit is seconds: 0.250 means a quarter of a second. That measures the whole request as Nginx saw it, not just time spent in the application. Check the [Nginx log module reference](https://nginx.org/en/docs/http/ngx_http_log_module.html) against the format used for your file.

For the cause of the 502, read the Nginx error log around 14:06:03. A message about a refused upstream connection is more useful than guessing from the response size. Before sharing an excerpt, review the path, query string, referrer and client address. Reading the original locally doesn't redact the copy you paste into a ticket.
