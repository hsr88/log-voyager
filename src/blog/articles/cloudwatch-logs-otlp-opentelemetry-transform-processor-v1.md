If your OpenTelemetry Collector only converts CloudWatch events to OTLP, you may be able to retire that step. If it also strips customer data from logs, sending events straight to your backend could put that data back into search results.

Two announcements a day apart make this a good time to check what happens to a record between AWS and your log search box.

## What CloudWatch can send directly

On December 16, 2026, [AWS announced OTLP delivery for CloudWatch Logs subscription filters](https://aws.amazon.com/about-aws/whats-new/2026/12/cloudwatch-logs-otlp-delivery/). A filter can now forward matching logs and traces to an OTLP endpoint over HTTP. Check which protocol your destination accepts. A receiver configured only for gRPC won't accept that HTTP traffic.

CloudWatch also converts logs that arrived in another format into OTLP log records and adds information about the source log group and stream. That gives you a way to trace a record back to its origin, even when several services send logs to the same destination.

What happens to a message like this one?

```text
checkout failed order=731 reason=timeout
```

The destination can receive a valid OTLP record and still have the entire message in its body. If your dashboard filters on a separate attribute called `reason`, check whether that attribute exists. Your Collector may have been extracting it all along.

## What changed in Transform Processor v1

On December 15, [OpenTelemetry announced stable support for logs, metrics and traces](https://opentelemetry.io/blog/2026/transform-processor-v1/) in the Transform Processor, starting with Collector Contrib v1.6.0. The project's 1.x compatibility promise covers the processor's configuration and behavior. Experimental functions sit outside that promise.

If you're upgrading from an older release, check the processor's `error_mode`. In the releases leading up to v1, the default changed from `propagate` to `ignore`. With `ignore`, a failed statement generates a warning and processing continues. A record can reach the destination even though a field you expected to remove is still there.

If you rely on `propagate`, set it explicitly. Test that choice with a batch containing one malformed record and several valid ones. An error can affect the whole batch.

## Compare one record before changing the route

Use a test log group and a separate test destination. Send a synthetic event with a unique marker, such as `checkout-test-731`, and a fake email address. Run it through the current route and the proposed one.

- Find the marker in both destinations. Compare the event timestamps and the source group and stream.
- Run the same query your dashboard uses. Does it find the timeout by attribute, or only by full-text search?
- Look for the fake address in the body as well as the attributes. Repeat with a malformed message to exercise the error path.

If your backend exports JSON, you can inspect the two saved records in the [JSON log viewer](https://www.logvoyager.cc/json-log-viewer). Log Voyager reads files locally. It doesn't receive live OTLP traffic.

If both routes produce the fields your queries use and pass the same privacy checks, try direct delivery for one log group. If the address reappears or the timeout disappears from the dashboard, you've found a specific job the Collector still needs to do.
