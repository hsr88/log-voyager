Search an access log for `502` and you might find a failed request, a successful request for order 502, or a response that happened to be 502 bytes long. To count gateway errors, you need to know which number is the HTTP status.

A log file parser gives names to those fields. You can run the example below with Python 3 and a local text file. It uses only the standard library.

## Check the format against a few real lines

Save these four lines as `access.log` in an empty folder. The first three follow the combined access log format. The last line is deliberately incomplete.

```text
192.0.2.5 - - [12/Oct/2026:09:10:01 +0000] "GET /orders/502 HTTP/1.1" 200 502 "-" "Demo Browser"
192.0.2.6 - - [12/Oct/2026:09:10:02 +0000] "GET /checkout?step=pay HTTP/1.1" 502 157 "-" "Demo Browser"
192.0.2.7 - - [12/Oct/2026:09:10:04 +0000] "GET /checkout HTTP/1.1" 502 157 "-" "Demo Browser"
192.0.2.8 - - [12/Oct/2026:09:10:05 +0000] "GET /cart
```

The status comes after the closing quote of the request. Splitting the whole line on spaces is awkward because the timestamp, request and user agent each contain spaces. Instead, match the part up to the status and byte count. You can leave the rest alone.

For a file from your own server, check the active Nginx `log_format` or Apache `LogFormat` first. A virtual host name at the start of each line changes the layout. The [Apache access log walkthrough](https://www.logvoyager.cc/blog/how-to-read-an-apache-access-log) explains the standard fields.

## Count server errors by path

Save this as `parse_logs.py` next to the file:

```python
import re
from collections import Counter

request = re.compile(
    r'^\S+ \S+ \S+ \[[^\]]+\] '
    r'"\S+ (?P<target>\S+) HTTP/[0-9.]+" '
    r'(?P<status>[0-9]{3}) (?:[0-9]+|-)(?:\s|$)'
)
errors = Counter()
parsed = skipped = 0

with open("access.log", encoding="utf-8", errors="replace") as log:
    for number, line in enumerate(log, 1):
        match = request.match(line)
        if not match:
            skipped += 1
            if skipped <= 5:
                print("Check line", number)
            continue
        parsed += 1
        status = int(match["status"])
        if 500 <= status < 600:
            path = match["target"].partition("?")[0]
            errors[status, path] += 1

print("Parsed:", parsed, "Skipped:", skipped)
for (status, path), count in errors.most_common(10):
    print(status, path, count)
```

Run `python3 parse_logs.py` from that folder, or `py -3 parse_logs.py` on Windows with the Python launcher. You should see:

```text
Check line 4
Parsed: 3 Skipped: 1
502 /checkout 2
```

The first request succeeded. The next two failed on the same path, so the script counts them together. Removing the query string makes sense for a route summary. If you need to know whether only the payment step failed, go back to those two records before drawing a conclusion.

## Check what the parser missed

A report with zero errors and thousands of skipped lines tells you very little. Open the first few flagged lines in a [local server log analyzer](https://www.logvoyager.cc/) and compare them with the sample. If they start with a JSON object, use a JSON parser instead of stretching this expression to cover another format.

The script reads one line at a time, but the counter still holds every distinct status and path pair for failed requests. On a busy API, paths such as `/orders/731` and `/orders/732` count separately. Group them only if you know they refer to the same route.

Before sharing the report, read the paths. Dropping query strings won't remove a customer name or an email address embedded in a URL.
