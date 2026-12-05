function parseTags(input) {
	return input
		.split(",")
		.map((tag) => tag.trim())
		.filter((tag) => tag.length > 0);
}

module.exports = { parseTags };
