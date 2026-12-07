'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	captureUrlScreenshot: { path: "/rest/url_screenshot", method: "POST" },
	getUrlHtml: { path: "/rest/url_html", method: "POST" },
};

/** URL 화면캡처 */
function captureUrlScreenshot(input, options) {
	return request(OPS.captureUrlScreenshot, input, options);
}

/** URL HTML 추출 */
function getUrlHtml(input, options) {
	return request(OPS.getUrlHtml, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		captureUrlScreenshot: bind(captureUrlScreenshot),
		getUrlHtml: bind(getUrlHtml),
	};
}

module.exports = captureUrlScreenshot;
module.exports.default = captureUrlScreenshot;
Object.assign(module.exports, { captureUrlScreenshot, getUrlHtml, createClient, ApickError });
