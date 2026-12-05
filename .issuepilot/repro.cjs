const { truncate } = require('../src/format.js');

let failed = false;

function check(actual, expected, label) {
	if (actual !== expected) {
		console.error(`FAIL ${label}: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
		failed = true;
	} else {
		console.log(`ok ${label}: ${JSON.stringify(actual)}`);
	}
}

// Reported symptom: text that fits must be returned unchanged.
check(truncate('hello', 10), 'hello', "truncate('hello', 10)");
check(truncate('hello', 5), 'hello', "truncate('hello', 5) exact fit");
// Truncated text keeps its ellipsis.
check(truncate('hello world', 5), 'hello...', "truncate('hello world', 5)");

process.exit(failed ? 1 : 0);