/* eslint-disable no-undef */
const { createProxyMiddleware } = require('http-proxy-middleware');

const proxy = {
	target: `http://mangia-backend:${process.env.MANGIA_BACKEND_PORT}`,
	changeOrigin: true,
};

const authProxy = {
	target: `http://authentication:${process.env.AUTH_BACKEND_PORT}`,
	changeOrigin: true,
};

module.exports = function (app) {
	app.use('/api', createProxyMiddleware(proxy));
	app.use('/auth', createProxyMiddleware(authProxy));
};

const findElementsOutsideViewport = () => {
	// Paste into browser console
	const viewport = document.documentElement.clientWidth;

	[...document.querySelectorAll('#root *')]
		.filter(el => {
			const rect = el.getBoundingClientRect();
			return rect.right > viewport + 1 || rect.left < -1;
		})
		.map(el => ({
			element: el,
			class: el.className,
			left: el.getBoundingClientRect().left,
			right: el.getBoundingClientRect().right,
			width: el.getBoundingClientRect().width
		}));
}
