A customer says checkout failed at 09:14. You have the request ID and a copy of the application log. Start with a log file viewer: search for the ID and read the matching lines in order. If the question changes to "How many other checkouts failed?", that's when a log analyzer earns its keep.

## What a log file reader can tell you

A log file reader and a log file viewer usually do the same job. Both let you inspect the original records. For this ticket, the useful feature is being able to find a second line with the same request ID, even when other requests appear between the two.

```text
09:14:02 WARN  req=c17 checkout payment timeout; retry=1
09:14:03 ERROR req=c18 checkout payment declined
09:14:04 INFO  req=c17 checkout payment accepted
```

Search for `req=c17` and the story changes. The first attempt timed out, but the retry got through. The error in the middle belongs to a different checkout. Filtering to errors first would hide both lines for the customer you're investigating.

If this is all you need, an ordinary text editor may be enough. If it struggles to open the file, try a [viewer that reads large logs in slices](https://www.logvoyager.cc/large-log-file-viewer). File size affects how you open the evidence; it doesn't change the question you're asking.

## When counting lines gives the wrong answer

Now suppose support asks how often customers had to retry. Search for the timeout message, then check whether the matches have distinct request IDs. Ten timeout lines could mean ten customers, or one checkout retrying ten times. Even ten distinct request IDs don't necessarily mean ten people.

An analyzer helps you group repeated messages and see when they occurred. In Log Voyager, the error groups give you a starting point for inspecting similar failures. Open a representative line and compare the IDs before treating a group count as an incident count. To calculate a failure rate, you also need the total number of checkout attempts in the same interval. A file containing only errors won't give you that denominator.

## A saved file or a running service?

For one support ticket, keep the original file and bookmark the lines that explain what happened. For a review of yesterday's failures, use grouping and a timeline, then go back to the raw entries when a cluster looks unusual. Log Voyager lets you do both on a local file.

If someone needs an alert the next time checkout breaks across six hosts, neither a reader nor a one-off file analysis will do the job alone. That's a reason to collect events continuously. It isn't a reason to set up a logging service just to read three lines.
